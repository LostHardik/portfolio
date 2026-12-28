import { useState } from 'react';
import { ArrowUpRight, Layers, Play, Rocket } from 'lucide-react';
import { Github } from '@/components/ui/BrandIcons';
import { PORTFOLIO, type ProjectItem } from '@/data/portfolio';
import { CARDS } from '../cards';

type ProjectFilter = 'all' | 'web' | 'ai';

const SECONDARY =
  'inline-flex h-10 items-center gap-1.5 rounded-xl border border-[var(--line)] px-3 text-[0.85rem] font-semibold hover:border-[var(--orange)]';

interface ProjectsProps {
  onOpenCaseStudy: (project: ProjectItem) => void;
  onTryDemo: (id: string) => void;
}

export function Projects({ onOpenCaseStudy, onTryDemo }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const visible = PORTFOLIO.projects.filter(
    (p) => filter === 'all' || p.category === filter
  );

  return (
    <section id="projects" className="wrap border-t border-[var(--line)] py-16">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-[clamp(2rem,3.1vw,2.8rem)]">
          Selected projects<span className="text-[var(--orange)]">.</span>
        </h2>

        <div
          role="group"
          aria-label="Project categories"
          className="flex gap-1 rounded-xl bg-[var(--sand)] p-1.5"
        >
          {(
            [
              ['all', 'All'],
              ['web', 'Full-stack'],
              ['ai', 'AI & ML'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className={`rounded-lg px-4 py-2 text-[0.9rem] font-semibold transition ${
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

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => {
          const { accent, headline, details } = CARDS[p.id];
          const hasLive = Boolean(p.link && p.link !== p.repo);
          const tint = { color: `color-mix(in srgb, ${accent} 55%, var(--ink))` };

          return (
            <article
              key={p.id}
              className="flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-[var(--line)] bg-[var(--card)]"
            >
              <div
                aria-hidden="true"
                className="flex h-32 items-center justify-end border-b border-[var(--line)] px-6 font-serif text-[2.8rem] font-bold"
                style={{
                  color: `color-mix(in srgb, ${accent} 45%, transparent)`,
                  background: `linear-gradient(var(--line) 1px, transparent 1px) 0 0 / 32px 32px, linear-gradient(90deg, var(--line) 1px, transparent 1px) 0 0 / 32px 32px, radial-gradient(circle at 0 0, color-mix(in srgb, ${accent} 30%, transparent), transparent 65%)`,
                }}
              >
                {p.label.slice(0, 2).toUpperCase()}
              </div>

              <div className="flex flex-1 flex-col p-7">
                <span
                  className="mb-6 grid h-12 w-12 place-items-center rounded-xl border"
                  style={{ ...tint, borderColor: accent }}
                >
                  <Rocket className="h-5 w-5" />
                </span>
                <span className="font-mono text-[0.8rem] font-bold uppercase" style={tint}>
                  {p.date}
                </span>
                <h3 className="mt-3 text-[1.55rem]">{p.label}</h3>
                <p className="mt-3 font-semibold">{headline}</p>
                <p className="mt-3 mb-6 leading-[1.6] text-[var(--soft)]">{details}</p>

                <ul className="mt-auto mb-5 flex flex-wrap gap-2" aria-label="Key technologies">
                  {p.tags.slice(0, 5).map((t) => (
                    <li key={t} className="rounded-lg border border-[var(--line)] px-2.5 py-1 font-mono text-[0.76rem]">
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2.5 border-t border-[var(--line)] pt-5">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(p)}
                    className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-[0.85rem] font-bold text-[#101526]"
                    style={{ background: accent }}
                  >
                    Case study
                    <Layers className="h-4 w-4" />
                  </button>
                  {hasLive ? (
                    <a href={p.link!} target="_blank" rel="noopener noreferrer" className={SECONDARY}>
                      <ArrowUpRight className="h-4 w-4" />
                      Live demo
                    </a>
                  ) : (
                    <button type="button" onClick={() => onTryDemo(p.id)} className={SECONDARY}>
                      <Play className="h-3.5 w-3.5" />
                      Preview
                    </button>
                  )}
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noopener noreferrer" className={SECONDARY}>
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
