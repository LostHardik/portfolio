import { PORTFOLIO } from '@/data/portfolio';
export function Footer() {
  const { links, email } = PORTFOLIO.profile;
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-6 border-t border-[var(--line)] py-9 text-sm text-[var(--soft)]">
      <div>
        <strong className="text-[var(--ink)]">Designed and built by Hardik Saraf.</strong>
        <p>React · TypeScript · Tailwind CSS</p>
      </div>
      <div className="flex flex-wrap gap-5 font-semibold">
        <a href={links.github}>GitHub</a>
        <a href={links.linkedin}>LinkedIn</a>
        <a href={'mailto:' + email}>Email</a>
        <a href="#home" className="text-[var(--rust)]">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
