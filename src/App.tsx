import { useCallback, useEffect, useState } from 'react';
import { PORTFOLIO, type ProjectItem } from '@/data/portfolio';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/features/hero/components/Hero';
import { Playground } from '@/features/playground/components/Playground';
import { Toolkit } from '@/features/toolkit/components/Toolkit';
import { Projects } from '@/features/projects/components/Projects';
import { Journey, Experience } from '@/features/journey/components/Journey';
import { Contact } from '@/features/contact/components/Contact';
import { Footer } from '@/components/layout/Footer';
import { ProjectModal } from '@/features/projects/components/ProjectModal';
import { AgentPanel } from '@/features/agent/components/AgentPanel';

type DemoId = 'satquery' | 'property' | 'tarang' | 'evently' | 'aura';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return (localStorage.getItem('hardik-ink') as 'light' | 'dark') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [activeDemo, setActiveDemo] = useState<DemoId>('satquery');
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [session, setSession] = useState(0);
  const [agentProject, setAgentProject] = useState('');
  const [agentOpen, setAgentOpen] = useState(false);
  const [journeyFocusId, setJourneyFocusId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('hardik-ink', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setAgentProject('');
        setAgentOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    function navigate() {
      const [section, id] = window.location.hash.slice(1).split('/');
      if (section === 'playground' && PORTFOLIO.projects.some((p) => p.id === id))
        setActiveDemo(id as DemoId);
      if (section) document.getElementById(section)?.scrollIntoView({ behavior: 'instant' });
    }
    navigate();
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  const openProjectById = useCallback((id: string) => {
    const p = PORTFOLIO.projects.find((item) => item.id === id);
    if (p) setModalProject(p);
  }, []);

  const tryDemo = useCallback((id: string) => {
    if (['satquery', 'property', 'tarang', 'evently', 'aura'].includes(id)) {
      history.replaceState(null, '', '#playground/' + id);
      setSession((s) => s + 1);
      setActiveDemo(id as DemoId);
      requestAnimationFrame(() => {
        document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }, []);

  if (location.pathname !== '/' && location.pathname !== '/index.html')
    return (
      <main className="wrap py-32">
        <div className="eyebrow">404 · Page not found</div>
        <h1 className="my-6 text-4xl">This page doesn’t exist.</h1>
        <a href="/" className="btn-ui solid">
          Back to Hardik’s portfolio
        </a>
      </main>
    );
  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        agentOpen={agentOpen}
        onToggleAgent={() => {
          setAgentProject('');
          setAgentOpen((o) => !o);
        }}
      />

      <main>
        <Hero onAsk={() => { setAgentProject(''); setAgentOpen(true); }} />
        <Projects onOpenCaseStudy={setModalProject} onTryDemo={tryDemo} />
        <Playground
          activeDemo={activeDemo}
          session={session}
          onAsk={(name) => {
            setAgentProject(name);
            setAgentOpen(true);
          }}
          onSelectDemo={(id) => {
            setActiveDemo(id);
            history.replaceState(null, '', '#playground/' + id);
          }}
          onOpenCaseStudy={openProjectById}
        />
        <Experience />
        <Toolkit onOpenProject={openProjectById} onJumpToJourney={(id) => setJourneyFocusId(id)} />
        <Journey focusItemId={journeyFocusId} onFocusHandled={() => setJourneyFocusId(null)} />
        <section
          id="beyond-code"
          className="wrap border-t border-[var(--line)] py-16"
          aria-labelledby="beyond"
        >
          <h2 id="beyond" className="text-[clamp(2rem,3.1vw,2.8rem)]">
            Beyond the code<span className="text-[var(--orange)]">.</span>
          </h2>
          <p className="mt-4 max-w-[64ch] leading-relaxed text-[var(--soft)]">
            A river spilling into nearby fields. A pothole in a road. A conversation that switches to Hindi.
            These are some of the things I’ve worked on during my degree. The question I keep coming back to is
            how someone would actually use what I build. With Aura, that meant figuring out what should happen
            when you interrupt the assistant halfway through a sentence.
          </p>
          <a
            href="#playground/aura"
            onClick={() => tryDemo('aura')}
            className="mt-4 inline-block font-semibold text-[var(--rust)] hover:underline"
          >
            Try the scripted Aura preview →
          </a>
        </section>
        <Contact onOpenProject={openProjectById} />
      </main>

      <Footer />

      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} onTryDemo={tryDemo} />

      <AgentPanel
        projectName={agentProject}
        open={agentOpen}
        onClose={() => setAgentOpen(false)}
        onOpenProject={openProjectById}
        onTryDemo={tryDemo}
      />
    </div>
  );
}
