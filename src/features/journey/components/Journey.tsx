import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Code2,
  GraduationCap,
  Plus,
  Trophy,
} from 'lucide-react';
import {
  PORTFOLIO,
  TOTAL_CERTIFICATES,
  TOTAL_COURSES,
  TOTAL_HACKATHONS,
} from '@/data/portfolio';

type AwardFilter = 'all' | 'hackathon' | 'course';

interface JourneyProps {
  focusItemId: string | null;
  onFocusHandled: () => void;
}

export function Journey({ focusItemId, onFocusHandled }: JourneyProps) {
  const [filter, setFilter] = useState<AwardFilter>('all');
  const [openIds, setOpenIds] = useState<Set<string>>(new Set(['sih']));

  useEffect(() => {
    if (!focusItemId) return;
    const isAch = PORTFOLIO.achievements.some((a) => a.id === focusItemId);
    if (isAch) {
      setFilter('all');
      setOpenIds((prev) => new Set(prev).add(focusItemId));
    }
    requestAnimationFrame(() => {
      document.getElementById(`journey-${focusItemId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    });
    onFocusHandled();
  }, [focusItemId, onFocusHandled]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const visibleAwards = PORTFOLIO.achievements.filter(
    (a) => filter === 'all' || a.kind === filter
  );

  return (
    <section id="journey" className="wrap border-t border-[var(--line)] py-16">
      <div className="eyebrow">Background</div>
      <h2 className="mt-2 mb-3 text-[clamp(2rem,3.1vw,2.8rem)]">
        My journey<span className="text-[var(--orange)]">.</span>
      </h2>
      <p className="max-w-[60ch] leading-[1.65] text-[var(--soft)]">
        Hands-on internship work, my computer science degree, and the hackathons and courses along the way.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {PORTFOLIO.experience.map((item) => {
          const isExp = item.kind === 'Experience';
          const Icon = isExp ? Briefcase : GraduationCap;
          return (
            <article
              key={item.id}
              id={`journey-${item.id}`}
              className={`relative flex flex-col overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-6 shadow-[0_5px_18px_rgba(47,27,9,0.03)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_var(--shadow)] sm:p-7 ${
                isExp ? 'hover:border-[var(--orange)]' : 'hover:border-[#7c5ce6]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[3px] ${
                  isExp ? 'bg-[var(--orange)]' : 'bg-[#7c5ce6]'
                }`}
              />

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-2.5 font-mono text-[0.78rem] font-semibold uppercase tracking-[0.08em] ${
                    isExp
                      ? 'text-[#c4490d] dark:text-[#ff9a55]'
                      : 'text-[#5c3ec2] dark:text-[#c3a7ff]'
                  }`}
                >
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-[10px] ${
                      isExp
                        ? 'bg-[#fff0e3] dark:bg-[#3c2b27]'
                        : 'bg-[#efeaff] dark:bg-[#2a2542]'
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  {item.kind}
                </span>

                <span className="rounded-full bg-[var(--sand)] px-3 py-1 font-mono text-[0.76rem] font-semibold uppercase text-[var(--soft)]">
                  {item.date}
                </span>
              </div>

              <h3 className="text-[clamp(1.35rem,2vw,1.65rem)] leading-[1.2]">{item.label}</h3>
              <div className="mt-2 font-semibold text-[var(--ink)]/90">{item.org}</div>
              <p className="mt-3.5 mb-5 leading-[1.68] text-[var(--soft)]">{item.description}</p>

              <ul className="mt-auto flex flex-wrap gap-2 border-t border-[var(--line)] pt-4">
                {item.chips.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-lg bg-[var(--sand)] px-2.5 py-1 text-[0.82rem] font-semibold text-[var(--ink)]"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="mt-12 grid items-start gap-9 border-t border-[var(--line)] pt-12 lg:grid-cols-[minmax(260px,34%)_minmax(0,1fr)] lg:gap-12">
        <div className="lg:sticky lg:top-[96px]">
          <div className="eyebrow">Milestones</div>
          <h3 className="mt-2 mb-3 text-[clamp(1.55rem,2.3vw,1.95rem)]">
            Hackathons &amp; courses
          </h3>
          <p className="text-[0.95rem] leading-[1.62] text-[var(--soft)]">
            Competitions I participated in and technical coursework I completed. Open any item for details and certificates.
          </p>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.88rem] text-[var(--soft)]">
            <span className="inline-flex items-baseline gap-1.5">
              <strong className="text-[1.15rem] font-extrabold text-[var(--ink)] tabular-nums">
                {TOTAL_HACKATHONS}
              </strong>
              Hackathons
            </span>
            <span className="inline-flex items-baseline gap-1.5">
              <strong className="text-[1.15rem] font-extrabold text-[var(--ink)] tabular-nums">
                {TOTAL_COURSES}
              </strong>
              Courses
            </span>
            <span className="inline-flex items-baseline gap-1.5">
              <strong className="text-[1.15rem] font-extrabold text-[var(--ink)] tabular-nums">
                {TOTAL_CERTIFICATES}
              </strong>
              Certificates
            </span>
          </div>

          <div
            role="group"
            aria-label="Filter hackathons and courses"
            className="mt-5 inline-flex gap-1 rounded-xl bg-[var(--sand)] p-1.5"
          >
            {(
              [
                ['all', 'All'],
                ['hackathon', 'Hackathons'],
                ['course', 'Courses'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
                className={`rounded-lg px-3.5 py-1.5 text-[0.84rem] font-semibold transition ${
                  filter === key
                    ? 'bg-[var(--card)] text-[var(--ink)] shadow-sm'
                    : 'text-[var(--soft)] hover:text-[var(--ink)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--card)] shadow-[0_5px_18px_rgba(47,27,9,0.03)]">
          {visibleAwards.map((a) => {
            const isOpen = openIds.has(a.id);
            const isHack = a.kind === 'hackathon';
            const Icon = a.highlight ? Trophy : isHack ? Code2 : BookOpen;

            return (
              <div
                key={a.id}
                id={`journey-${a.id}`}
                className={`border-b border-[var(--line)] last:border-0 ${
                  a.highlight ? 'shadow-[inset_3px_0_0_var(--orange)]' : ''
                } ${isOpen ? 'bg-[var(--sand)]/40' : ''}`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(a.id)}
                  className="flex w-full items-center gap-3.5 px-5 py-4 text-left transition hover:bg-[var(--sand)]/60 sm:gap-4 sm:px-6"
                >
                  <span
                    className={`grid h-10 w-10 flex-none place-items-center rounded-[11px] ${
                      isHack
                        ? 'bg-[#fff0e3] text-[#c4490d] dark:bg-[#3c2b27] dark:text-[#ff9a55]'
                        : 'bg-[#e5f7f3] text-[#0b7665] dark:bg-[#1c3234] dark:text-[#56d6b1]'
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <strong className="block text-[1.02rem] leading-snug text-[var(--ink)]">
                      {a.label}
                    </strong>
                    <span className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.82rem] font-medium text-[var(--soft)]">
                      {a.highlight && (
                        <span className="rounded bg-[#fff0e3] px-2 py-0.5 font-mono text-[0.7rem] font-bold uppercase tracking-wider text-[#c4490d] dark:bg-[#3c2b27] dark:text-[#ff9a55]">
                          {a.highlight}
                        </span>
                      )}
                      {a.sub}
                    </span>
                  </span>

                  <span className="flex flex-none items-center gap-2.5">
                    {a.certificateUrl && (
                      <span className="hidden rounded bg-[#e5f7f3] px-2 py-0.5 font-mono text-[0.7rem] font-bold uppercase tracking-wider text-[#0b7665] sm:inline dark:bg-[#1c3234] dark:text-[#56d6b1]">
                        Cert
                      </span>
                    )}
                    <small className="font-mono text-[0.82rem] text-[var(--soft)]">{a.date}</small>
                    <span
                      className={`grid h-[30px] w-[30px] place-items-center rounded-full border transition duration-200 ${
                        isOpen
                          ? 'rotate-45 border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]'
                          : 'border-[var(--line)] bg-[var(--paper)] text-[var(--rust)]'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pl-[74px] sm:px-6 sm:pb-6 sm:pl-[80px]">
                    <p className="max-w-[58ch] text-[0.94rem] leading-[1.65] text-[var(--soft)]">
                      {a.description}
                    </p>
                    {a.certificateUrl && (
                      <a
                        href={a.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3.5 inline-flex items-center gap-2 rounded-[10px] border border-[var(--line)] bg-[var(--card)] px-4 py-2 text-[0.86rem] font-semibold text-[var(--ink)] hover:border-[var(--orange)] hover:bg-[var(--orange)] hover:text-[#101526]"
                      >
                        <Award className="h-4 w-4" />
                        View certificate
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
