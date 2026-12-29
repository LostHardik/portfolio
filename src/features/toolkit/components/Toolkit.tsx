import { useState } from 'react';
import { Code2, Layers, Sparkles, X } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';

const GROUP_ICONS = [Code2, Sparkles, Layers];

const allSkills: Record<string, Record<string, string>> = Object.assign(
  {},
  ...PORTFOLIO.toolkit.map((group) => group.skills),
);
const categories = {
  Languages: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'Java', 'C++'],
  Frontend: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'WebSockets', 'JWT'],
  'AI & ML': [
    'Machine learning',
    'Computer vision',
    'PyTorch',
    'MediaPipe',
    'Speech recognition',
    'Geospatial analysis',
    'Rasterio',
    'GDAL',
    'TensorFlow',
    'OpenCV',
  ],
  Databases: ['SQL Server', 'PostgreSQL', 'SQLite', 'Firebase', 'Prisma', 'MongoDB'],
  Tools: ['Docker', 'Git', 'GitHub', 'Postman', 'Vercel', 'Netlify'],
};
const groups = Object.entries(categories).map(([name, keys]) => ({
  name,
  skills: Object.fromEntries(keys.map((k) => [k, allSkills[k] ?? {}])),
}));
interface ToolkitProps {
  onOpenProject: (id: string) => void;
  onJumpToJourney: (id: string) => void;
}

export function Toolkit({ onOpenProject, onJumpToJourney }: ToolkitProps) {
  const [selected, setSelected] = useState<{
    skill: string;
    group: string;
    examples: Record<string, string>;
  } | null>(null);

  const resolveEntry = (id: string) => {
    const project = PORTFOLIO.projects.find((p) => p.id === id);
    if (project) {
      return {
        kind: 'Project',
        color: '#d85a1a',
        label: project.label,
        onClick: () => onOpenProject(project.id),
      };
    }
    const exp = PORTFOLIO.experience.find((e) => e.id === id);
    if (exp) {
      return {
        kind: 'Experience',
        color: '#7552bf',
        label: `${exp.org} · ${exp.label}`,
        onClick: () => onJumpToJourney(exp.id),
      };
    }
    const ach = PORTFOLIO.achievements.find((a) => a.id === id);
    return {
      kind: 'Achievement',
      color: '#087f6d',
      label: ach ? (ach.id === 'nptel' ? 'NPTEL SQL' : ach.label) : id,
      onClick: () => onJumpToJourney(id),
    };
  };

  return (
    <section id="toolkit" className="wrap border-t border-[var(--line)] py-16">
      <div className="eyebrow">My toolkit</div>
      <h2 className="mt-2 mb-3 text-[clamp(2rem,3.1vw,2.8rem)]">
        Skills<span className="text-[var(--orange)]">.</span>
      </h2>
      <p className="max-w-[62ch] leading-[1.65] text-[var(--soft)]">
        Select a skill to see examples. Numbers show how many projects, courses or roles are linked.
      </p>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,2.04fr)_minmax(290px,1fr)]">
        <div className="grid gap-4">
          {groups.map((group, gi) => {
            const Icon = GROUP_ICONS[gi] || Code2;
            return (
              <div key={group.name} className="border-b border-[var(--line)] pb-5">
                <div className="flex items-start gap-3.5">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-[10px] bg-[#fff0e3] text-[var(--rust)] dark:bg-[#3c2b27] dark:text-[#ff9a55]">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <h3 className="text-[1.22rem] tracking-[-0.026em]">{group.name}</h3>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  {Object.entries(group.skills).map(([skill, examples]) => {
                    const count = Object.keys(examples).length;
                    const active = selected?.skill === skill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setSelected({ skill, group: group.name, examples });
                          if (window.innerWidth < 1024)
                            document.querySelector('#toolkit aside')?.scrollIntoView({ block: 'start' });
                        }}
                        className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-3.5 pr-2.5 text-[0.9rem] font-medium transition ${
                          active
                            ? 'border-[var(--orange)] bg-[#fff0e3] text-[var(--ink)] dark:bg-[#3c2b27]'
                            : 'border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--orange)]'
                        }`}
                      >
                        {['React', 'TypeScript', 'Python', 'FastAPI', 'PyTorch', 'Docker'].includes(
                          skill,
                        ) && (
                          <span
                            aria-hidden="true"
                            className="size-4 bg-current"
                            style={{
                              mask: 'url(/' + skill.toLowerCase() + '.svg) center/contain no-repeat',
                            }}
                          />
                        )}
                        {skill}
                        {count > 0 && (
                          <span
                            className={`grid h-[22px] min-w-[22px] place-items-center rounded-full text-[0.76rem] font-bold ${
                              active
                                ? 'bg-[var(--ink)] text-[var(--card)]'
                                : 'bg-[var(--sand)] text-[var(--rust)]'
                            }`}
                          >
                            {count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <aside
          aria-label="Where I used this skill"
          className="rounded-[18px] border border-[var(--line)] bg-[var(--card)] p-5 sm:p-6 lg:sticky lg:top-[96px]"
        >
          {!selected ? (
            <div className="grid gap-3 py-8">
              <div className="eyebrow">Explore a skill</div>
              <p className="text-[0.95rem] text-[var(--soft)]">
                Tap any technology to see concrete examples from my projects, internship, and
                competitions.
              </p>
              <ul className="mt-2 grid gap-2 text-[0.88rem] text-[var(--soft)]">
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#d85a1a]" /> Projects
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#7552bf]" /> Experience
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#087f6d]" /> Achievements
                </li>
              </ul>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="eyebrow">Where I used it</div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Clear skill selection"
                  className="grid h-7 w-7 place-items-center rounded-full bg-[var(--sand)] text-[var(--soft)] hover:text-[var(--ink)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h3 className="mt-2 mb-4 text-[1.4rem]">{selected.skill}</h3>
              {!Object.keys(selected.examples).length && (
                <a
                  href={PORTFOLIO.profile.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Listed in Technical Skills on my résumé ↗
                </a>
              )}
              <ul className="divide-y divide-[var(--line)]">
                {Object.entries(selected.examples).map(([id, note]) => {
                  const entry = resolveEntry(id);
                  return (
                    <li key={id} className="py-3.5 first:pt-1 last:pb-0">
                      <button
                        type="button"
                        onClick={entry.onClick}
                        className="group block w-full text-left"
                      >
                        <small className="inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-wide text-[var(--soft)]">
                          <span className="h-2 w-2 rounded-full" style={{ background: entry.color }} />
                          {entry.kind}
                        </small>
                        <strong className="mt-1 block text-[1rem] underline decoration-[var(--line)] underline-offset-4 group-hover:decoration-[var(--orange)]">
                          {entry.label}
                        </strong>
                        <span className="mt-1 block text-[0.88rem] leading-[1.45] text-[var(--soft)]">
                          {note}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
