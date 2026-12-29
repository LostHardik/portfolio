import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Copy,
  Maximize2,
  Mic,
  Minimize2,
  RotateCcw,
  Sparkles,
  Square,
  ThumbsDown,
  ThumbsUp,
  Volume2,
  Wand2,
  X,
} from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { streamAgentChat, type AgentAction, type AgentMessage } from '@/features/agent/lib/agentStream';
import { views } from './views';
import { RecruiterTools } from './RecruiterTools';
import { MarkdownLite } from './MarkdownLite';

interface SpeechRecLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult:
    | ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void)
    | null;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const TOOLS = [
  {
    group: 'Practice',
    label: 'Interview mode',
    desc: 'Talk as if interviewing Hardik directly',
    interview: true,
    prompt: 'Switch to interview mode and invite my first interview question.',
  },
  {
    group: 'Analysis',
    label: 'Compare projects',
    desc: 'Side-by-side table of all 5 projects',
    prompt: 'Compare all of Hardik’s projects in a table.',
  },
  {
    group: 'Analysis',
    label: 'Explain architecture',
    desc: 'SatQuery AI & PropertyPulse breakdown',
    prompt: 'Explain the architecture of SatQuery AI and PropertyPulse.',
  },
  {
    group: 'Analysis',
    label: 'Growth roadmap',
    desc: 'Fact vs. logical next steps',
    prompt: 'Suggest a realistic growth roadmap based on Hardik’s skills.',
  },
  {
    group: 'Explain',
    label: 'Recruiter summary',
    desc: 'Quick pitch for hiring managers',
    prompt: 'Give a recruiter summary: why hire Hardik?',
  },
  {
    group: 'Search',
    label: 'Search skills',
    desc: 'e.g. "PyTorch", "SQL", "Docker"',
    prefill: 'Does Hardik have experience with ',
  },
];

const INITIAL_PROMPTS = [
  'About Hardik',
  'Compare projects',
  'Tech stack',
  'SIH 2025',
  'Infosys internship',
  'Contact & Resume',
];

const welcomeMessage = (): AgentMessage => ({
  id: 'welcome',
  role: 'assistant',
  status: 'complete',
  sources: ['READY'],
  content:
    'Hi! I can walk you through Hardik’s projects, internship and skills. Try Job match to compare a role with his résumé.',
  actions: [
    { type: 'section', target: '#playground', label: 'Try Playground', primary: true },
    { type: 'resume', label: 'Download Resume' },
  ],
});

interface AgentPanelProps {
  projectName: string;
  open: boolean;
  onClose: () => void;
  onOpenProject: (id: string) => void;
  onTryDemo: (id: string) => void;
}

export function AgentPanel({ projectName, open, onClose, onOpenProject, onTryDemo }: AgentPanelProps) {
  const activeSection = document.querySelector('nav a[aria-current]')?.getAttribute('href');
  const starters: Record<string, string[]> = {
    '#projects': ['Compare projects', 'Explain SatQuery AI'],
    '#playground': ['Which demos can I try?', 'Compare projects'],
    '#journey': ['Infosys internship', 'Education'],
    '#toolkit': ['Tech stack', 'PropertyPulse stack'],
    '#achievements': ['SIH 2025', 'Tarang'],
    '#contact': ['Contact & Resume', 'Email Hardik'],
  };
  const [view, setView] = useState<(typeof views)[number]>('Chat');
  const [messages, setMessages] = useState<AgentMessage[]>([welcomeMessage()]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [interviewMode, setInterviewMode] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, 'up' | 'down'>>({});
  const [listening, setListening] = useState(false);
  const micSupported = 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;

  const messageId = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const recRef = useRef<SpeechRecLike | null>(null);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
    } else {
      abortRef.current?.abort();
      const frame = requestAnimationFrame(() => {
        setView('Chat');
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        setSpeakingId(null);
        setToolsOpen(false);
        setExpanded(false);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [open]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, busy]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        if (toolsOpen) setToolsOpen(false);
        else if (expanded) setExpanded(false);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, toolsOpen, expanded, onClose]);

  const stopGenerating = () => {
    abortRef.current?.abort();
    setBusy(false);
  };

  const sendMessage = async (raw: string, nextInterview = interviewMode) => {
    setView('Chat');
    const question = raw.trim();
    const text =
      question && projectName && !question.includes(projectName)
        ? projectName + ': ' + question
        : question;
    if (!text) return;
    stopGenerating();
    setToolsOpen(false);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setSpeakingId(null);

    const userMsg: AgentMessage = {
      id: `u-${++messageId.current}`,
      role: 'user',
      content: text,
      status: 'complete',
    };
    const assistantId = `a-${++messageId.current}`;
    const placeholder: AgentMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      status: 'thinking',
      interviewMode: nextInterview,
    };

    const historyForApi = messages
      .filter((m) => m.status === 'complete' && m.id !== 'welcome')
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg, placeholder]);
    setBusy(true);

    const controller = new AbortController();
    abortRef.current = controller;

    await streamAgentChat(
      {
        message: text,
        interviewMode: nextInterview,
        history: historyForApi,
        signal: controller.signal,
      },
      {
        onMeta: (meta) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    status: 'streaming',
                    sources: meta.sources,
                    provider: meta.provider,
                    actions: meta.actions,
                  }
                : m,
            ),
          );
        },
        onDelta: (delta) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, status: 'streaming', content: m.content + delta } : m,
            ),
          );
        },
        onDone: (provider) => {
          setMessages((prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, status: 'complete', provider } : m)),
          );
          setBusy(false);
        },
      },
    );
  };

  const handleAction = async (act: AgentAction) => {
    if (act.type === 'project' && act.id) {
      onOpenProject(act.id);
    } else if (act.type === 'demo' && act.id) {
      if (window.innerWidth <= 640 || expanded) onClose();
      onTryDemo(act.id);
    } else if (act.type === 'section' && act.target) {
      if (window.innerWidth <= 640 || expanded) onClose();
      document.querySelector(act.target)?.scrollIntoView({ behavior: 'smooth' });
    } else if (act.type === 'copyEmail') {
      try {
        await navigator.clipboard.writeText(PORTFOLIO.profile.email);
      } catch {
        // ignore
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${++messageId.current}`,
          role: 'assistant',
          status: 'complete',
          sources: ['CONTACT'],
          content: `Copied **${PORTFOLIO.profile.email}** to your clipboard.`,
        },
      ]);
    } else if (act.type === 'resume') {
      const a = document.createElement('a');
      a.href = PORTFOLIO.profile.links.resume;
      a.download = PORTFOLIO.profile.links.resumeFilename;
      document.body.append(a);
      a.click();
      a.remove();
    }
  };

  const toggleVoice = () => {
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecLike;
      webkitSpeechRecognition?: new () => SpeechRecLike;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) return;
    if (listening && recRef.current) {
      recRef.current.stop();
      return;
    }
    const rec = new SR();
    rec.lang = 'en-IN';
    rec.interimResults = true;
    rec.continuous = false;
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    rec.onresult = (e) => {
      const transcript = Array.from(e.results)
        .map((r) => r[0].transcript)
        .join('');
      setInput(transcript);
      if (e.results[e.results.length - 1]?.isFinal && transcript.trim()) {
        setInput('');
        void sendMessage(transcript);
      }
    };
    recRef.current = rec;
    try {
      rec.start();
    } catch {
      setListening(false);
    }
  };

  const speakMsg = (msg: AgentMessage) => {
    if (!('speechSynthesis' in window)) return;
    if (speakingId === msg.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(msg.content.replace(/[*#|`]/g, ' '));
    u.lang = 'en-IN';
    u.onend = () => setSpeakingId(null);
    u.onerror = () => setSpeakingId(null);
    setSpeakingId(msg.id);
    window.speechSynthesis.speak(u);
  };

  const regenerate = (idx: number) => {
    const prevUser = [...messages.slice(0, idx)].reverse().find((m) => m.role === 'user');
    if (prevUser) void sendMessage(prevUser.content);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {expanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExpanded(false)}
              className="fixed inset-0 z-40 bg-[#0e1525]/60 backdrop-blur-sm"
            />
          )}

          <motion.section
            id="agentPanel"
            role="dialog"
            aria-modal={expanded}
            aria-label="Hardik's AI Agent"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed z-50 flex flex-col overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--card)] shadow-[0_22px_60px_rgba(14,21,37,0.28)] ${
              expanded
                ? 'inset-0 m-auto h-[min(740px,calc(100dvh-48px))] w-[min(900px,calc(100vw-32px))]'
                : 'top-[84px] right-[max(12px,calc(50%-580px))] h-[min(590px,calc(100dvh-100px))] w-[min(420px,calc(100vw-24px))]'
            }`}
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 z-10 h-[3px] bg-[var(--orange)]"
            />

            {/* Header */}
            <header className="relative z-20 flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--card)] px-4 pt-4 pb-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="relative grid h-9 w-9 flex-none place-items-center rounded-[11px] bg-[#fff0e3] text-[var(--rust)] dark:bg-[#3c2b27] dark:text-[#ff9a55]">
                  <Sparkles className="h-[18px] w-[18px]" />
                  <i className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--card)] bg-[#219e66]" />
                </span>
                <div className="min-w-0">
                  <strong className="block text-[0.94rem] leading-tight">Hardik’s AI Agent</strong>
                  <small className="block truncate text-[0.74rem] text-[var(--soft)]">
                    {interviewMode ? 'Interview mode active · Ctrl+K' : 'Express RAG API · Ctrl+K'}
                  </small>
                </div>
              </div>

              <div className="flex flex-none items-center gap-1">
                <div className="relative">
                  <button
                    type="button"
                    aria-expanded={toolsOpen}
                    aria-label="AI tools"
                    title="AI tools"
                    onClick={() => setToolsOpen((o) => !o)}
                    className={`grid h-8 w-8 place-items-center rounded-lg text-[var(--soft)] hover:bg-[var(--sand)] hover:text-[var(--ink)] ${
                      toolsOpen ? 'bg-[var(--sand)] text-[var(--ink)]' : ''
                    }`}
                  >
                    <Wand2 className="h-4 w-4" />
                  </button>
                  {toolsOpen && (
                    <div className="absolute top-10 right-0 z-30 max-h-[340px] w-[258px] overflow-y-auto rounded-2xl border border-[var(--line)] bg-[var(--card)] p-2 shadow-2xl">
                      {Array.from(new Set(TOOLS.map((t) => t.group))).map((grp) => (
                        <div key={grp} className="mb-1 last:mb-0">
                          <div className="px-2.5 pt-1.5 pb-1 font-mono text-[0.68rem] font-bold uppercase tracking-widest text-[var(--rust)]">
                            {grp}
                          </div>
                          {TOOLS.filter((t) => t.group === grp).map((tool) => (
                            <button
                              key={tool.label}
                              type="button"
                              onClick={() => {
                                setToolsOpen(false);
                                if (tool.prefill) {
                                  setInput(tool.prefill);
                                  inputRef.current?.focus();
                                } else {
                                  if (tool.interview) setInterviewMode(true);
                                  void sendMessage(tool.prompt!, tool.interview ?? interviewMode);
                                }
                              }}
                              className="flex w-full flex-col items-start rounded-lg px-2.5 py-2 text-left hover:bg-[var(--sand)]"
                            >
                              <strong className="text-[0.82rem] font-semibold text-[var(--ink)]">
                                {tool.label}
                              </strong>
                              <span className="text-[0.72rem] text-[var(--soft)]">{tool.desc}</span>
                            </button>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setExpanded((e) => !e)}
                  aria-label={expanded ? 'Restore size' : 'Expand chat'}
                  className="hidden h-8 w-8 place-items-center rounded-lg text-[var(--soft)] hover:bg-[var(--sand)] hover:text-[var(--ink)] sm:grid"
                >
                  {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    stopGenerating();
                    setInterviewMode(false);
                    setView('Chat');
                    setInput('');
                    setMessages([welcomeMessage()]);
                  }}
                  aria-label="Reset conversation"
                  title="Reset chat"
                  className="grid h-8 w-8 place-items-center rounded-lg text-[var(--soft)] hover:bg-[var(--sand)] hover:text-[var(--ink)]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close AI Agent"
                  className="grid h-8 w-8 place-items-center rounded-lg text-[var(--soft)] hover:bg-[var(--sand)] hover:text-[var(--ink)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            <div
              role="group"
              aria-label="Assistant mode"
              className="flex shrink-0 flex-wrap gap-1 border-b border-[var(--line)] px-2 py-1"
            >
              {views.map((v) => (
                <button
                  className="lab-chip !px-2 !text-xs"
                  key={v}
                  aria-pressed={v === view}
                  onClick={() => setView(v)}
                >
                  {v}
                </button>
              ))}
            </div>
            {view !== 'Chat' ? (
              <RecruiterTools
                view={view}
                projectName={projectName}
                open={(id) => {
                  onClose();
                  onOpenProject(id);
                }}
              />
            ) : (
              <>
                {/* Messages */}
                <div
                  ref={logRef}
                  role="log"
                  aria-live="polite"
                  className="flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto bg-[var(--paper)] p-4"
                >
                  {messages.map((m, idx) => {
                    const isUser = m.role === 'user';
                    return (
                      <div
                        key={m.id}
                        className={`group flex flex-col gap-1 ${isUser ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[0.88rem] leading-[1.54] ${
                            isUser
                              ? 'rounded-br-sm bg-[var(--ink)] text-[var(--paper)]'
                              : 'rounded-bl-sm border border-[var(--line)] bg-[var(--card)] text-[var(--ink)]'
                          }`}
                        >
                          {!isUser && (m.sources?.length || m.interviewMode) && (
                            <div className="mb-1.5 flex flex-wrap gap-1.5">
                              {(m.sources || []).map((s) => (
                                <span
                                  key={s}
                                  className="rounded bg-[#fff0e3] px-1.5 py-0.5 font-mono text-[0.64rem] font-bold tracking-wider text-[var(--rust)] dark:bg-[#3c2b27] dark:text-[#ff9a55]"
                                >
                                  {s}
                                </span>
                              ))}
                              {m.interviewMode && (
                                <span className="rounded bg-[#e5f7f3] px-1.5 py-0.5 font-mono text-[0.64rem] font-bold tracking-wider text-[#0b7665] dark:bg-[#1c3234] dark:text-[#56d6b1]">
                                  INTERVIEW
                                </span>
                              )}
                            </div>
                          )}

                          {m.status === 'thinking' ? (
                            <span className="inline-flex items-center gap-2 font-mono text-[0.78rem] text-[var(--soft)]">
                              <span className="h-2 w-2 animate-ping rounded-full bg-[var(--orange)]" />
                              Searching portfolio…
                            </span>
                          ) : isUser ? (
                            m.content
                          ) : (
                            <>
                              <MarkdownLite content={m.content} />
                              {m.status === 'streaming' && <span className="stream-cursor" />}
                            </>
                          )}

                          {!isUser && m.status === 'complete' && m.actions && m.actions.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {m.actions.map((act, ai) =>
                                act.href ? (
                                  <a
                                    key={ai}
                                    href={act.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[0.76rem] font-semibold transition ${
                                      act.primary
                                        ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] hover:border-[var(--orange)] hover:bg-[var(--orange)] hover:text-[#101526]'
                                        : 'border-[var(--line)] bg-[var(--sand)] text-[var(--ink)] hover:border-[var(--orange)]'
                                    }`}
                                  >
                                    {act.label}
                                  </a>
                                ) : (
                                  <button
                                    key={ai}
                                    type="button"
                                    onClick={() => void handleAction(act)}
                                    className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[0.76rem] font-semibold transition ${
                                      act.primary
                                        ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] hover:border-[var(--orange)] hover:bg-[var(--orange)] hover:text-[#101526]'
                                        : 'border-[var(--line)] bg-[var(--sand)] text-[var(--ink)] hover:border-[var(--orange)]'
                                    }`}
                                  >
                                    {act.label}
                                  </button>
                                ),
                              )}
                            </div>
                          )}
                        </div>

                        {!isUser && m.status === 'complete' && (
                          <div className="flex items-center gap-0.5 pl-1 opacity-70 transition group-hover:opacity-100 sm:opacity-45">
                            <button
                              type="button"
                              aria-label="Copy response"
                              onClick={async () => {
                                try {
                                  await navigator.clipboard.writeText(m.content);
                                  setCopiedId(m.id);
                                  setTimeout(() => setCopiedId(null), 1400);
                                } catch {
                                  // ignore
                                }
                              }}
                              className="grid h-6 w-6 place-items-center rounded-md text-[var(--soft)] hover:bg-[var(--sand)] hover:text-[var(--ink)]"
                            >
                              {copiedId === m.id ? (
                                <Check className="h-3.5 w-3.5 text-[#219e66]" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              aria-label="Read aloud"
                              onClick={() => speakMsg(m)}
                              className={`grid h-6 w-6 place-items-center rounded-md hover:bg-[var(--sand)] ${
                                speakingId === m.id ? 'text-[var(--rust)]' : 'text-[var(--soft)]'
                              }`}
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              aria-label="Helpful"
                              onClick={() => setFeedback((f) => ({ ...f, [m.id]: 'up' }))}
                              className={`grid h-6 w-6 place-items-center rounded-md hover:bg-[var(--sand)] ${
                                feedback[m.id] === 'up' ? 'text-[#219e66]' : 'text-[var(--soft)]'
                              }`}
                            >
                              <ThumbsUp className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              aria-label="Not helpful"
                              onClick={() => setFeedback((f) => ({ ...f, [m.id]: 'down' }))}
                              className={`grid h-6 w-6 place-items-center rounded-md hover:bg-[var(--sand)] ${
                                feedback[m.id] === 'down' ? 'text-[var(--rust)]' : 'text-[var(--soft)]'
                              }`}
                            >
                              <ThumbsDown className="h-3 w-3" />
                            </button>
                            {m.id !== 'welcome' && (
                              <button
                                type="button"
                                aria-label="Regenerate response"
                                onClick={() => regenerate(idx)}
                                className="grid h-6 w-6 place-items-center rounded-md text-[var(--soft)] hover:bg-[var(--sand)] hover:text-[var(--ink)]"
                              >
                                <RotateCcw className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Suggested prompts */}
                <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-t border-[var(--line)] bg-[var(--card)] px-3.5 py-2.5">
                  {projectName && (
                    <strong className="self-center whitespace-nowrap text-xs text-[var(--rust)]">
                      {projectName}
                    </strong>
                  )}
                  {(projectName
                    ? [
                        'What did Hardik build?',
                        'Why this stack?',
                        'What was challenging?',
                        'How could it scale?',
                      ]
                    : (starters[activeSection ?? ''] ?? INITIAL_PROMPTS)
                  ).map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="flex-none rounded-full border border-[var(--line)] bg-[var(--sand)] px-3 py-1 text-[0.76rem] font-semibold text-[var(--soft)] whitespace-nowrap hover:border-[var(--orange)] hover:bg-[var(--card)] hover:text-[var(--ink)]"
                    >
                      {prompt}
                    </button>
                  ))}
                  {interviewMode && (
                    <button
                      type="button"
                      onClick={() => setInterviewMode(false)}
                      className="flex-none rounded-full border border-[#0b7665] bg-[#e5f7f3] px-3 py-1 text-[0.76rem] font-semibold text-[#0b7665] whitespace-nowrap dark:bg-[#1c3234] dark:text-[#56d6b1]"
                    >
                      Exit Interview Mode
                    </button>
                  )}
                </div>

                {/* Composer */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (busy) {
                      stopGenerating();
                      return;
                    }
                    const val = input;
                    setInput('');
                    void sendMessage(val);
                  }}
                  className="flex items-center gap-2 bg-[var(--card)] px-3 pb-3 pt-1"
                >
                  {micSupported && (
                    <button
                      type="button"
                      onClick={toggleVoice}
                      aria-label="Speak your question"
                      className={`grid h-9 w-9 flex-none place-items-center rounded-full border transition ${
                        listening
                          ? 'border-[var(--orange)] bg-[var(--orange)]/20 text-[var(--orange)]'
                          : 'border-[var(--line)] bg-[var(--sand)] text-[var(--soft)] hover:border-[var(--orange)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <Mic className="h-4 w-4" />
                    </button>
                  )}
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      interviewMode
                        ? 'Ask Hardik an interview question…'
                        : 'Ask about projects, skills, SIH 2025…'
                    }
                    className="min-w-0 flex-1 rounded-full border border-[var(--line)] bg-[var(--paper)] px-4 py-2 text-[0.88rem] text-[var(--ink)] outline-none placeholder:text-[var(--soft)] focus:border-[var(--orange)]"
                  />
                  <button
                    type="submit"
                    aria-label={busy ? 'Stop generating' : 'Send message'}
                    className={`grid h-9 w-9 flex-none place-items-center rounded-full transition ${
                      busy
                        ? 'bg-[var(--orange)] text-[#101526]'
                        : 'bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--orange)] hover:text-[#101526]'
                    }`}
                  >
                    {busy ? (
                      <Square className="h-3.5 w-3.5 fill-current" />
                    ) : (
                      <ArrowUp className="h-4 w-4" />
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.section>
        </>
      )}
    </AnimatePresence>
  );
}
