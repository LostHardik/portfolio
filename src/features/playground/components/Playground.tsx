import { useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { UNITS, REPORTS, TAKEN_SEATS, money } from '../data';

type DemoId = 'satquery' | 'property' | 'tarang' | 'evently' | 'aura';
type ReportType = 'all' | 'due' | 'sum';
type LayerFilter = 'all' | 'new' | 'checked';

interface PlaygroundProps {
  activeDemo: DemoId;
  onSelectDemo: (id: DemoId) => void;
  onOpenCaseStudy: (id: string) => void;
}

export function Playground({ activeDemo, onSelectDemo, onOpenCaseStudy }: PlaygroundProps) {
  const [split, setSplit] = useState(47);
  const [reportType, setReportType] = useState<ReportType>('all');
  const [chosenSeats, setChosenSeats] = useState<Set<string>>(new Set());
  const [booked, setBooked] = useState(false);
  const [checkedReports, setCheckedReports] = useState<Set<number>>(new Set([1, 4]));
  const [layer, setLayer] = useState<LayerFilter>('all');
  const [selectedPin, setSelectedPin] = useState(0);
  const [auraExpanded, setAuraExpanded] = useState(false);

  const tabs: Array<{ id: DemoId; label: string }> = [
    { id: 'satquery', label: 'SatQuery AI' },
    { id: 'property', label: 'PropertyPulse' },
    { id: 'tarang', label: 'Tarang' },
    { id: 'evently', label: 'Evently' },
    { id: 'aura', label: 'Aura AI' },
  ];

  const activeProject = PORTFOLIO.projects.find((p) => p.id === activeDemo)!;

  // PropertyPulse query calculation
  const sqlView = (() => {
    if (reportType === 'due') {
      return {
        sql: 'SELECT building, unit, rent - paid AS due\nFROM leases WHERE paid < rent;',
        headers: ['Building', 'Unit', 'Due'],
        rows: UNITS.filter(([, , r, p]) => p < r).map(([b, u, r, p]) => [b, u, money(r - p)]),
      };
    }
    if (reportType === 'sum') {
      const buildings = [...new Set(UNITS.map((u) => u[0]))];
      return {
        sql: 'SELECT building, SUM(paid) AS collected,\n  SUM(rent - paid) AS due\nFROM leases GROUP BY building;',
        headers: ['Building', 'Collected', 'Due'],
        rows: buildings.map((b) => {
          const list = UNITS.filter((u) => u[0] === b);
          const paid = list.reduce((s, u) => s + u[3], 0);
          const rent = list.reduce((s, u) => s + u[2], 0);
          return [b, money(paid), money(rent - paid)];
        }),
      };
    }
    return {
      sql: 'SELECT building, unit, rent, paid\nFROM leases;',
      headers: ['Building', 'Unit', 'Rent', 'Paid'],
      rows: UNITS.map(([b, u, r, p]) => [b, u, money(r), money(p)]),
    };
  })();

  // Tarang map filtering
  const matchesLayer = (i: number) =>
    layer === 'all' || (layer === 'checked') === checkedReports.has(i);
  const currentPin = matchesLayer(selectedPin)
    ? selectedPin
    : REPORTS.findIndex((_, i) => matchesLayer(i));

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
      <div className="mt-6 flex flex-wrap items-center gap-4">
        {extra}
        <button
          type="button"
          onClick={() => onOpenCaseStudy(activeProject.id)}
          className="border-b-2 border-[var(--orange)] pb-0.5 text-[0.95rem] font-semibold text-[var(--ink)] hover:text-[var(--rust)]"
        >
          {activeProject.demoCta}
        </button>
      </div>
    </div>
  );

  return (
    <section id="playground" className="wrap border-t border-[var(--line)] pt-10 pb-16">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-[clamp(2rem,3.1vw,2.8rem)]">
          Project playground<span className="text-[var(--orange)]">.</span>
        </h2>

        <div
          role="group"
          aria-label="Choose an interactive demo"
          className="flex flex-wrap gap-1 rounded-xl bg-[var(--sand)] p-1.5"
        >
          {tabs.map((tab) => {
            const active = activeDemo === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectDemo(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-[0.88rem] font-semibold transition ${
                  active
                    ? 'bg-[var(--card)] text-[var(--rust)] shadow-sm'
                    : 'text-[var(--soft)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--card)] shadow-[0_5px_18px_rgba(47,27,9,0.03)]">
        {activeDemo === 'satquery' && (
          <div className="grid min-h-[380px] lg:grid-cols-[56%_44%]">
            <div className="relative min-h-[260px] overflow-hidden isolate lg:min-h-full">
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
                onChange={(e) => setSplit(Number(e.target.value))}
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
            {renderExplain()}
          </div>
        )}

        {activeDemo === 'property' && (
          <div className="grid min-h-[380px] lg:grid-cols-[56%_44%]">
            <div className="bg-[var(--sand)] p-5 sm:p-7">
              <div
                role="group"
                aria-label="Choose a report"
                className="mb-4 inline-flex flex-wrap gap-1 rounded-xl bg-[var(--card)]/70 p-1"
              >
                {(
                  [
                    ['all', 'All units'],
                    ['due', 'Unpaid rent'],
                    ['sum', 'By building'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={reportType === key}
                    onClick={() => setReportType(key)}
                    className={`rounded-lg px-3 py-1.5 text-[0.86rem] font-semibold ${
                      reportType === key
                        ? 'bg-[var(--card)] text-[var(--ink)] shadow-sm'
                        : 'text-[var(--soft)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <pre className="mb-4 overflow-x-auto rounded-xl bg-[#171d30] p-4 font-mono text-[0.88rem] leading-relaxed text-[#ffe5c4]">
                {sqlView.sql}
              </pre>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-right text-[0.9rem] tabular-nums">
                  <thead>
                    <tr className="border-b border-[var(--line)] text-[var(--soft)]">
                      {sqlView.headers.map((h, i) => (
                        <th key={h} className={`px-2 py-2 font-semibold ${i === 0 ? 'text-left' : ''}`}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sqlView.rows.map((row, ri) => (
                      <tr key={ri} className="border-b border-[var(--line)] last:border-0">
                        {row.map((cell, ci) => (
                          <td key={ci} className={`px-2 py-2 ${ci === 0 ? 'text-left font-medium' : ''}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            {renderExplain()}
          </div>
        )}

        {activeDemo === 'evently' && (
          <div className="grid min-h-[380px] lg:grid-cols-[56%_44%]">
            <div className="bg-[var(--sand)] p-5 sm:p-8">
              <div className="mx-auto mb-6 w-4/5 rounded-[50%] border-t-4 border-[var(--orange)] pt-2 text-center text-[0.82rem] tracking-[0.15em] uppercase text-[var(--soft)]">
                Stage
              </div>
              <div role="group" aria-label="Seats" className="mx-auto grid max-w-[390px] grid-cols-6 gap-2.5">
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
                  })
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
                        chosenSeats.size * 350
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
                  onClick={() => {
                    setCheckedReports(new Set([1, 4]));
                    setLayer('all');
                    setSelectedPin(0);
                  }}
                  className="text-[0.84rem] underline underline-offset-2 hover:text-[var(--rust)]"
                >
                  Reset map
                </button>
              </div>
              <div className="mb-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter coastal reports">
                {(
                  [
                    ['all', `All (${REPORTS.length})`],
                    ['new', `Pending (${REPORTS.length - checkedReports.size})`],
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
                <svg viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full">
                  <defs>
                    <pattern id="streets-react" width="114" height="76" patternUnits="userSpaceOnUse" patternTransform="rotate(-19)">
                      <rect width="114" height="76" fill="#f5eddb" />
                      <path d="M0 3H114M4 0V76M65 0V76M0 37H114" stroke="#fffdf6" strokeWidth="6" fill="none" />
                      <path d="M14 12h37v14H14zM75 47h23v19H75zM13 45h15v23H13zM80 8h20v15H80z" fill="#e5ddc9" />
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
                  <path d="M165 -5L180 45Q192 62 214 77L246 108Q248 165 291 183L400 232L398 268L456 297" fill="none" stroke="#fff" strokeWidth="12" />
                  <path d="M165 -5L180 45Q192 62 214 77L246 108Q248 165 291 183L400 232L398 268L456 297" fill="none" stroke="#f0b967" strokeWidth="6" />
                </svg>
                <span className="absolute top-[24%] left-[78%] -translate-x-1/2 -translate-y-1/2 font-serif text-[0.78rem] italic tracking-wide text-[#256686]">
                  Azure Bay
                </span>
                <span className="absolute top-[72%] left-[24%] -translate-x-1/2 -translate-y-1/2 text-[0.78rem] font-semibold tracking-wider text-[#6f6756]">
                  Westport
                </span>
                {REPORTS.map((r, i) => {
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
              <div aria-live="polite" className="mt-3 flex min-h-[82px] flex-wrap items-center justify-between gap-3 px-1">
                {currentPin >= 0 ? (
                  <>
                    <div className="min-w-0 flex-1">
                      <strong className="text-[0.95rem]">
                        {REPORTS[currentPin].type} · {REPORTS[currentPin].place}
                      </strong>
                      <p className="mt-0.5 text-[0.87rem] text-[var(--soft)]">{REPORTS[currentPin].note}</p>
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
                    No {layer === 'new' ? 'pending' : 'verified'} reports. Select All to view the other pins.
                  </p>
                )}
              </div>
            </div>
            {renderExplain()}
          </div>
        )}

        {activeDemo === 'aura' && (
          <div className={auraExpanded ? 'flex flex-col' : 'grid lg:grid-cols-[56%_44%]'}>
            {auraExpanded && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-6 py-4">
                <small className="eyebrow">{activeProject.demoSubtitle}</small>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setAuraExpanded(false)}
                    className="btn-ui solid !h-10 !px-4 !text-[0.86rem]"
                  >
                    <Minimize2 className="h-4 w-4" /> Compact view
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy('aura')}
                    className="border-b-2 border-[var(--orange)] text-[0.9rem] font-semibold"
                  >
                    {activeProject.demoCta}
                  </button>
                </div>
              </div>
            )}
            <iframe
              title="Aura AI interactive preview"
              src="/Aura-AI-Demo.html"
              className={`block w-full border-0 ${auraExpanded ? 'h-[min(70vh,720px)]' : 'h-[536px]'}`}
            />
            {!auraExpanded &&
              renderExplain(
                <button
                  type="button"
                  onClick={() => setAuraExpanded(true)}
                  className="btn-ui solid !h-10 !px-4 !text-[0.88rem]"
                >
                  <Maximize2 className="h-4 w-4" /> Expand demo
                </button>
              )}
          </div>
        )}
      </div>
    </section>
  );
}
