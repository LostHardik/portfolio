import { useState } from 'react';
import { PORTFOLIO } from '@/data/portfolio';
import { CARDS } from '@/features/projects/cards';
import { Architecture } from '@/features/projects/Architecture';

import type { views } from './views';
type View = (typeof views)[number];
const skills = [
  'JavaScript',
  'TypeScript',
  'Python',
  'SQL',
  'Java',
  'C++',
  'React',
  'Node.js',
  'Express',
  'FastAPI',
  'REST APIs',
  'WebSockets',
  'JWT',
  'Prisma',
  'HTML',
  'CSS',
  'Tailwind CSS',
  'LLM',
  'Whisper',
  'Hugging Face',
  'PyTorch',
  'TensorFlow',
  'OpenCV',
  'PostgreSQL',
  'SQL Server',
  'SQLite',
  'MongoDB',
  'Firebase',
  'Git',
  'GitHub',
  'Docker',
  'Postman',
  'Vercel',
  'Netlify',
];
const extra = [
  'AWS',
  'Azure',
  'GCP',
  'Kubernetes',
  'Go',
  'Rust',
  'Angular',
  'Vue',
  'Next.js',
  'C#',
  'Spring Boot',
  'Django',
  'Flask',
  'GraphQL',
  'Kafka',
  'Redis',
  'Linux',
  'Terraform',
  'Jenkins',
  'MySQL',
  'Ruby',
  'PHP',
  'Scala',
  'Swift',
  'Kotlin',
  'Spark',
  'Pandas',
  'Figma',
  'Jira',
  'CI/CD',
];
const tokenize = (s: string) =>
  s
    .toLowerCase()
    .replaceAll('node.js', 'nodejs')
    .replaceAll('express.js', 'express')
    .replaceAll('react.js', 'react')
    .replaceAll('next.js', 'nextjs')
    .replaceAll('postgresql', 'postgres')
    .replaceAll('tailwind css', 'tailwind')
    .replaceAll('rest apis', 'rest api')
    .replaceAll(/[^a-z0-9+#]+/g, ' ')
    .trim();
const mentions = (s: string, word: string) =>
  (' ' + tokenize(s) + ' ').includes(' ' + tokenize(word) + ' ');
export function RecruiterTools({
  view,
  projectName,
  open,
}: {
  view: View;
  projectName: string;
  open: (id: string) => void;
}) {
  const [job, setJob] = useState('');
  const [id, setId] = useState(
    PORTFOLIO.projects.find((p) => p.label === projectName)?.id ?? 'satquery',
  );
  const matches = skills.filter((s) => mentions(job, s));
  const gaps = extra.filter((s) => mentions(job, s));
  const { profile, projects } = PORTFOLIO;
  return (
    <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 text-sm leading-relaxed">
      {view === 'Recruiter' && (
        <>
          <h3 className="text-lg">Hardik Saraf · Graduating June 2027</h3>
          <p>
            Final-year B.Tech in Computer Science and Engineering at MGM’s JNEC. Cyber Security minor.
            CGPA 8.53/10.
          </p>
          <p>
            <strong>AI/ML internship · Infosys Springboard</strong>
            <br />
            Prepared image datasets and inspection workflows for detecting cracks and potholes with
            InfraScan.
          </p>
          <p>
            Smart India Hackathon 2025 national finalist with Tarang. Open to full-stack and AI
            internships.
          </p>
          {projects.map((p) => (
            <button className="block text-left hover:underline" key={p.id} onClick={() => open(p.id)}>
              <strong className="text-[var(--rust)]">{p.label} ↗ </strong>
              {p.summary}
            </button>
          ))}
          <a className="lab-chip" href={'mailto:' + profile.email}>
            Email Hardik
          </a>
        </>
      )}
      {view === 'Technical' && (
        <>
          <label>
            Explore a system
            <select
              className="ml-2 rounded-lg bg-[var(--sand)] p-2"
              value={id}
              onChange={(e) => setId(e.target.value)}
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
          <p>{CARDS[id].takeaway}</p>
          <Architecture key={id} id={id} />
          <button className="lab-chip" onClick={() => open(id)}>
            Read case study ↗
          </button>
        </>
      )}
      {view === 'Job match' && (
        <>
          <label>
            Paste a job description
            <textarea
              className="mt-2 w-full rounded-lg border border-[var(--line)] bg-[var(--paper)] p-3"
              rows={4}
              maxLength={12000}
              value={job}
              onChange={(e) => setJob(e.target.value)}
            />
          </label>
          <p className="text-xs text-[var(--soft)]">
            Local keyword comparison only. Text stays in this browser. Unrecognized requirements are
            omitted.
          </p>
          {job.trim() && (
            <div aria-live="polite" className="space-y-3">
              <p>
                <strong>Listed on the résumé</strong>
                <br />
                {matches.join(' · ') || 'No recognized matches'}
              </p>
              <p>
                <strong>Not listed on the résumé</strong>
                <br />
                {gaps.join(' · ') || 'None detected'}
              </p>
              {projects.map((p) => {
                const related = matches.filter((s) => p.tags.some((t) => mentions(t, s)));
                return (
                  related.length > 0 && (
                    <button
                      key={p.id}
                      className="block text-left font-semibold text-[var(--rust)]"
                      onClick={() => open(p.id)}
                    >
                      {p.label} ↗ · {related.join(', ')}
                    </button>
                  )
                );
              })}
              <button className="lab-chip" onClick={() => setJob('')}>
                Clear text
              </button>
            </div>
          )}
        </>
      )}
      <a
        className="lab-chip underline"
        target="_blank"
        rel="noopener noreferrer"
        href={profile.links.resume}
      >
        View résumé ↗
      </a>
    </div>
  );
}
