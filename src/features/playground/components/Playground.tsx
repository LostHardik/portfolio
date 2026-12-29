import { useEffect, useState } from 'react';
import { Workspace, type Actions, type DemoId } from './Workspace';
import { RentEditor } from './RentEditor';
import { PORTFOLIO } from '@/data/portfolio';
import { REPORTS, TAKEN_SEATS, money } from '../data';

type LayerFilter = 'all' | 'new' | 'checked';

interface PlaygroundProps extends Actions {
  activeDemo: DemoId;
  onSelectDemo: (id: DemoId) => void;
  session: number;
}

function Demo({
  activeDemo,
  onAsk,
  onOpenCaseStudy,
  finish,
}: Actions & { activeDemo: DemoId; finish: (id: DemoId) => void }) {
  const [generation, setGeneration] = useState(0);
  const [compared, setCompared] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [question, setQuestion] = useState('How much land flooded?');
  const [response, setResponse] = useState('');
  const [incoming, setIncoming] = useState(false);
  const reports = incoming
    ? [
        ...REPORTS,
        {
          place: 'Bay lookout',
          type: 'High tide',
          note: 'A simulated tide alert just arrived at the lookout.',
          x: 36,
          y: 35,
        },
      ]
    : REPORTS;
  const [split, setSplit] = useState(47);
  const [chosenSeats, setChosenSeats] = useState<Set<string>>(new Set());
  const [booked, setBooked] = useState(false);
  const [checkedReports, setCheckedReports] = useState<Set<number>>(new Set([1, 4]));
  const [layer, setLayer] = useState<LayerFilter>('all');
  const [selectedPin, setSelectedPin] = useState(0);
  const activeProject = PORTFOLIO.projects.find((p) => p.id === activeDemo)!;

  function reset() {
    setGeneration((n) => n + 1);
    setAnswered(false);
    setQuestion('How much land flooded?');
    setResponse('');
    setIncoming(false);
    setSplit(47);
    setCompared(false);
    setChosenSeats(new Set());
    setBooked(false);
    setCheckedReports(new Set([1, 4]));
    setLayer('all');
    setSelectedPin(0);
  }
  const complete =
    activeDemo === 'evently'
      ? booked && chosenSeats.size === 2
      : activeDemo === 'tarang'
        ? [...checkedReports].some((i) => i !== 1 && i !== 4)
        : activeDemo === 'satquery'
          ? answered && compared
          : answered;

  useEffect(() => {
    if (complete) finish(activeDemo);
  }, [complete, finish, activeDemo]);
  // Tarang map filtering
  const matchesLayer = (i: number) => layer === 'all' || (layer === 'checked') === checkedReports.has(i);
  const currentPin = matchesLayer(selectedPin)
    ? selectedPin
    : reports.findIndex((_, i) => matchesLayer(i));

  const toggleSeat = (id: string) => {
    if (booked || TAKEN_SEATS.has(id)) return;
    setChosenSeats((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleVerify = (idx: number) => {
    setCheckedReports((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const renderExplain = (extra?: React.ReactNode) => (
    <div className="self-center p-6 sm:p-9 lg:p-12">
      <small className="eyebrow">{activeProject.demoSubtitle}</small>
      <h3 className="mt-3 mb-4 text-[clamp(1.65rem,2.5vw,2.2rem)] leading-[1.15]">
        {activeProject.demoTitle}
      </h3>
      <p className="leading-[1.68] text-[var(--soft)]">{activeProject.demoCopy}</p>
      <div className="mt-5 text-[0.9rem] font-medium text-[var(--soft)]">{activeProject.demoStack}</div>
      {extra}
    </div>
  );

  return (
    <Workspace
      id={activeDemo}
      reset={reset}
      complete={complete}
      onAsk={onAsk}
      onOpenCaseStudy={onOpenCaseStudy}
    >
      {activeDemo === 'satquery' && (
        <div className="grid min-h-[380px] lg:grid-cols-[56%_44%]">
          <div className="relative focus-within:outline-4 focus-within:outline-offset-[-4px] focus-within:outline-[var(--rust)] min-h-[260px] overflow-hidden isolate lg:min-h-full">
            <img
              src="/monsoon.webp"
              alt="Simulated satellite image of a flooded river valley"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <img
              src="/valley.webp"
              alt="The valley before flooding"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
              className="absolute inset-0 h-full w-full object-cover"
            />
            {split >= 20 && (
              <span className="absolute top-4 left-4 rounded-md bg-[#131b2ac9] px-3 py-1 text-[0.8rem] font-semibold text-white backdrop-blur">
                Before
              </span>
            )}
            {split <= 80 && (
              <span className="absolute top-4 right-4 rounded-md bg-[#131b2ac9] px-3 py-1 text-[0.8rem] font-semibold text-white backdrop-blur">
                After
              </span>
            )}
            <div
              style={{ left: `${split}%` }}
              className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white"
            >
              <div className="absolute top-1/2 left-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[0.75rem] font-bold text-[#151b2f] shadow-lg">
                ⇄
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={split}
              aria-label="Reveal the image before flooding"
              onChange={(e) => {
                setCompared(true);
                setSplit(Number(e.target.value));
              }}
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
          {renderExplain(
            <form
              className="mt-5"
              onSubmit={(e) => {
                e.preventDefault();
                const area = /flood|water|area|hectare|land/i.test(question);
                setAnswered(area);
                const before = 850,
                  after = 2130,
                  cellArea = 100;
                setResponse(
                  area
                    ? 'Sample calculation: ' +
                        (after - before).toLocaleString('en-IN') +
                        ' extra water pixels × 100 m² = ' +
                        ((after - before) * cellArea) / 10000 +
                        ' ha of net increase. These are illustrative counts, not measurements from this image.'
                    : 'Try asking how much land flooded.',
                );
              }}
            >
              <label htmlFor="sat-question" className="text-sm font-semibold">
                Ask about flood area · scripted demo
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                <input
                  id="sat-question"
                  required
                  maxLength={160}
                  className="min-w-0 flex-1 rounded-lg border border-[var(--line)] bg-[var(--paper)] p-2"
                  value={question}
                  onChange={(e) => {
                    setQuestion(e.target.value);
                    setResponse('');
                    setAnswered(false);
                  }}
                />
                <button className="btn-ui solid">Ask</button>
              </div>
              <p role="status" className="mt-3 text-sm">
                {response}
              </p>
            </form>,
          )}
        </div>
      )}

      {activeDemo === 'property' && (
        <div className="grid lg:grid-cols-[56%_44%]">
          <RentEditor key={generation} onResult={setAnswered} />
          {renderExplain()}
        </div>
      )}

      {activeDemo === 'evently' && (
        <div className="grid min-h-[380px] lg:grid-cols-[56%_44%]">
          <div className="bg-[var(--sand)] p-5 sm:p-8">
            <div className="mx-auto mb-6 w-4/5 rounded-[50%] border-t-4 border-[var(--orange)] pt-2 text-center text-[0.82rem] tracking-[0.15em] uppercase text-[var(--soft)]">
              Stage
            </div>
            <div
              role="group"
              aria-label="Seats"
              className="mx-auto grid max-w-[390px] grid-cols-6 gap-2.5"
            >
              {['A', 'B', 'C'].flatMap((row) =>
                [1, 2, 3, 4, 5, 6].map((n) => {
                  const id = `${row}${n}`;
                  const taken = TAKEN_SEATS.has(id);
                  const selected = chosenSeats.has(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      disabled={booked || taken}
                      aria-pressed={selected}
                      aria-label={taken ? `${id} taken` : `Seat ${id}`}
                      onClick={() => toggleSeat(id)}
                      className={`min-h-[42px] rounded-t-lg rounded-b border border-b-4 text-[0.86rem] font-semibold transition ${
                        taken
                          ? 'border-[#999fa9] bg-[#aaaeb5] text-[#333844]'
                          : selected
                            ? 'border-[#bd4b11] bg-[var(--orange)] text-[#161b2a]'
                            : 'border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--orange)]'
                      }`}
                    >
                      {id}
                    </button>
                  );
                }),
              )}
            </div>
            <div className="my-5 flex justify-center gap-4 text-[0.8rem] text-[var(--soft)]">
              <span className="inline-flex items-center gap-1.5">
                <i className="h-2.5 w-3 rounded-sm border border-[var(--line)] bg-[var(--card)]" />
                Available
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="h-2.5 w-3 rounded-sm border border-[#bd4b11] bg-[var(--orange)]" />
                Selected
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="h-2.5 w-3 rounded-sm border border-[#999fa9] bg-[#aaaeb5]" />
                Taken
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--soft)]/60 pt-4 text-[0.94rem] font-semibold">
              <div aria-live="polite">
                {chosenSeats.size
                  ? `${booked ? 'Reserved' : 'Seats'} ${[...chosenSeats].sort().join(', ')}  /  ${money(
                      chosenSeats.size * 350,
                    )}`
                  : `${money(350)} per seat`}
              </div>
              <button
                type="button"
                disabled={!chosenSeats.size}
                onClick={() => {
                  if (booked) setChosenSeats(new Set());
                  setBooked((b) => !b);
                }}
                className="btn-ui solid !h-10 !text-[0.88rem]"
              >
                {booked ? 'Cancel booking' : 'Reserve'}
              </button>
              {booked && (
                <a
                  className="lab-chip"
                  download="evently-sample-ticket.txt"
                  href={
                    'data:text/plain;charset=utf-8,' +
                    encodeURIComponent(
                      [
                        'EVENTLY | Sample concert ticket',
                        'Demo only - not valid for entry',
                        'Seats: ' + [...chosenSeats].sort().join(', '),
                        'Total: ' + money(chosenSeats.size * 350),
                      ].join('\n'),
                    )
                  }
                >
                  Download sample ticket
                </a>
              )}
            </div>
          </div>
          {renderExplain()}
        </div>
      )}

      {activeDemo === 'tarang' && (
        <div className="grid min-h-[380px] lg:grid-cols-[56%_44%]">
          <div className="bg-[var(--sand)] p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <strong className="text-[1.02rem]">Incident map</strong>
              <button
                type="button"
                disabled={incoming}
                onClick={() => {
                  setIncoming(true);
                  setLayer('all');
                  setSelectedPin(REPORTS.length);
                }}
                className="lab-chip"
              >
                {incoming ? 'Alert received' : 'Simulate alert'}
              </button>
            </div>
            <div
              className="mb-3 flex flex-wrap gap-1.5"
              role="group"
              aria-label="Filter coastal reports"
            >
              {(
                [
                  ['all', `All (${reports.length})`],
                  ['new', `Pending (${reports.length - checkedReports.size})`],
                  ['checked', `Verified (${checkedReports.size})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={layer === key}
                  onClick={() => setLayer(key)}
                  className={`rounded-lg border px-3 py-1.5 text-[0.82rem] font-semibold ${
                    layer === key
                      ? 'border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-sm'
                      : 'border-[var(--line)] text-[var(--soft)] hover:text-[var(--ink)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="relative h-[265px] overflow-hidden rounded-2xl isolate sm:h-[295px]">
              <svg
                viewBox="0 0 600 300"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-0 -z-10 h-full w-full"
              >
                <defs>
                  <pattern
                    id="streets-react"
                    width="114"
                    height="76"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(-19)"
                  >
                    <rect width="114" height="76" fill="#f5eddb" />
                    <path
                      d="M0 3H114M4 0V76M65 0V76M0 37H114"
                      stroke="#fffdf6"
                      strokeWidth="6"
                      fill="none"
                    />
                    <path
                      d="M14 12h37v14H14zM75 47h23v19H75zM13 45h15v23H13zM80 8h20v15H80z"
                      fill="#e5ddc9"
                    />
                  </pattern>
                  <path
                    id="shore-react"
                    d="M-10 -10H241Q208 20 227 38T286 63Q325 73 292 104Q271 137 321 157T402 181Q434 190 419 222T443 248Q487 239 512 277L545 310H-10Z"
                  />
                </defs>
                <rect width="600" height="300" fill="#98d5e6" />
                <use href="#shore-react" stroke="#a8e3ea" strokeWidth="120" fill="none" />
                <use href="#shore-react" stroke="#c9edee" strokeWidth="48" fill="none" />
                <use href="#shore-react" stroke="#fff8e4" strokeWidth="10" fill="url(#streets-react)" />
                <path
                  d="M0 112L73 99L86 133L54 155L7 163ZM110 301L103 240L168 211L194 257L179 301ZM0 0L92 0L111 27L29 52L0 55ZM256 169L290 157L323 179L290 209L262 202Z"
                  fill="#c5deb4"
                />
                <path
                  d="M165 -5L180 45Q192 62 214 77L246 108Q248 165 291 183L400 232L398 268L456 297"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="12"
                />
                <path
                  d="M165 -5L180 45Q192 62 214 77L246 108Q248 165 291 183L400 232L398 268L456 297"
                  fill="none"
                  stroke="#f0b967"
                  strokeWidth="6"
                />
              </svg>
              <span className="absolute top-[24%] left-[78%] -translate-x-1/2 -translate-y-1/2 font-serif text-[0.78rem] italic tracking-wide text-[#256686]">
                Azure Bay
              </span>
              <span className="absolute top-[72%] left-[24%] -translate-x-1/2 -translate-y-1/2 text-[0.78rem] font-semibold tracking-wider text-[#6f6756]">
                Westport
              </span>
              {reports.map((r, i) => {
                if (!matchesLayer(i)) return null;
                const verified = checkedReports.has(i);
                return (
                  <button
                    key={r.place}
                    type="button"
                    style={{ left: `${r.x}%`, top: `${r.y}%` }}
                    aria-pressed={i === currentPin}
                    aria-label={`${r.place}, ${r.type}, ${verified ? 'verified' : 'pending'}`}
                    onClick={() => setSelectedPin(i)}
                    className={`coast-pin ${verified ? 'verified' : ''}`}
                  />
                );
              })}
            </div>
            <div
              aria-live="polite"
              className="mt-3 flex min-h-[82px] flex-wrap items-center justify-between gap-3 px-1"
            >
              {currentPin >= 0 ? (
                <>
                  <div className="min-w-0 flex-1">
                    <strong className="text-[0.95rem]">
                      {reports[currentPin].type} · {reports[currentPin].place}
                    </strong>
                    <p className="mt-0.5 text-[0.87rem] text-[var(--soft)]">
                      {reports[currentPin].note}
                    </p>
                    <small className="font-semibold text-[var(--rust)]">
                      {checkedReports.has(currentPin) ? 'Verified' : 'Pending review'}
                    </small>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleVerify(currentPin)}
                    className="btn-ui solid !h-10 !px-4 !text-[0.86rem]"
                  >
                    {checkedReports.has(currentPin) ? 'Reopen' : 'Verify'}
                  </button>
                </>
              ) : (
                <p className="text-[0.88rem] text-[var(--soft)]">
                  No {layer === 'new' ? 'pending' : 'verified'} reports. Select All to view the other
                  pins.
                </p>
              )}
            </div>
          </div>
          {renderExplain()}
        </div>
      )}

      {activeDemo === 'aura' && (
        <div className="grid lg:grid-cols-[56%_44%]">
          <iframe
            key={generation}
            title="Aura AI interactive preview"
            src="/Aura-AI-Demo.html"
            onLoad={(e) => {
              const doc = e.currentTarget.contentDocument;
              doc?.addEventListener('aura-complete', () => setAnswered(true));
              doc?.addEventListener('aura-reset', () => setAnswered(false));
            }}
            className="block h-[536px] w-full border-0"
          />
          {renderExplain()}
        </div>
      )}
    </Workspace>
  );
}

export function Playground({ activeDemo, onSelectDemo, session, ...actions }: PlaygroundProps) {
  const [linkLabel, setLinkLabel] = useState('Copy demo link');
  const [done, setDone] = useState<string[]>(() => {
    try {
      return PORTFOLIO.projects
        .filter((p) => sessionStorage.getItem('completed-' + p.id) === 'yes')
        .map((p) => p.id);
    } catch {
      return [];
    }
  });
  const finish = (id: DemoId) => {
    if (!done.includes(id)) {
      setDone((prev) => [...prev, id]);
      try {
        sessionStorage.setItem('completed-' + id, 'yes');
      } catch {
        /* private browsing */
      }
    }
  };
  const projects = PORTFOLIO.projects;
  const index = projects.findIndex((p) => p.id === activeDemo);
  const move = (delta: number) =>
    onSelectDemo(projects[(index + delta + projects.length) % projects.length].id as DemoId);
  return (
    <section id="playground" className="wrap border-t border-[var(--line)] py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-[clamp(2rem,3.1vw,2.8rem)]">
          Project playground<span className="text-[var(--orange)]">.</span>
        </h2>
        <div
          role="group"
          aria-label="Choose an interactive demo"
          className="flex flex-wrap gap-1 rounded-xl bg-[var(--sand)] p-1.5"
        >
          {PORTFOLIO.projects.map((p) => (
            <button
              key={p.id}
              className="lab-chip"
              aria-pressed={p.id === activeDemo}
              onClick={() => onSelectDemo(p.id as DemoId)}
            >
              {done.includes(p.id) && <span aria-hidden="true">✓</span>}
              {p.id === 'aura' ? 'Aura AI' : p.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span role="status">
          {done.length}/{projects.length} completed this visit
        </span>
        <div>
          <button className="lab-chip" onClick={() => move(-1)}>
            ← Previous
          </button>
          <button
            className="lab-chip"
            aria-live="polite"
            onClick={async () => {
              const link = new URL('#playground/' + activeDemo, location.href).href;
              try {
                await navigator.clipboard.writeText(link);
                setLinkLabel('Link copied');
                setTimeout(() => setLinkLabel('Copy demo link'), 2000);
              } catch {
                window.prompt('Copy this demo link', link);
              }
            }}
          >
            {linkLabel}
          </button>
          <button className="lab-chip" onClick={() => move(1)}>
            Next →
          </button>
        </div>
      </div>
      <Demo finish={finish} key={activeDemo + session} activeDemo={activeDemo} {...actions} />
    </section>
  );
}
