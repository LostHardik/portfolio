import { useState } from 'react';
import { CASE_STUDIES } from './caseStudies';
const explanations: Record<string, string[]> = {
  satquery: [
    'Load the satellite imagery for a region.',
    'Turn a plain-language question into analysis steps.',
    'Use spectral indices to distinguish water, buildings and vegetation.',
    'Compare evidence from optical imagery and radar.',
    'Display boundaries on the map and export the findings.',
  ],
  property: [
    'View leases, rent and maintenance records.',
    'Check permissions before reading or updating records.',
    'Join charges and payments to calculate outstanding balances.',
    'Summarise results by building and export reports.',
  ],
  tarang: [
    'Collect a location, a description and supporting photos.',
    'Identify the reporter and store uploaded evidence.',
    'Flag potentially unreliable images for review.',
    'Update listeners when incident records change.',
    'Plot reports so responders can see where incidents cluster.',
  ],
  evently: [
    'Choose an event and review reservations.',
    'Handle authenticated booking and cancellation requests.',
    'Map application records to database queries.',
    'Persist reservation records for customers and organisers.',
  ],
  aura: [
    'Collect voice or text during a check-in.',
    'Stream speech between the app and backend.',
    'Process facial cues in the video interface.',
    'Use previous conversation summaries for context.',
    'Return a written or spoken response.',
  ],
};
export function Architecture({ id }: { id: string }) {
  const [step, setStep] = useState(0);
  return (
    <div className="my-4">
      <ol className="flex flex-wrap gap-2">
        {CASE_STUDIES[id].architecture.map((label, i) => (
          <li key={label} className="lab-node" style={{ animationDelay: 90 * i + 'ms' }}>
            <button
              className="lab-chip border border-[var(--line)] text-left"
              aria-pressed={step === i}
              onClick={() => setStep(i)}
            >
              <span className="font-mono text-[var(--rust)]">0{i + 1}</span>
              {label}
            </button>
          </li>
        ))}
      </ol>
      <p aria-live="polite" className="mt-4 rounded-lg bg-[var(--sand)] p-4 text-[var(--ink)]">
        {explanations[id][step]}
      </p>
    </div>
  );
}
