import { useState } from 'react';
import { UNITS, money } from '../data';

const presets = {
  'All units': 'SELECT * FROM leases;',
  'Unpaid rent': 'SELECT building, unit, due FROM leases WHERE paid < rent;',
  'By building': 'SELECT building, SUM(paid), SUM(due) FROM leases GROUP BY building;',
};
const leases = UNITS.map(([building, unit, rent, paid]) => ({
  building,
  unit: Number(unit),
  rent,
  paid,
  due: rent - paid,
}));
type Lease = (typeof leases)[number];

// A deliberately small SELECT grammar over six local records. Never evaluate user code.
function run(input: string) {
  const sql = input.trim().toLowerCase().replace(/\s+/g, ' ').replace(/;$/, '');
  if (sql === presets['By building'].toLowerCase().slice(0, -1)) {
    return {
      headers: ['building', 'collected', 'due'],
      complete: false,
      rows: [...new Set(leases.map((l) => l.building))].map((name) => {
        const group = leases.filter((l) => l.building === name);
        return [
          name,
          money(group.reduce((n, l) => n + l.paid, 0)),
          money(group.reduce((n, l) => n + l.due, 0)),
        ];
      }),
    };
  }
  const match =
    /^select ([a-z*, ]+) from leases(?: where (rent|paid|due|unit) *(<=|>=|<>|=|<|>) *(rent|paid|due|unit|\d+))?$/.exec(
      sql,
    );
  if (!match) return null;
  const [, fields, left, op, right] = match;
  const headers = fields === '*' ? Object.keys(leases[0]) : fields.split(',').map((s) => s.trim());
  if (!headers.every((h) => Object.hasOwn(leases[0], h))) return null;
  const filtered = leases.filter((l) => {
    if (!op) return true;
    const a = Number(l[left as keyof Lease]);
    const b = /^\d+$/.test(right) ? Number(right) : Number(l[right as keyof Lease]);
    return { '<': a < b, '>': a > b, '=': a === b, '<>': a !== b, '>=': a >= b, '<=': a <= b }[op];
  });
  return {
    headers,
    complete:
      headers.includes('unit') &&
      filtered.length === leases.filter((l) => l.due > 0).length &&
      filtered.every((l) => l.due > 0),
    rows: filtered.map((l) =>
      headers.map((h) => {
        const v = l[h as keyof Lease];
        return h === 'unit' || typeof v === 'string' ? String(v) : money(v);
      }),
    ),
  };
}

export function RentEditor({ onResult }: { onResult: (ok: boolean) => void }) {
  const [input, setInput] = useState(presets['All units']);
  const [invalid, setInvalid] = useState(false);
  const [result, setResult] = useState(() => run(input));
  function execute(text: string) {
    const next = run(text);
    setInput(text);
    setResult(next);
    setInvalid(!next);
    onResult(!!next?.complete);
  }
  return (
    <div className="min-w-0 bg-[var(--sand)] p-5">
      <div className="mb-3 flex flex-wrap gap-2">
        {Object.entries(presets).map(([title, sql]) => (
          <button
            key={title}
            className="lab-chip"
            aria-pressed={input === sql}
            onClick={() => execute(sql)}
          >
            {title}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          execute(input);
        }}
      >
        <textarea
          aria-label="SQL query"
          spellCheck={false}
          maxLength={400}
          rows={3}
          value={input}
          className="w-full rounded-xl bg-[#171d30] p-3 font-mono text-sm text-[#ffe5c4]"
          onChange={(e) => {
            setInput(e.target.value);
            setResult(null);
            setInvalid(false);
            onResult(false);
          }}
        />
        <div className="my-3 flex flex-wrap items-center justify-between gap-2">
          <small className="max-w-[32ch]">
            Sample SQL · SELECT columns, one numeric WHERE condition or the grouped preset.
          </small>
          <button className="btn-ui solid">Run query</button>
        </div>
      </form>
      <div aria-live="polite" className="overflow-x-auto">
        {result ? (
          <table className="w-full text-left text-sm tabular-nums">
            <caption className="text-left">{result.rows.length} results</caption>
            <thead>
              <tr>
                {result.headers.map((h, i) => (
                  <th key={i} className="p-2 capitalize">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.rows.map((row, i) => (
                <tr key={i} className="border-t border-[var(--line)]">
                  {row.map((v, j) => (
                    <td key={j} className="p-2">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>{invalid && 'Unsupported query. '}Try SELECT unit, due FROM leases WHERE due &gt; 0;</p>
        )}
      </div>
    </div>
  );
}
