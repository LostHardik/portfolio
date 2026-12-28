import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Code2, Layers, Lightbulb, Server, Target, TrendingUp, X, type LucideIcon } from 'lucide-react';
import { CARDS } from '../cards';
import { CASE_STUDIES } from '../caseStudies';
import { type ProjectItem } from '@/data/portfolio';

function Section({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <section className="border-b border-[var(--line)] px-6 py-5 leading-[1.68] text-[var(--soft)]">
      <h4 className="mb-3 flex items-center gap-3 font-mono text-[0.8rem] font-semibold uppercase tracking-[0.1em]">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--sand)] text-[var(--orange)]">
          <Icon aria-hidden="true" className="h-4 w-4" />
        </span>
        {title}
      </h4>
      {children}
    </section>
  );
}

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onTryDemo: (id: string) => void;
}

export function ProjectModal({ project, onClose, onTryDemo }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const study = project ? CASE_STUDIES[project.id] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 grid place-items-center bg-[#0e1525]/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-[720px] overflow-y-auto rounded-[20px] border border-[var(--line)] bg-[var(--card)] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-3 right-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-[var(--card)] text-[var(--ink)] shadow hover:text-[var(--rust)]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="border-b border-[var(--line)] px-6 pt-16 pb-6">
              <small className="eyebrow">{project.date}</small>
              <h3 id="project-modal-title" className="mt-2 text-[2rem] leading-tight">
                {project.label}
              </h3>
              <p className="mt-2 text-[var(--soft)]">{CARDS[project.id].headline}</p>
            </div>

            <Section icon={Target} title="Problem">
              <p>{study!.problem}</p>
            </Section>
            <Section icon={Lightbulb} title="Solution">
              <p>{study!.solution}</p>
            </Section>
            <Section icon={Layers} title="Architecture">
              <ol className="flex flex-wrap items-center gap-2">
                {study!.architecture.map((step, n) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="rounded-lg border border-[var(--line)] px-3 py-2 font-mono text-[0.8rem] font-semibold text-[var(--ink)]">
                      {step}
                    </span>
                    {n < study!.architecture.length - 1 && <ChevronRight aria-hidden="true" className="h-4 w-4" />}
                  </li>
                ))}
              </ol>
            </Section>
            <Section icon={Code2} title="Tech stack">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span key={t} className="rounded-md bg-[var(--sand)] px-2.5 py-1 font-mono text-[0.8rem]">
                    {t}
                  </span>
                ))}
              </div>
            </Section>
            <Section icon={TrendingUp} title="Impact">
              <ul className="space-y-2">
                {study!.impact.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span aria-hidden="true" className="text-[var(--orange)]">→</span>
                    {x}
                  </li>
                ))}
              </ul>
            </Section>
            <Section icon={Server} title="Deployment">
              <p>{study!.deployment}</p>
            </Section>

            <div className="p-6">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onTryDemo(project.id);
                  }}
                  className="btn-ui solid"
                >
                  {project.id === 'aura' ? 'Try Aura demo' : 'Try sample'}
                </button>

                {project.link && project.link !== project.repo && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ui"
                  >
                    Live demo
                  </a>
                )}

                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ui"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
