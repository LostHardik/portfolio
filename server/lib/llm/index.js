import { KNOWLEDGE } from '../../data/knowledge.js';
import { buildSystemPrompt } from '../../rag/retriever.js';

export function resolveProvider() {
  const configured = (process.env.LLM_PROVIDER || 'auto').toLowerCase();
  const hasGemini = Boolean(process.env.GEMINI_API_KEY?.trim());
  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY?.trim());
  if (configured === 'gemini' && hasGemini) return 'gemini';
  if (configured === 'openai' && hasOpenAI) return 'openai';
  if (configured === 'mock') return 'mock';
  if (hasGemini) return 'gemini';
  if (hasOpenAI) return 'openai';
  return 'mock';
}

export async function streamWithGemini({ query, chunks, history, interviewMode, onDelta, signal }) {
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const apiKey = process.env.GEMINI_API_KEY.trim();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`;

  const contents = [
    ...history.slice(-6).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content || '').slice(0, 1200) }],
    })),
    { role: 'user', parts: [{ text: query }] },
  ];

  const res = await fetch(url, {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: buildSystemPrompt(chunks, interviewMode) }] },
      contents,
      generationConfig: { temperature: 0.35, maxOutputTokens: 650 },
    }),
  });
  if (!res.ok || !res.body) {
    throw new Error(`Gemini error (${res.status})`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  let full = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const lines = buf.split('\n');
    buf = lines.pop() || '';
    for (const line of lines) {
      if (!line.startsWith('data:')) continue;
      const raw = line.slice(5).trim();
      if (!raw || raw === '[DONE]') continue;
      try {
        const json = JSON.parse(raw);
        const text = json.candidates?.[0]?.content?.parts?.[0]?.text || '';
        if (text) {
          full += text;
          onDelta(text);
        }
      } catch {
        // ignore partial chunk
      }
    }
  }
  return full;
}

export async function streamWithOpenAI({ query, chunks, history, interviewMode, onDelta, signal }) {
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const apiKey = process.env.OPENAI_API_KEY.trim();

  const messages = [
    { role: 'system', content: buildSystemPrompt(chunks, interviewMode) },
    ...history.slice(-6).map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content || '').slice(0, 1200),
    })),
    { role: 'user', content: query },
  ];

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    signal,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ model, stream: true, temperature: 0.35, max_tokens: 650, messages }),
  });
  if (!res.ok || !res.body) {
    throw new Error(`OpenAI error (${res.status})`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  let full = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const lines = buf.split('\n');
    buf = lines.pop() || '';
    for (const line of lines) {
      if (!line.startsWith('data:')) continue;
      const raw = line.slice(5).trim();
      if (!raw || raw === '[DONE]') continue;
      try {
        const json = JSON.parse(raw);
        const text = json.choices?.[0]?.delta?.content || '';
        if (text) {
          full += text;
          onDelta(text);
        }
      } catch {
        // ignore partial chunk
      }
    }
  }
  return full;
}

export function synthesizeLocal(query, chunks, interviewMode = false) {
  const q = query.toLowerCase();
  const p = KNOWLEDGE.profile;

  if (/compare.*project/.test(q)) {
    return [
      "Here’s a side-by-side comparison of Hardik’s **5 featured projects**:",
      '',
      '| Project | Core Stack | Date |',
      '| --- | --- | --- |',
      '| **SatQuery AI** | Python, PyTorch, FastAPI, Rasterio, React | Aug – Sep 2026 |',
      '| **PropertyPulse** | SQL Server, Node.js, Express, JWT, React | Aug – Sep 2026 |',
      '| **Tarang** | Firebase, ML, Geospatial, React | Sep – Dec 2025 |',
      '| **Evently** | PostgreSQL, Prisma, Express, TypeScript | Dec 2026 |',
      '| **Aura AI 2.0** | FastAPI, MediaPipe, PostgreSQL, Redis | Aug 2026 – present |',
    ].join('\n');
  }

  if (/\b(recruiter|why hire|hiring manager|strength)\b/.test(q)) {
    return [
      '**Why Hardik stands out for SWE & AI internships:**',
      '- **End-to-end builder:** 5 shipped projects with interactive browser demos on this portfolio.',
      '- **Database & API depth:** SQL Server (CTEs, window functions), PostgreSQL/Prisma, JWT REST APIs, FastAPI, Docker.',
      '- **Applied AI & impact:** AI/ML Intern at **Infosys Springboard** (InfraScan) and **SIH 2025 National Finalist** (Tarang for INCOIS).',
      `- **Strong academics:** B.Tech CSE, Minor in Cyber Security, **8.53 CGPA**.`,
    ].join('\n');
  }

  const project = KNOWLEDGE.documents.find(d => d.projectId && q.includes(d.projectId));
  if (project && !q.includes('compare')) return '**' + project.title + '**\n' + project.content;
  const topic = /intern|infrascan|work experience/.test(q) ? 'exp_infra'
    : /graduat|college|education|cgpa|degree/.test(q) ? 'exp_edu'
    : /hackathon|\bsih\b/.test(q) ? 'ach_sih' : null;
  const record = KNOWLEDGE.documents.find(d => d.id === topic);
  if (record) return '**' + record.title + '**\n' + record.content;
  if (/\b(architecture)\b/.test(q)) {
    return [
      '**SatQuery AI architecture:**',
      '- **Data & ML layer:** Python, PyTorch, Rasterio & GDAL fuse optical + radar imagery into vegetation, water, and built-up indices.',
      '- **API & storage:** FastAPI serves GeoJSON boundaries, area measurements, and PDF exports backed by SQLite (packaged with Docker).',
      '- **UI:** React + TypeScript map overlay interface.',
      '',
      '**PropertyPulse architecture:** Normalized SQL Server schema → JWT-protected Node/Express REST API (6 CTE/window-function reports) → React dashboard with Excel/PDF export.',
    ].join('\n');
  }

  if (/\b(roadmap|next step)\b/.test(q)) {
    return [
      '**Documented strengths:** Full-stack web (React, TypeScript, Node/Express, FastAPI), SQL databases (SQL Server, PostgreSQL, Prisma), and computer vision/geospatial ML (PyTorch, Rasterio, GDAL, MediaPipe).',
      '',
      '**Logical next steps (inferred):** MLOps & model-serving pipelines, distributed background queues beyond Redis, and broader automated E2E testing + cloud observability.',
    ].join('\n');
  }

  if (/\b(resume|cv|pdf|download)\b/.test(q)) {
    return `You can download Hardik’s latest PDF resume using the **Resume** button below or in the navbar. It covers his B.Tech CSE degree (8.53 CGPA), Infosys Springboard internship, SIH 2025 finals, and all five featured projects.`;
  }

  if (/\b(phone|number|call|whatsapp)\b/.test(q)) {
    return `No public phone number is listed on Hardik’s portfolio. Email is the fastest way to reach him: **${p.email}** (usually replies within 24–48 hrs).`;
  }

  if (/\b(contact|email|reach|linkedin|github|location|where (is hardik )?based)\b/.test(q)) {
    return [
      `**Contact Hardik Saraf**`,
      `- **Email:** ${p.email}`,
      `- **Location:** ${p.location}`,
      `- **Status:** ${p.availability}`,
      `- **GitHub:** ${p.github}`,
      `- **LinkedIn:** ${p.linkedin}`,
    ].join('\n');
  }

  if (/^(hi|hello|hey|yo|namaste)\b/.test(q)) {
    return interviewMode
      ? 'Hi! Thanks for interviewing me. Ask me about SatQuery AI, PropertyPulse, my Infosys internship, or Smart India Hackathon 2025.'
      : `Hey! I’m **Hardik’s AI Agent** (connected to the Express RAG API). Ask me about his 5 projects, 23 technologies, Infosys internship, SIH 2025 finals, or resume!`;
  }

  const primary = chunks[0];
  if (primary) {
    const prefix = interviewMode ? `*(Speaking as Hardik)*\n` : '';
    const extra = chunks[1] && chunks[1].id !== primary.id ? `\n\n**Related — ${chunks[1].title}:** ${chunks[1].content}` : '';
    return `${prefix}**${primary.title}**\n${primary.content}${extra}`;
  }

  return `I answer strictly from Hardik’s portfolio data. Try asking about **SatQuery AI**, **PropertyPulse**, **Tarang**, **Evently**, **Aura AI**, his **Infosys internship**, **SIH 2025**, or **contact details** (${p.email}).`;
}
