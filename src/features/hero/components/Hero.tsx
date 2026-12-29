import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FileText, Mail, Play, Trophy } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/BrandIcons';
import { PORTFOLIO } from '@/data/portfolio';
import { Desk } from './Desk';

const tools = ['React', 'TypeScript', 'Python', 'FastAPI', 'PyTorch', 'Docker'];

export function Hero({ onAsk }: { onAsk: () => void }) {
  const { profile } = PORTFOLIO;
  const reduced = useReducedMotion();
  const [flight, setFlight] = useState(1);
  const [flying, setFlying] = useState(false);

  function launch() {
    if (reduced || flying) return;
    setFlight((n) => n + 1);
    setFlying(true);
  }

  return (
    <section
      id="home"
      className="wrap grid items-center gap-8 py-6 sm:py-12 md:grid-cols-[52fr_48fr] md:py-[clamp(56px,5.2vw,84px)]"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mb-4 inline-flex items-center gap-2.5 text-[0.92rem] font-medium">
          <span className="pulse-dot" aria-hidden="true" />
          <span>Open to full-stack and AI internships</span>
        </div>

        <h1 className="text-[clamp(2.9rem,6.4vw,5.55rem)] font-extrabold leading-[1.06] tracking-[-0.07em]">
          {profile.name}
          <span className="text-[var(--orange)]">.</span>
        </h1>

        <p className="mt-2 text-[clamp(1.35rem,2.05vw,1.85rem)] font-semibold leading-[1.38] tracking-[-0.036em] text-[var(--ink)]">
          Building full-stack{' '}
          <em className="role-em">
            &amp; AI-powered apps
            <svg viewBox="0 0 210 14" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 12Q86 -3 207 6Q96 3 34 13" />
            </svg>
          </em>
        </p>

        <p className="mt-6 max-w-[28em] text-[clamp(1.02rem,1.35vw,1.16rem)] leading-[1.64] text-[var(--soft)]">
          I’m a final-year Computer Science student graduating in June 2027. I used{' '}
          <strong>React, Python and FastAPI</strong> to build SatQuery AI, where you can ask about
          satellite images and see the answer on a map.
        </p>

        <small className="mt-2 block text-[var(--soft)]">{profile.shortLocation}</small>
        <div className="hero-actions mt-6 flex flex-wrap items-center gap-3">
          <a href="#playground" className="btn-ui solid">
            <Play className="h-4 w-4 fill-current" />
            Try my projects
          </a>
          <a href={profile.links.resume} target="_blank" rel="noopener noreferrer" className="btn-ui">
            <FileText aria-hidden="true" className="size-4" /> View resume
          </a>
          <a href="#contact" className="btn-ui">
            <Mail className="h-4 w-4" />
            Get in touch
          </a>
          <div className="flex items-center gap-1 text-[var(--soft)]">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid size-10 place-items-center rounded-full hover:text-[var(--rust)]"
            >
              <Github className="h-[22px] w-[22px]" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid size-10 place-items-center rounded-full hover:text-[var(--rust)]"
            >
              <Linkedin className="h-[22px] w-[22px]" />
            </a>
          </div>
        </div>
        <ul
          aria-label="Tools I use"
          className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-[var(--soft)]"
        >
          {tools.map((tool) => (
            <li key={tool} className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-4 bg-current"
                style={{ mask: 'url(/' + tool.toLowerCase() + '.svg) center/contain no-repeat' }}
              />
              {tool}
            </li>
          ))}
        </ul>
        <a
          href="#achievements"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--sand)] px-3 py-1.5 text-sm font-semibold text-[var(--rust)] hover:underline"
        >
          <Trophy aria-hidden="true" className="size-4 shrink-0" /> Smart India Hackathon 2025 National
          Finalist
        </a>
      </motion.div>

      <motion.div
        className="portrait relative isolate mx-auto w-[min(96%,420px)] md:w-full"
        onPointerEnter={(event) => {
          if (!reduced && event.pointerType === 'mouse') launch();
        }}
        initial={reduced ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
      >
        <img
          src="/hardik-hero.webp"
          fetchPriority="high"
          width={1402}
          height={1122}
          alt="Illustration of Hardik Saraf in an orange hoodie working at a laptop."
        />
        <Desk onAsk={onAsk} />
        <svg className="portrait-details" viewBox="0 0 1402 1122" aria-hidden="true">
          <g fill="none" stroke="var(--soft)" strokeWidth="4" strokeLinecap="round">
            <path className="steam" d="M119 878q-14-20 0-40t0-40" />
            <path className="steam" d="M146 872q14-20 0-40t0-40" />
          </g>
          <g className="blink" fill="#ed954d" stroke="#191729" strokeWidth="5">
            <path
              d="M596 344Q619 322 650 335Q627 363 596 344Z M674 328Q704 301 738 318Q710 344 674 328Z"
              stroke="none"
            />
            <path d="M598 344Q622 352 647 334 M678 327Q705 337 735 318" fill="none" />
          </g>
        </svg>
        {!reduced && (
          <button
            type="button"
            aria-label="Replay the paper plane animation"
            className="portrait-launch absolute inset-0 w-full rounded-3xl"
            onClick={launch}
          >
            <svg
              key={flight}
              viewBox="0 0 1402 1122"
              aria-hidden="true"
              className="block w-full overflow-visible"
            >
              <g className={flight === 1 ? 'first-flight' : undefined}>
                <path
                  className="screen-flash"
                  d="M321 847 367 826M393 870 417 797M439 818 462 829 438 844"
                  stroke="#ffad59"
                  strokeWidth="10"
                  strokeLinecap="round"
                  fill="none"
                />
                <g
                  className="fly-by"
                  onAnimationEnd={(event) => {
                    if (event.target === event.currentTarget) setFlying(false);
                  }}
                >
                  <defs>
                    <path
                      id="flight-path"
                      d="M436 241 C564 103 738 38 927 99 S1201 283 1263 181 C1326 77 1153 62 1198 161 Q1243 244 1362 98"
                      pathLength="1"
                    />
                  </defs>
                  <use
                    href="#flight-path"
                    fill="none"
                    stroke="var(--ink)"
                    strokeWidth="4"
                    strokeDasharray=".011 .012"
                    strokeLinecap="round"
                    mask="url(#trail-reveal)"
                  />
                  <mask
                    id="trail-reveal"
                    maskUnits="userSpaceOnUse"
                    x="340"
                    y="0"
                    width="1062"
                    height="350"
                  >
                    <use
                      href="#flight-path"
                      stroke="white"
                      strokeWidth="16"
                      fill="none"
                      strokeDasharray="1"
                      className="trail-stroke"
                    />
                  </mask>
                  <g opacity="0">
                    <animateMotion
                      dur="2.5s"
                      begin={flight === 1 ? '1.3s' : '0.25s'}
                      rotate="auto"
                      keyPoints="0;0.4;0.86;1"
                      keyTimes="0;0.38;0.87;1"
                      calcMode="linear"
                    >
                      <mpath href="#flight-path" />
                    </animateMotion>
                    <animate
                      attributeName="opacity"
                      values="0;1;1;0"
                      keyTimes="0;.06;.94;1"
                      dur="2.5s"
                      begin={flight === 1 ? '1.3s' : '0.25s'}
                    />
                    <path
                      d="M52 0 -47 -33 -23 0 -47 32Z"
                      fill="#fff0d9"
                      stroke="#151b31"
                      strokeWidth="5"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M52 0 -23 0 -47 32Z"
                      fill="#ff8a37"
                      stroke="#151b31"
                      strokeWidth="5"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>
              </g>
            </svg>
          </button>
        )}
      </motion.div>
    </section>
  );
}
