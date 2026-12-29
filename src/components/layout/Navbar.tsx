import { useEffect, useRef, useState } from 'react';
import { Download, Moon, Sparkles, Sun } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'playground', label: 'Playground' },
  { id: 'journey', label: 'Experience' },
  { id: 'toolkit', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  agentOpen: boolean;
  onToggleAgent: () => void;
}

export function Navbar({ theme, onToggleTheme, agentOpen, onToggleAgent }: NavbarProps) {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      let current = 'home';
      let closestTop = -Infinity;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        const top = el?.getBoundingClientRect().top;
        if (top !== undefined && top <= 160 && top > closestTop) {
          closestTop = top;
          current = item.id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = NAV_ITEMS[NAV_ITEMS.length - 1].id;
      }
      setActive(current);
      setCompact(window.scrollY > 65);
      const nav = document.getElementById('main-nav');
      const link = nav?.querySelector<HTMLAnchorElement>('a[href="#' + current + '"]');
      nav?.style.setProperty('--left', (link?.offsetLeft ?? 0) + 'px');
      nav?.style.setProperty('--width', (link?.offsetWidth ?? 0) + 'px');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) document.querySelector<HTMLAnchorElement>('#main-nav a')?.focus();
  }, [menuOpen]);

  return (
    <header
      className={
        'site-head ' +
        (compact ? 'compact ' : '') +
        'sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur-md'
      }
    >
      <div className="reading-progress" aria-hidden="true" />
      <div className="wrap flex h-[76px] items-center justify-between gap-2 [@media(min-width:768px)_and_(max-height:800px)]:h-16">
        <a
          href="#home"
          aria-label="HS. Hardik Saraf home"
          className="logo-mark text-[1.95rem] font-extrabold tracking-[-0.09em]"
        >
          {PORTFOLIO.profile.shortName}
          <span className="text-[var(--orange)]">.</span>
        </a>

        <nav
          id="main-nav"
          aria-label="Main"
          className={`${
            menuOpen
              ? 'flex flex-col items-start gap-5 border-b border-[var(--line)] bg-[var(--paper)] px-[6%] py-6 shadow-xl'
              : 'hidden'
          } absolute inset-x-0 top-full max-h-[calc(100dvh-76px)] overflow-y-auto lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-4 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none xl:gap-7`}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
              className="nav-link text-[0.95rem] text-[var(--ink)] hover:text-[var(--rust)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onToggleAgent();
            }}
            aria-expanded={agentOpen}
            aria-controls="agentPanel"
            aria-label="Ask my AI"
            title="Ask my AI (Ctrl+K)"
            className={`inline-flex h-10 flex-none items-center gap-2 rounded-full border px-3 sm:px-3.5 text-[0.84rem] font-semibold tracking-[-0.015em] whitespace-nowrap shadow-sm transition hover:-translate-y-[1px] hover:border-[var(--orange)] ${
              agentOpen
                ? 'border-[var(--orange)] bg-[var(--card)] text-[var(--ink)] ring-2 ring-[var(--orange)]/20'
                : 'border-[var(--line)] bg-[var(--card)] text-[var(--ink)]'
            }`}
          >
            <span className="pulse-dot" aria-hidden="true" />
            <span className="hidden min-[400px]:inline">Ask my AI</span>
            <Sparkles className="h-3.5 w-3.5 text-[var(--orange)]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="grid h-9 w-9 place-items-center rounded-lg text-[var(--ink)] hover:bg-[var(--sand)] hover:text-[var(--rust)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-[19px] w-[19px]" />
            ) : (
              <Moon className="h-[19px] w-[19px]" />
            )}
          </button>

          <a
            className="btn-ui solid !h-[40px] !px-3.5 sm:!px-4 !text-[0.88rem] !rounded-[9px]"
            href={PORTFOLIO.profile.links.resume}
            aria-label="Download resume"
            download={PORTFOLIO.profile.links.resumeFilename}
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Resume</span>
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            ref={menuButton}
            aria-controls="main-nav"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="grid h-10 w-8 content-center gap-1.5 lg:hidden"
          >
            <span
              className={`block h-0.5 w-6 bg-current transition ${
                menuOpen ? 'translate-y-[4px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-current transition ${
                menuOpen ? '-translate-y-[4px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
