import { motion } from 'framer-motion';
import { Mail, Play } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/BrandIcons';
import { PORTFOLIO } from '@/data/portfolio';

export function Hero() {
  const { profile } = PORTFOLIO;

  return (
    <section
      id="home"
      className="wrap grid items-center gap-8 py-12 md:grid-cols-[53%_47%] md:py-[clamp(56px,5.2vw,84px)]"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mb-4 inline-flex items-center gap-2.5 text-[0.92rem] font-medium">
          <span className="pulse-dot" aria-hidden="true" />
          <span>{profile.availability}</span>
        </div>

        <h1 className="text-[clamp(2.9rem,6.4vw,5.55rem)] font-extrabold leading-[1.06] tracking-[-0.07em]">
          {profile.name}
          <span className="text-[var(--orange)]">.</span>
        </h1>

        <p className="mt-2 text-[clamp(1.35rem,2.5vw,2.2rem)] font-semibold leading-[1.38] tracking-[-0.036em] text-[var(--ink)]">
          Full-stack developer{' '}
          <em className="role-em">
            &amp; AI builder
            <svg viewBox="0 0 210 14" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 12Q86 -3 207 6Q96 3 34 13" />
            </svg>
          </em>
        </p>

        <p className="mt-6 max-w-[28em] text-[clamp(1.02rem,1.35vw,1.16rem)] leading-[1.64] text-[var(--soft)]">
          {profile.tagline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <a href="#playground" className="btn-ui solid">
            <Play className="h-4 w-4 fill-current" />
            Try my projects
          </a>
          <a href="#contact" className="btn-ui">
            <Mail className="h-4 w-4" />
            Get in touch
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 text-[var(--soft)]">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-[var(--rust)]"
          >
            <Github className="h-[22px] w-[22px]" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-[var(--rust)]"
          >
            <Linkedin className="h-[22px] w-[22px]" />
          </a>
          <span className="h-5 border-l border-[var(--line)]" aria-hidden="true" />
          <small className="text-[0.9rem] font-medium">Smart India Hackathon 2025 Finalist</small>
        </div>
      </motion.div>

      <motion.img
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        src="/ink.webp"
        alt="Illustration of a developer in an orange hoodie working at a laptop."
        width={1402}
        height={1122}
        className="mx-auto w-[min(96%,420px)] h-auto md:w-full"
      />
    </section>
  );
}
