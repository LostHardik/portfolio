import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, BookOpen, Code2, Plus, Trophy } from 'lucide-react';
import { PORTFOLIO, TOTAL_CERTIFICATES, TOTAL_COURSES, TOTAL_HACKATHONS } from '@/data/portfolio';

type AwardFilter = 'all' | 'hackathon' | 'course';

interface JourneyProps {
  focusItemId: string | null;
  onFocusHandled: () => void;
}

export function Experience() {
  return (
    <section id="journey" className="wrap border-t border-[var(--line)] py-16">
      <div className="eyebrow">Background</div>
      <h2 className="mt-2 mb-3 text-[clamp(2rem,3.1vw,2.8rem)]">
        Experience &amp; education<span className="text-[var(--orange)]">.</span>
      </h2>

      <div className="mt-9 border-l border-[var(--line)]">
        {PORTFOLIO.experience.map((item) => (
          <article
            key={item.id}
            id={'journey-' + item.id}
            className="relative grid gap-5 pb-10 pl-7 last:pb-0 md:grid-cols-[25%_1fr]"
          >
            <span
              aria-hidden="true"
              className="absolute top-2 -left-1.5 size-3 rounded-full bg-[var(--orange)]"
            />
            <div>
              <strong className="text-[var(--rust)]">{item.date}</strong>
              <img
                alt=""
                src={item.id === 'infra' ? '/infosys.svg' : '/mgm.png'}
                className="mt-3 h-16 w-28 rounded-lg bg-white object-contain p-2"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="text-2xl">{item.label}</h3>
              <p className="mt-1 font-semibold">{item.org}</p>
              <p className="mt-3 max-w-[62ch] text-[var(--soft)]">{item.description}</p>
              {item.id === 'infra' && (
                <p className="mt-3 font-mono text-sm text-[var(--rust)]">InfraScan · Computer vision</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Journey({ focusItemId, onFocusHandled }: JourneyProps) {
  const [certificate, setCertificate] = useState('');
  const [filter, setFilter] = useState<AwardFilter>('all');
  const [openIds, setOpenIds] = useState<Set<string>>(new Set(['sih']));

  useEffect(() => {
    if (!focusItemId) return;
    const frame = requestAnimationFrame(() => {
      if (PORTFOLIO.achievements.some((a) => a.id === focusItemId)) {
        setFilter('all');
        setOpenIds((prev) => new Set(prev).add(focusItemId));
      }
      requestAnimationFrame(() => {
        document.getElementById(`journey-${focusItemId}`)?.scrollIntoView({ block: 'center' });
      });
      onFocusHandled();
    });
    return () => cancelAnimationFrame(frame);
  }, [focusItemId, onFocusHandled]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const visibleAwards = PORTFOLIO.achievements.filter((a) => filter === 'all' || a.kind === filter);

  return (
    <section id="achievements" className="wrap border-t border-[var(--line)] py-16">
      {certificate && (
        <dialog
          aria-label="Certificate preview"
          ref={(el) => {
            if (el && !el.open) el.showModal();
          }}
          onClose={() => setCertificate('')}
          className="m-auto w-[92vw] max-w-5xl rounded-xl bg-[var(--card)] p-4 text-[var(--ink)] backdrop:bg-black/70"
        >
          <div className="mb-3 flex items-center justify-between">
            <a
              href={'/' + certificate + '.pdf'}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Open PDF ↗
            </a>
            <button className="lab-chip" onClick={() => setCertificate('')}>
              Close
            </button>
          </div>
          <iframe title="Certificate PDF" className="h-[73vh] w-full" src={'/' + certificate + '.pdf'} />
        </dialog>
      )}
      <div className="grid items-start gap-9 lg:grid-cols-[minmax(260px,34%)_minmax(0,1fr)] lg:gap-12">
        <div className="lg:sticky lg:top-[96px]">
          <div className="eyebrow">Milestones</div>
          <h2 className="mt-2 mb-3 text-[clamp(2rem,3.1vw,2.8rem)]">
            Achievements<span className="text-[var(--orange)]">.</span>
          </h2>
          <p className="text-[0.95rem] leading-[1.62] text-[var(--soft)]">
            Competitions I participated in and technical coursework I completed. Open any item for
            details and certificates.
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
                  a.highlight ? 'sih-feature shadow-[inset_3px_0_0_var(--orange)]' : ''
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
                    {a.id === 'sih' && (
                      <a
                        href="#playground/tarang"
                        className="mt-3 block font-semibold text-[var(--rust)] underline"
                      >
                        Explore Tarang →
                      </a>
                    )}
                    {a.certificateUrl && (
                      <button
                        className="lab-chip mr-2 mt-3 border border-[var(--line)]"
                        onClick={() => setCertificate(a.id)}
                      >
                        Preview certificate
                      </button>
                    )}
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
