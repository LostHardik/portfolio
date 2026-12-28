import { Router } from 'express';
import { chatLimiter } from '../middleware/rateLimiter.js';
import { retrieveContext } from '../rag/retriever.js';
import { resolveProvider, streamWithGemini, streamWithOpenAI, synthesizeLocal } from '../lib/llm/index.js';

const router = Router();

function buildActions(chunks, query) {
  const actions = [];
  const seen = new Set();
  for (const c of chunks) {
    if (c.projectId && !seen.has(c.projectId)) {
      seen.add(c.projectId);
      actions.push({ type: 'project', id: c.projectId, label: c.title.split(' (')[0], primary: actions.length === 0 });
    }
  }
  const q = query.toLowerCase();
  if (/\b(contact|email|reach|hire|phone)\b/.test(q)) {
    actions.unshift({ type: 'copyEmail', label: 'Copy email', primary: true });
  }
  if (/\b(resume|cv|pdf|recruiter|why hire)\b/.test(q)) {
    actions.unshift({ type: 'resume', label: 'Download Resume', primary: true });
  }
  return actions.slice(0, 3);
}

router.post('/', chatLimiter, async (req, res) => {
  const message = String(req.body?.message || '').trim().slice(0, 600);
  const interviewMode = Boolean(req.body?.interviewMode);
  const history = Array.isArray(req.body?.history) ? req.body.history : [];
  if (!message) {
    return res.status(400).json({ error: 'Message is required.' });
  }

  const chunks = retrieveContext(message, 4);
  const provider = resolveProvider();
  const sources = [...new Set(chunks.map((c) => c.source))];
  let reply = '';

  try {
    if (provider === 'gemini') {
      await streamWithGemini({ query: message, chunks, history, interviewMode, onDelta: (t) => { reply += t; } });
    } else if (provider === 'openai') {
      await streamWithOpenAI({ query: message, chunks, history, interviewMode, onDelta: (t) => { reply += t; } });
    } else {
      reply = synthesizeLocal(message, chunks, interviewMode);
    }
  } catch {
    reply = synthesizeLocal(message, chunks, interviewMode);
  }

  return res.json({
    reply,
    provider,
    sources,
    actions: buildActions(chunks, message),
  });
});

router.post('/stream', chatLimiter, async (req, res) => {
  const message = String(req.body?.message || '').trim().slice(0, 600);
  const interviewMode = Boolean(req.body?.interviewMode);
  const history = Array.isArray(req.body?.history) ? req.body.history : [];
  if (!message) {
    return res.status(400).json({ error: 'Message is required.' });
  }

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  const sendEvent = (event, data) => {
    if (!res.writableEnded) {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    }
  };

  const controller = new AbortController();
  req.on('close', () => controller.abort());

  const chunks = retrieveContext(message, 4);
  const sources = [...new Set(chunks.map((c) => c.source))];
  let provider = resolveProvider();

  sendEvent('meta', { sources, provider, actions: buildActions(chunks, message) });

  try {
    if (provider === 'gemini') {
      await streamWithGemini({
        query: message,
        chunks,
        history,
        interviewMode,
        signal: controller.signal,
        onDelta: (text) => sendEvent('delta', { text }),
      });
    } else if (provider === 'openai') {
      await streamWithOpenAI({
        query: message,
        chunks,
        history,
        interviewMode,
        signal: controller.signal,
        onDelta: (text) => sendEvent('delta', { text }),
      });
    } else {
      const full = synthesizeLocal(message, chunks, interviewMode);
      const tokens = full.split(/(\s+)/);
      for (let i = 0; i < tokens.length; i += 2) {
        if (controller.signal.aborted) break;
        sendEvent('delta', { text: tokens.slice(i, i + 2).join('') });
        await new Promise((r) => setTimeout(r, 18));
      }
    }
  } catch {
    provider = 'mock-fallback';
    const fallback = synthesizeLocal(message, chunks, interviewMode);
    sendEvent('delta', { text: fallback });
  }

  sendEvent('done', { provider });
  if (!res.writableEnded) res.end();
});

export default router;
