import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Architecture } from '../../projects/Architecture';
import { CheckCircle2, Maximize2, Minimize2, RotateCcw, Sparkles } from 'lucide-react';
import { CASE_STUDIES } from '../../projects/caseStudies';
import { PORTFOLIO } from '@/data/portfolio';
import snippets from '../snippets.json';

export type DemoId = keyof typeof snippets;
const challenges = {
  satquery: 'Compare the images, then ask how much land flooded.',
  property: 'Find the three units with unpaid rent.',
  tarang: 'Verify a pending coastal report.',
  evently: 'Reserve two seats for the concert.',
  aura: 'Choose a mood and reply to Aura.',
};
const notes = {
  satquery: 'Each land feature maps to a spectral index and the two bands it needs.',
  property: 'Receipts are grouped by charge before calculating the outstanding balance.',
  tarang: 'A Firestore listener refreshes the dashboard when reports change.',
  evently: 'This test checks cancellation permissions, repeat requests and seat availability.',
  aura: 'Recorded audio chunks are combined into one buffer in playback order.',
};
const modes = ['Try it', 'How it works', 'View code'] as const;
export interface Actions {
  onOpenCaseStudy: (id: string) => void;
  onAsk: (name: string) => void;
}
interface Props extends Actions {
  id: DemoId;
  complete: boolean;
  reset: () => void;
  children: ReactNode;
}
export function Workspace({ id, complete, reset, onOpenCaseStudy, onAsk, children }: Props) {
  const [copy, setCopy] = useState('Copy code');
  const [mode, setMode] = useState<(typeof modes)[number]>('Try it');
  const [full, setFull] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const project = PORTFOLIO.projects.find((p) => p.id === id)!;
  const source = snippets[id];
  const study = CASE_STUDIES[id];
  useEffect(() => {
    const sync = () => setFull(document.fullscreenElement === frame.current);
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);
  useEffect(() => {
    if (!full || document.fullscreenElement) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFull(false);
    };
    window.addEventListener('keydown', escape);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener('keydown', escape);
    };
  }, [full]);
  async function exit() {
    if (document.fullscreenElement === frame.current && document.fullscreenElement)
      await document.exitFullscreen();
    setFull(false);
  }
  async function expand() {
    if (full) return exit();
    try {
      await frame.current!.requestFullscreen();
    } catch {
      setFull(true);
    }
  }
  return (
    <div ref={frame} className={'lab-frame ' + (full ? 'lab-full' : '')}>
      <div className="lab-bar">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Demo view">
          {modes.map((label) => (
            <button
              key={label}
              className="lab-chip"
              aria-pressed={mode === label}
              onClick={() => setMode(label)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-[var(--soft)]">{project.label} · Sample data</span>
          <button
            className="lab-chip"
            title="Reset demo"
            aria-label="Reset demo"
            onClick={() => {
              reset();
              setMode('Try it');
            }}
          >
            <RotateCcw size={17} />
          </button>
          <button
            className="lab-chip"
            aria-label={full ? 'Exit fullscreen' : 'Fullscreen'}
            title={full ? 'Exit fullscreen' : 'Fullscreen'}
            onClick={expand}
          >
            {full ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
          </button>
        </div>
      </div>
      <div hidden={mode !== 'Try it'}>
        <div
          role="status"
          className="flex items-center gap-2 bg-[var(--sand)] px-5 py-3 text-sm font-semibold"
        >
          {complete ? (
            <>
              <CheckCircle2 className="lab-success shrink-0 text-[var(--rust)]" size={19} /> Challenge
              complete
            </>
          ) : (
            <span className="text-[var(--rust)]">Challenge</span>
          )}
          <span>{challenges[id]}</span>
        </div>
        {children}
      </div>
      {mode === 'How it works' && (
        <div className="p-6 sm:p-9">
          <h3 className="text-2xl">{project.label} architecture</h3>
          <p className="mt-2 max-w-[70ch] text-[var(--soft)]">{study.solution}</p>
          <Architecture id={id} />
          <p className="text-sm text-[var(--soft)]">{study.deployment}</p>
        </div>
      )}
      {mode === 'View code' && (
        <div className="min-w-0 p-5 sm:p-8">
          <h3 className="break-all font-mono text-sm">
            {source.path} · L{source.start}–{source.end}
          </h3>
          <p className="my-3 text-[var(--soft)]">Local snapshot · {notes[id]}</p>
          <button
            aria-live="polite"
            className="lab-chip mb-2"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(source.code);
                setCopy('Copied');
              } catch {
                setCopy('Select the code to copy manually');
              }
              setTimeout(() => setCopy('Copy code'), 2500);
            }}
          >
            {copy}
          </button>
          <pre
            tabIndex={0}
            className="max-h-[50vh] overflow-auto rounded-xl bg-[#101526] p-5 text-sm leading-6 text-[#ffe5c4]"
          >
            <code>{source.code}</code>
          </pre>
        </div>
      )}
      <div className="lab-bar border-t border-[var(--line)]">
        <div className="flex flex-wrap gap-2">
          <button
            className="lab-chip"
            onClick={async () => {
              await exit();
              onOpenCaseStudy(id);
            }}
          >
            Case study
          </button>
          {project.repo && (
            <a className="lab-chip" href={project.repo} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          )}
          {project.link && project.link !== project.repo && (
            <a className="lab-chip" href={project.link} target="_blank" rel="noopener noreferrer">
              Live demo ↗
            </a>
          )}
        </div>
        <button
          className="lab-chip text-[var(--rust)]"
          onClick={async () => {
            await exit();
            onAsk(project.label);
          }}
        >
          <Sparkles size={16} /> Ask about this project
        </button>
      </div>
    </div>
  );
}
