import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, MapPin } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/BrandIcons';
import { PORTFOLIO, TOTAL_CERTIFICATES, TOTAL_HACKATHONS, TOTAL_SKILLS } from '@/data/portfolio';

interface TermLine {
  kind: 'cmd' | 'ok' | 'text' | 'muted' | 'warn';
  text: string;
}

interface ContactProps {
  onOpenProject: (id: string) => void;
}

export function Contact({ onOpenProject }: ContactProps) {
  const { profile, projects, toolkit } = PORTFOLIO;
  const [clock, setClock] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copied = copyStatus === 'copied';
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [lines, setLines] = useState<TermLine[]>([
    { kind: 'cmd', text: 'status --availability' },
    { kind: 'ok', text: `✓ Open to internships — Full-stack & AI/ML roles.` },
    { kind: 'muted', text: `Based in ${profile.shortLocation}.` },
    { kind: 'cmd', text: 'connect --email' },
    { kind: 'text', text: `Ready to chat → ${profile.email}` },
    { kind: 'muted', text: "Type 'help' below or tap a quick command chip." },
  ]);
  const outRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    const tick = () => setClock(fmt.format(new Date()).toUpperCase());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (outRef.current) outRef.current.scrollTop = outRef.current.scrollHeight;
  }, [lines]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('copied');
      return true;
    } catch {
      setCopyStatus('failed');
      return false;
    } finally {
      setTimeout(() => setCopyStatus('idle'), 3000);
    }
  };

  const runCommand = async (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    setCmdHistory((prev) => [...prev, cmd]);
    setHistIdx(cmdHistory.length + 1);
    const full = cmd.toLowerCase();
    const key = full.split(/\s+/)[0];

    if (key === 'clear' || key === 'cls') {
      setLines([{ kind: 'muted', text: "Screen cleared. Type 'help' to see commands." }]);
      return;
    }

    const reply: TermLine[] = [{ kind: 'cmd', text: cmd }];

    if (full === 'sudo hire hardik' || key === 'hire') {
      reply.push({
        kind: 'ok',
        text: `✓ Permission granted! Email ${profile.email} to kick things off.`,
      });
    } else if (key === 'help') {
      reply.push(
        { kind: 'text', text: 'whoami   — short intro & education' },
        { kind: 'text', text: 'status   — availability & location' },
        { kind: 'text', text: 'projects — list featured projects' },
        { kind: 'text', text: 'skills   — toolkit summary' },
        { kind: 'text', text: 'email    — show & copy email address' },
        { kind: 'text', text: 'socials  — GitHub & LinkedIn links' },
        { kind: 'text', text: 'clear    — clear terminal output' },
      );
    } else if (key === 'whoami' || key === 'about') {
      reply.push(
        { kind: 'text', text: `${profile.name} · ${profile.role}` },
        { kind: 'muted', text: profile.education.degree },
        { kind: 'muted', text: `${profile.education.school} · ${profile.education.detail}` },
      );
    } else if (key === 'status') {
      reply.push(
        { kind: 'ok', text: `● Available — ${profile.availabilityLong}.` },
        { kind: 'muted', text: `${profile.location} · ${profile.replyTime}.` },
      );
    } else if (key === 'projects' || key === 'ls') {
      projects.forEach((p, i) => {
        reply.push({ kind: 'text', text: `0${i + 1} ${p.label} — ${p.date}` });
      });
    } else if (key === 'skills' || key === 'stack') {
      toolkit.forEach((g) => {
        const names = Object.keys(g.skills);
        reply.push({
          kind: 'text',
          text: `${g.name} (${names.length}) → ${names.join(', ')}`,
        });
      });
    } else if (key === 'email' || key === 'mail') {
      const success = await copyEmail();
      reply.push(
        success
          ? { kind: 'ok', text: 'Copied ' + profile.email }
          : { kind: 'warn', text: 'Copy manually: ' + profile.email },
      );
    } else if (key === 'socials' || key === 'links') {
      reply.push(
        { kind: 'text', text: `GitHub   → ${profile.links.github}` },
        { kind: 'text', text: `LinkedIn → ${profile.links.linkedin}` },
      );
    } else {
      reply.push({ kind: 'warn', text: `command not found: ${cmd} (try 'help')` });
    }

    setLines((prev) => [...prev, ...reply]);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--line)] bg-[var(--sand)] py-16 md:py-[72px]"
    >
      <div className="wrap">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="eyebrow">Contact</div>
            <h2 id="contact-heading" className="mt-2 mb-3 text-[clamp(2.2rem,3.8vw,3.3rem)]">
              Have something in mind? <em className="accent-serif">Let’s talk</em>
              <span className="text-[var(--orange)]">.</span>
            </h2>
            <div className="flex flex-wrap items-center gap-2.5 text-[0.95rem] text-[var(--soft)]">
              <span className="pulse-dot" aria-hidden="true" />
              <span>{profile.availabilityLong}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[var(--ink)]">{profile.replyTime}</span>
            </div>
          </div>

          {clock && (
            <div
              aria-label="Local time in Chhatrapati Sambhajinagar"
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-2 font-mono text-[0.78rem] font-semibold tracking-wider text-[var(--ink)]"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--orange)] shadow-[0_0_0_3px_rgba(250,102,38,0.2)]" />
              IST · {clock}
            </div>
          )}
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(320px,1fr)_minmax(0,1.28fr)]">
          {/* Interactive Shell */}
          <div
            role="region"
            aria-label="Interactive portfolio terminal"
            className="flex min-h-[390px] flex-col overflow-hidden rounded-[20px] border border-[#262f45] bg-[#141a2a] text-[#e6eaf2] shadow-[0_12px_32px_rgba(20,26,42,0.18)] dark:border-[var(--line)] dark:bg-[#0f1422]"
          >
            <div className="flex items-center gap-3 border-b border-[#262f45] bg-[#1b2236] px-4 py-3 dark:border-[var(--line)] dark:bg-[#161c2d]">
              <div className="flex gap-1.5" aria-hidden="true">
                <i className="block h-2.5 w-2.5 rounded-full bg-[#ff8b48]" />
                <i className="block h-2.5 w-2.5 rounded-full bg-[#f5c16c]" />
                <i className="block h-2.5 w-2.5 rounded-full bg-[#56d6b1]" />
              </div>
              <span className="font-mono text-[0.78rem] text-[#9aa3b8]">hardik@saraf — ~</span>
              <span className="ml-auto rounded bg-[#ff8b48]/15 px-2 py-0.5 font-mono text-[0.68rem] font-semibold uppercase tracking-widest text-[#ffab73]">
                shell
              </span>
            </div>

            <div
              ref={outRef}
              role="log"
              aria-live="polite"
              className="term-scroll flex h-0 min-h-[230px] flex-1 flex-col gap-1 overflow-y-auto px-5 py-4 font-mono text-[0.86rem] leading-[1.68]"
            >
              {lines.map((l, i) => (
                <div
                  key={i}
                  className={
                    l.kind === 'cmd'
                      ? 'mt-2 text-[#fff9ee] first:mt-0'
                      : l.kind === 'ok'
                        ? 'font-semibold text-[#56d6b1]'
                        : l.kind === 'warn'
                          ? 'font-semibold text-[#ff8a80]'
                          : l.kind === 'muted'
                            ? 'text-[#98a2b8]'
                            : 'text-[#e6eaf2]'
                  }
                >
                  {l.kind === 'cmd' ? (
                    <>
                      <span className="mr-1.5 font-bold text-[#ff8b48]">&gt;</span>
                      {l.text}
                    </>
                  ) : (
                    l.text
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-[#262f45] bg-[#171e30] px-4 py-2.5 dark:border-[var(--line)] dark:bg-[#121828]">
              {['help', 'whoami', 'projects', 'skills', 'email', 'socials', 'clear'].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="rounded-md border border-[#2e3852] bg-[#1d263b] px-2.5 py-1 font-mono text-[0.74rem] text-[#cfd6e4] transition hover:border-[#ff8b48] hover:bg-[#ff8b48]/15 hover:text-[#fff9ee]"
                >
                  {cmd}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onOpenProject('satquery')}
                className="ml-auto rounded-md border border-[#ff8b48]/35 bg-[#ff8b48]/10 px-2.5 py-1 font-mono text-[0.74rem] text-[#ffab73] hover:bg-[#ff8b48]/20"
              >
                open SatQuery
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
                setInput('');
              }}
              className="flex items-center gap-2.5 border-t border-[#262f45] bg-[#101524] px-4 py-3 dark:border-[var(--line)] dark:bg-[#0c101b]"
            >
              <span className="hidden whitespace-nowrap font-mono text-[0.82rem] font-semibold text-[#56d6b1] sm:inline">
                hardik<span className="text-[#6f7a94]">:</span>
                <span className="text-[#c3a7ff]">~</span>
              </span>
              <span className="font-mono text-[0.84rem] font-bold text-[#ff8b48]">$</span>
              <input
                type="text"
                value={input}
                aria-label="Terminal command"
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Tab' && !e.shiftKey && input.trim()) {
                    const matches = [
                      'whoami',
                      'help',
                      'projects',
                      'email',
                      'socials',
                      'skills',
                      'status',
                      'clear',
                      'hire',
                    ].filter((c) => c.startsWith(input.trim().toLowerCase()));
                    if (matches.length === 1 && matches[0] !== input) {
                      e.preventDefault();
                      setInput(matches[0]);
                      return;
                    }
                  }
                  if (e.key === 'ArrowUp' && cmdHistory.length) {
                    e.preventDefault();
                    const next = Math.max(0, histIdx - 1);
                    setHistIdx(next);
                    setInput(cmdHistory[next] || '');
                  } else if (e.key === 'ArrowDown' && cmdHistory.length) {
                    e.preventDefault();
                    const next = Math.min(cmdHistory.length, histIdx + 1);
                    setHistIdx(next);
                    setInput(cmdHistory[next] || '');
                  }
                }}
                placeholder="Type help or press Tab to complete…"
                className="min-w-0 flex-1 bg-transparent font-mono text-[0.86rem] text-[#fff9ee] outline-none placeholder:text-[#6d7892]"
              />
              <button
                type="submit"
                className="rounded-md bg-[#ff8b48] px-3 py-1.5 font-mono text-[0.76rem] font-bold text-[#101526] hover:bg-[#ffaa70]"
              >
                Run
              </button>
            </form>
          </div>

          {/* Right stacked Bento cards */}
          <div className="order-first flex flex-col gap-5">
            <div className="relative overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-6 shadow-[0_5px_18px_rgba(47,27,9,0.03)]">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-[var(--orange)]" />
              <div className="eyebrow mb-3">Quick contact</div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] py-3">
                <div className="min-w-0">
                  <span className="block font-mono text-[0.68rem] font-semibold uppercase tracking-widest text-[var(--soft)]">
                    Email
                  </span>
                  <a
                    href={`mailto:${profile.email}?subject=Full-stack%20or%20AI%20opportunity`}
                    className="block break-all font-semibold text-[var(--ink)] hover:text-[var(--rust)]"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  aria-live="polite"
                  onClick={copyEmail}
                  className={`inline-flex flex-none items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.82rem] font-semibold transition ${
                    copied
                      ? 'border-[#0b7665] bg-[#e5f7f3] text-[#0b7665] dark:border-[#56d6b1] dark:bg-[#1c3234] dark:text-[#56d6b1]'
                      : 'border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--orange)] hover:text-[var(--rust)]'
                  }`}
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied!' : copyStatus === 'failed' ? 'Copy manually' : 'Copy email'}
                </button>
              </div>

              <div className="border-b border-[var(--line)] py-3">
                <span className="block font-mono text-[0.68rem] font-semibold uppercase tracking-widest text-[var(--soft)]">
                  Location
                </span>
                <span className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-[var(--ink)]">
                  <MapPin className="h-4 w-4 text-[var(--orange)]" />
                  {profile.shortLocation}
                </span>
              </div>

              <p className="mt-3.5 mb-4 text-[0.88rem] leading-relaxed text-[var(--soft)]">
                B.Tech CSE · Minor in Cyber Security · {profile.education.shortSchool} ·{' '}
                {profile.education.detail}
              </p>

              <div className="flex flex-wrap gap-2.5">
                <a
                  className="btn-ui solid !h-[42px] !px-4 !text-[0.88rem]"
                  href={`mailto:${profile.email}?subject=Full-stack%20or%20AI%20opportunity`}
                >
                  Send email
                </a>
                <a href="/hardik-saraf.vcf" download className="lab-chip border border-[var(--line)]">
                  Save contact
                </a>
                <a
                  href={profile.links.resume}
                  download={profile.links.resumeFilename}
                  className="btn-ui solid !h-[42px] !px-4 !text-[0.88rem]"
                >
                  <Download className="h-4 w-4" />
                  Resume
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ui !h-[42px] !border-[var(--line)] !bg-[var(--paper)] !px-4 !text-[0.88rem] hover:!border-[var(--orange)]"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ui !h-[42px] !border-[var(--line)] !bg-[var(--paper)] !px-4 !text-[0.88rem] hover:!border-[var(--orange)]"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="flex flex-1 flex-col rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-6 shadow-[0_5px_18px_rgba(47,27,9,0.03)]">
              <div className="eyebrow mb-3">Current focus</div>
              <ul className="mb-5 flex flex-wrap gap-2">
                {profile.focusAreas.map((area, i) => {
                  const dotColors = ['var(--orange)', '#7c5ce6', '#0b7665', '#d87a1a'];
                  return (
                    <li
                      key={area}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--sand)] px-3 py-1 text-[0.82rem] font-semibold"
                    >
                      <span
                        className="h-[7px] w-[7px] rounded-full"
                        style={{ background: dotColors[i % dotColors.length] }}
                      />
                      {area}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto grid grid-cols-2 gap-2.5">
                {[
                  [projects.length, 'Projects'],
                  [TOTAL_SKILLS, 'Skills'],
                  [TOTAL_HACKATHONS, 'Hackathons'],
                  [TOTAL_CERTIFICATES, 'Certificates'],
                ].map(([val, label]) => (
                  <div
                    key={label}
                    className="rounded-[13px] border border-[var(--line)] bg-[var(--sand)] px-4 py-3.5"
                  >
                    <strong className="block text-[1.5rem] font-extrabold leading-none tracking-[-0.04em] tabular-nums">
                      {val}
                    </strong>
                    <span className="mt-1 block text-[0.78rem] font-medium text-[var(--soft)]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
