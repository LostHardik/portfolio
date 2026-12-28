import { useCallback, useEffect, useState } from 'react';
import { PORTFOLIO, type ProjectItem } from '@/data/portfolio';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/features/hero/components/Hero';
import { Playground } from '@/features/playground/components/Playground';
import { Toolkit } from '@/features/toolkit/components/Toolkit';
import { Projects } from '@/features/projects/components/Projects';
import { Journey } from '@/features/journey/components/Journey';
import { Contact } from '@/features/contact/components/Contact';
import { Footer } from '@/components/layout/Footer';
import { ProjectModal } from '@/features/projects/components/ProjectModal';
import { AgentPanel } from '@/features/agent/components/AgentPanel';

type DemoId = 'satquery' | 'property' | 'tarang' | 'evently' | 'aura';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return (localStorage.getItem('hardik-ink') as 'light' | 'dark') || 'light';
    } catch {
      return 'light';
    }
  });
  const [activeDemo, setActiveDemo] = useState<DemoId>('satquery');
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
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
        setAgentOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openProjectById = useCallback((id: string) => {
    const p = PORTFOLIO.projects.find((item) => item.id === id);
    if (p) setModalProject(p);
  }, []);

  const tryDemo = useCallback((id: string) => {
    if (['satquery', 'property', 'tarang', 'evently', 'aura'].includes(id)) {
      setActiveDemo(id as DemoId);
      requestAnimationFrame(() => {
        document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        agentOpen={agentOpen}
        onToggleAgent={() => setAgentOpen((o) => !o)}
      />

      <main>
        <Hero />
        <Playground
          activeDemo={activeDemo}
          onSelectDemo={setActiveDemo}
          onOpenCaseStudy={openProjectById}
        />
        <Toolkit
          onOpenProject={openProjectById}
          onJumpToJourney={(id) => setJourneyFocusId(id)}
        />
        <Projects
          onOpenCaseStudy={setModalProject}
          onTryDemo={tryDemo}
        />
        <Journey
          focusItemId={journeyFocusId}
          onFocusHandled={() => setJourneyFocusId(null)}
        />
        <Contact onOpenProject={openProjectById} />
      </main>

      <Footer />

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
        onTryDemo={tryDemo}
      />

      <AgentPanel
        open={agentOpen}
        onClose={() => setAgentOpen(false)}
        onOpenProject={openProjectById}
        onTryDemo={tryDemo}
      />
    </div>
  );
}
