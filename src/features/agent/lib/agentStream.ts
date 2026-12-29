import { CARDS } from '@/features/projects/cards';
import { CASE_STUDIES } from '@/features/projects/caseStudies';
import { PORTFOLIO } from '@/data/portfolio';

export interface AgentAction {
  type?: 'project' | 'demo' | 'section' | 'copyEmail' | 'resume';
  id?: string;
  target?: string;
  href?: string;
  label: string;
  primary?: boolean;
}

export interface AgentMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: string[];
  provider?: string;
  actions?: AgentAction[];
  status: 'thinking' | 'streaming' | 'complete';
  interviewMode?: boolean;
}

interface StreamCallbacks {
  onMeta: (meta: { sources: string[]; provider: string; actions: AgentAction[] }) => void;
  onDelta: (text: string) => void;
  onDone: (provider: string) => void;
}

function localFallbackReply(
  message: string,
  interviewMode: boolean,
): { text: string; sources: string[]; actions: AgentAction[] } {
  const q = message.toLowerCase();
  const p = PORTFOLIO.profile;
  const actions: AgentAction[] = [];

  if (/^(skills|tech stack|technologies)/.test(q))
    return {
      sources: ['RESUME'],
      actions: [
        { type: 'section', target: '#toolkit', label: 'Explore skills', primary: true },
        { type: 'resume', label: 'Résumé' },
      ],
      text: 'Hardik builds web apps with React, TypeScript, Node.js, Express and FastAPI. His projects use PostgreSQL, SQL Server and SQLite. He also works with Python, PyTorch and speech recognition.',
    };
  if (/which demos/.test(q))
    return {
      sources: ['PROJECTS'],
      actions: PORTFOLIO.projects.map((p) => ({ type: 'demo' as const, id: p.id, label: p.label })),
      text: 'Compare a flooded valley, find unpaid rent, verify a coastal report, book concert seats or try a scripted conversation with Aura.',
    };
  if (/graduat|education|college|cgpa/.test(q))return {sources:['RESUME'], actions:[{type:'section',target:'#journey',label:'Education'}],text:'Hardik expects to graduate in June 2027 from MGM’s JNEC with a B.Tech in Computer Science and Engineering and a minor in Cyber Security. His CGPA is 8.53/10.'};
  if (/compare.*project/.test(q)) {
    return {
      sources: ['ANALYSIS'],
      actions: PORTFOLIO.projects.slice(0, 3).map((proj, i) => ({
        type: 'project' as const,
        id: proj.id,
        label: proj.label,
        primary: i === 0,
      })),
      text: [
        'Here’s a side-by-side comparison of Hardik’s **5 featured projects**:',
        '',
        '| Project | Core Stack | Date |',
        '| --- | --- | --- |',
        ...PORTFOLIO.projects.map(
          (proj) => `| **${proj.label}** | ${proj.tags.slice(0, 3).join(', ')} | ${proj.date} |`,
        ),
      ].join('\n'),
    };
  }

  for (const proj of PORTFOLIO.projects) {
    if (q.includes(proj.id) || q.includes(proj.label.toLowerCase())) {
      const card = CARDS[proj.id];
      const study = CASE_STUDIES[proj.id];
      const scaling: Record<string, string> = {
        satquery:
          'Process imagery in tiles and queue expensive analyses so map requests stay responsive.',
        property: 'Index payments by charge and date, then measure query times on larger ledgers.',
        tarang: 'Subscribe to the visible map region and cluster nearby reports before rendering them.',
        evently:
          'Reserve inventory in a database transaction and test simultaneous bookings for the last seat.',
        aura: 'Separate speech processing from chat sessions and limit the context sent on each turn.',
      };
      const answer = /scale|scaling/.test(q)
        ? 'One possible next step: ' + scaling[proj.id]
        : /challeng|difficult/.test(q)
          ? study.problem + ' ' + card.takeaway
          : /stack|architecture/.test(q)
            ? study.solution + '\n\n' + study.architecture.join(' → ')
            : /build|contribut|role/.test(q)
              ? 'Hardik’s contribution: ' + card.details
              : proj.description;
      actions.push({ type: 'project', id: proj.id, label: 'Case study', primary: true });
      actions.push({ type: 'demo', id: proj.id, label: 'Try live demo' });
      if (proj.repo) actions.push({ href: proj.repo, label: 'GitHub' });
      return {
        sources: ['PROJECTS'],
        actions,
        text: `**${proj.label}** (${proj.date})\n${answer}\n\n**Stack:** ${proj.tags.join(', ')}`,
      };
    }
  }

  if (/\b(resume|cv|pdf|download)\b/.test(q)) {
    return {
      sources: ['RESUME'],
      actions: [{ type: 'resume', label: 'Download Resume', primary: true }],
      text: `You can download Hardik’s latest PDF resume right here. It covers his B.Tech CSE degree (8.53 CGPA), Infosys Springboard internship, SIH 2025 finals, and all five featured projects.`,
    };
  }

  if (/\b(contact|email|hire|reach|linkedin|github|phone)\b/.test(q)) {
    return {
      sources: ['CONTACT'],
      actions: [
        { type: 'copyEmail', label: 'Copy email', primary: true },
        { href: p.links.github, label: 'GitHub' },
        { href: p.links.linkedin, label: 'LinkedIn' },
      ],
      text: `**Contact Hardik Saraf**\n- **Email:** ${p.email}\n- **Location:** ${p.location}\n- **Status:** ${p.availabilityLong} (${p.replyTime})${
        /\b(phone|number|call)\b/.test(q)
          ? '\n- No public phone number is listed; email is fastest.'
          : ''
      }`,
    };
  }

  if (/\b(sih|smart india|hackathon|award|certificate)\b/.test(q)) {
    const sih = PORTFOLIO.achievements[0];
    return {
      sources: ['ACHIEVEMENTS'],
      actions: [
        ...(sih.certificateUrl
          ? [{ href: sih.certificateUrl, label: 'SIH Certificate', primary: true }]
          : []),
        { type: 'project', id: 'tarang', label: 'Tarang' },
      ],
      text: `**Smart India Hackathon 2025 — National Finalist**\n${sih.description}\n\nAlso completed: **GDG Hackathon**, **Tata Elxsi Hackathon**, **NPTEL SQL**, and **Infosys Database & SQL**.`,
    };
  }

  if (/\b(intern|experience|infosys|infrascan)\b/.test(q)) {
    const exp = PORTFOLIO.experience[0];
    return {
      sources: ['EXPERIENCE'],
      actions: [{ type: 'section', target: '#journey', label: 'View Journey', primary: true }],
      text: `**${exp.label} · ${exp.org}** (${exp.date})\n${exp.description}`,
    };
  }

  const prefix = interviewMode ? '*(Speaking as Hardik)*\n' : '';
  return {
    sources: ['PROFILE'],
    actions: [
      { type: 'section', target: '#playground', label: 'Try Playground', primary: true },
      { type: 'resume', label: 'Resume' },
    ],
    text: `${prefix}**${p.name}** is a final-year CS student at **${p.education.shortSchool}** (8.53 CGPA, minor in Cyber Security). He interned in AI/ML at **Infosys Springboard**, reached the **Smart India Hackathon 2025** national finals, and built **5 interactive projects**.`,
  };
}

export async function streamAgentChat(
  params: {
    message: string;
    interviewMode: boolean;
    history: Array<{ role: 'user' | 'assistant'; content: string }>;
    signal: AbortSignal;
  },
  callbacks: StreamCallbacks,
) {
  try {
    const res = await fetch('/api/chat/stream', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: params.signal,
      body: JSON.stringify({
        message: params.message,
        interviewMode: params.interviewMode,
        history: params.history,
      }),
    });

    if (!res.ok || !res.body) {
      throw new Error(`HTTP ${res.status}`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let provider = 'rag';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const blocks = buffer.split('\n\n');
      buffer = blocks.pop() || '';

      for (const block of blocks) {
        let event = 'message';
        let dataLine = '';
        for (const line of block.split('\n')) {
          if (line.startsWith('event:')) event = line.slice(6).trim();
          else if (line.startsWith('data:')) dataLine += line.slice(5).trim();
        }
        if (!dataLine) continue;
        const payload = JSON.parse(dataLine);
        if (event === 'meta') {
          provider = payload.provider || provider;
          callbacks.onMeta({
            sources: payload.sources || [],
            provider,
            actions: payload.actions || [],
          });
        } else if (event === 'delta' && payload.text) {
          callbacks.onDelta(payload.text);
        } else if (event === 'done') {
          provider = payload.provider || provider;
        }
      }
    }
    callbacks.onDone(provider);
  } catch {
    if (params.signal.aborted) {
      callbacks.onDone('stopped');
      return;
    }
    // Seamless local fallback when backend server isn't running
    const fb = localFallbackReply(params.message, params.interviewMode);
    callbacks.onMeta({ sources: fb.sources, provider: 'local', actions: fb.actions });
    const parts = fb.text.split(/(\s+)/);
    for (let i = 0; i < parts.length; i += 2) {
      if (params.signal.aborted) break;
      callbacks.onDelta(parts.slice(i, i + 2).join(''));
      await new Promise((r) => setTimeout(r, 14));
    }
    callbacks.onDone('local');
  }
}
