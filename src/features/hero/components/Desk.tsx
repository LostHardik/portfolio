import { useEffect, useRef, useState } from 'react';

function DeskDetails() {
  return (
    <svg className="portrait-details" viewBox="0 0 1402 1122" aria-hidden="true">
      <defs>
        <linearGradient id="evening" x2="0" y2="1">
          <stop stopColor="#30395f" />
          <stop offset=".55" stopColor="#835470" />
          <stop offset="1" stopColor="#fa9950" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="screen-light">
          <stop stopColor="#fffac4" stopOpacity=".68" />
          <stop offset="1" stopColor="#ffbe6a" stopOpacity="0" />
        </radialGradient>
        <filter id="sun-ink" colorInterpolationFilters="sRGB">
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  4 0 0 0 -3" />
        </filter>
        <mask id="sky-mask" maskUnits="userSpaceOnUse" x="270" y="43" width="820" height="448">
          <image href="/hardik-hero.webp" width="1402" height="1122" filter="url(#sun-ink)" />
          <path
            fill="black"
            d="M562 490 630 463Q591 408 589 332L578 307 561 221 683 167 819 247 830 290Q859 318 820 381L816 418 923 401 1024 490Z"
          />
          <path fill="black" d="M306 294 447 232 395 338 369 325 348 346 337 310Z" />
        </mask>
      </defs>
      <g className="night-sky">
        <rect x="270" y="43" width="820" height="448" fill="url(#evening)" mask="url(#sky-mask)" />
        <path fill="#fff2c8" d="M909 166a43 43 0 1 0 43 64 49 49 0 0 1-43-64Z" />
        <g fill="#fff4db">
          <path d="m483 161 4 14 12 4-12 4-4 14-4-14-12-4 12-4zM813 108l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" />
          <circle cx="581" cy="117" r="4" />
          <circle cx="757" cy="89" r="3" />
          <circle cx="858" cy="217" r="3" />
          <circle cx="505" cy="284" r="4" />
        </g>
      </g>
      <g className="desk-light" fill="url(#screen-light)">
        <ellipse cx="647" cy="424" rx="100" ry="106" />
        <ellipse cx="590" cy="643" rx="165" ry="149" />
        <ellipse cx="671" cy="898" rx="122" ry="64" />
      </g>
      {/* Each finger pivots at its knuckle. The dark space below it is the keyboard. */}
      <g className="typing" transform="translate(560 830)">
        <path fill="#191729" d="M51 121 79 94 132 77 115 105 97 110 103 113 83 138 57 132Z" />
        <g className="type-middle">
          <path fill="#ffaf65" d="M127 56 101 65Q86 83 69 97Q61 107 51 96L64 70 90 39 115 30Z" />
          <path
            fill="none"
            stroke="#191729"
            strokeWidth="3"
            d="M124 55 103 63Q89 75 69 97Q60 107 51 96L64 70 89 39 124 27"
          />
          <path fill="#ffca90" stroke="#763c28" strokeWidth="1.6" d="M53 95Q62 78 69 85Q65 97 57 99Z" />
        </g>
        <g className="type-index">
          <path fill="#ffaf65" d="M167 78 138 79 100 106Q91 114 82 103Q86 92 119 60L151 46Z" />
          <path
            stroke="#191729"
            strokeWidth="3"
            fill="none"
            d="M157 78Q140 75 129 85L100 106Q91 114 82 103Q86 92 119 60L145 48"
          />
          <path
            fill="#ffca90"
            stroke="#763c28"
            strokeWidth="1.6"
            d="M84 103Q94 88 102 95Q98 105 89 107Z"
          />
        </g>
      </g>
    </svg>
  );
}

export function Desk({ onAsk }: { onAsk: () => void }) {
  const [note, setNote] = useState<'coffee' | 'books' | null>(null);
  const controls = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!note) return;
    function dismiss(e: Event) {
      if (!controls.current?.contains(e.target as Node)) setNote(null);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        controls.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
        setNote(null);
      }
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [note]);

  return (
    <>
      <DeskDetails />
      <div ref={controls} role="group" aria-label="Explore Hardik’s desk">
        <a className="desk-target desk-laptop" href="#playground" onClick={() => setNote(null)}>
          <span>Try my projects</span>
        </a>
        <a className="desk-target desk-plane" href="#contact" onClick={() => setNote(null)}>
          <span>Contact me</span>
        </a>
        <button
          type="button"
          className="desk-target desk-code"
          onClick={() => {
            setNote(null);
            onAsk();
          }}
        >
          <span>Ask my AI</span>
        </button>
        <button
          type="button"
          className="desk-target desk-cup"
          aria-expanded={note === 'coffee'}
          onClick={() => setNote(note === 'coffee' ? null : 'coffee')}
        >
          <span>Coffee break</span>
        </button>
        {note === 'coffee' && (
          <p role="status" className="desk-note coffee-note">
            Hey, you found my coffee! ☕<br />
            Thanks for stopping by my desk. — Hardik
          </p>
        )}
        <button
          type="button"
          className="desk-target desk-books"
          aria-expanded={note === 'books'}
          onClick={() => setNote(note === 'books' ? null : 'books')}
        >
          <span>My background</span>
        </button>
        {note === 'books' && (
          <div className="desk-note book-note">
            <a href="#journey-education" onClick={() => setNote(null)}>
              Education ↗
            </a>
            <a href="#achievements" onClick={() => setNote(null)}>
              Achievements ↗
            </a>
          </div>
        )}
      </div>
    </>
  );
}
