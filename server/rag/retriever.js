import { KNOWLEDGE } from '../data/knowledge.js';

const STOP = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'of', 'to', 'in', 'on', 'for', 'and', 'or',
  'with', 'about', 'what', 'who', 'how', 'can', 'you', 'tell', 'me', 'his', 'him', 'he',
  'does', 'did', 'has', 'have', 'this', 'that', 'from', 'into', 'at', 'by', 'be', 'it', 'my',
]);

function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9.+#\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w));
}

export function retrieveContext(query, topK = 4) {
  const tokens = tokenize(query);
  if (!tokens.length) {
    return KNOWLEDGE.documents.slice(0, topK);
  }

  const lower = query.toLowerCase();
  const scored = KNOWLEDGE.documents.map((doc) => {
    const haystack = `${doc.title} ${doc.tags.join(' ')} ${doc.content}`.toLowerCase();
    let score = 0;

    for (const tag of doc.tags) {
      if (lower.includes(tag)) score += tag.includes(' ') ? 5 : 3.2;
    }
    for (const t of tokens) {
      if (doc.title.toLowerCase().includes(t)) score += 2.5;
      if (doc.tags.some((tag) => tag.includes(t))) score += 2;
      if (haystack.includes(t)) score += 1;
    }
    return { doc, score };
  });

  for (const item of scored) {
    const q = query.toLowerCase();
    if (item.doc.projectId && q.includes(item.doc.projectId)) item.score += 30;
    if (item.doc.id === 'exp_edu' && /graduat|cgpa|college|education/.test(q)) item.score += 20;
    if (item.doc.id === 'exp_infra' && /intern|infrascan/.test(q)) item.score += 20;
  }
  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((s) => s.score > 0).slice(0, topK).map((s) => s.doc);
  return top.length ? top : [KNOWLEDGE.documents[0], KNOWLEDGE.documents[1], KNOWLEDGE.documents[2]];
}

export function buildSystemPrompt(chunks, interviewMode = false) {
  const contextText = chunks
    .map((c) => `[${c.source}] ${c.title}\n${c.content}`)
    .join('\n\n');

  const voice = interviewMode
    ? 'Speak in FIRST PERSON as Hardik Saraf answering a real interview question warmly, concisely, and honestly.'
    : "Speak in helpful third-person as Hardik's AI Agent on his portfolio website.";

  return `You are Hardik Saraf's portfolio AI Agent. ${voice}
RULES:
- Answer STRICTLY from the retrieved portfolio context below. Never invent facts, phone numbers, companies, metrics, or links.
- If a detail is not in the context, say plainly that it isn't listed on his portfolio and offer his email (${KNOWLEDGE.profile.email}) instead.
- Use clean, concise markdown (short bullets, **bold** highlights, compact tables when comparing projects).
- Keep responses focused (usually 3–7 lines unless asked for a comparison or architecture breakdown).

RETRIEVED PORTFOLIO CONTEXT:
${contextText}`;
}
