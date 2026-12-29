// Text and accent colour for the project cards
export const CARDS: Record<string, { accent: string; headline: string; details: string; takeaway: string }> = {
  satquery: {
    accent: '#6fe0c2',
    headline: "Where did the floodwater spread?",
    details: "I combined optical and radar imagery so a question about a flood could lead to a map, an area measurement and a downloadable report.",
    takeaway: "Water, vegetation and buildings need different measurements. Pairing each index with a map overlay makes it easier to check what a reported change actually covers.",
  },
  property: {
    accent: '#f2a65a',
    headline: "Which tenants still owe rent?",
    details: "I wrote six SQL reports for rent and occupancy, built the dashboard and added separate permissions for admins and read-only viewers.",
    takeaway: "Joining a lease to multiple receipts can count the same rent twice. Aggregating payments per lease first keeps the balance meaningful.",
  },
  tarang: {
    accent: '#64b5f6',
    headline: "Which coastal alerts need a closer look?",
    details: "Our team reached the Smart India Hackathon national finals. I worked on flagging potentially false reports and keeping the incident map in sync with Firebase.",
    takeaway: "A report can arrive instantly and still need review. Separating the time of arrival from verification status lets responders see both.",
  },
  evently: {
    accent: '#c792ea',
    headline: "From choosing an event to cancelling a ticket",
    details: "I built the booking flow and organiser dashboard, then wrote automated tests for both reservations and cancellations.",
    takeaway: "A cancellation changes what the next customer can book. Checking availability after a cancellation matters as much as checking the confirmation message.",
  },
  aura: {
    accent: '#f48fb1',
    headline: "A conversation you can pick up tomorrow",
    details: "I built voice support that handles interruptions, improved the Hindi experience and added summaries so Aura can remember earlier conversations.",
    takeaway: "Voice chat has two timelines. The microphone needs to keep listening while the assistant speaks, so the next turn can begin before playback finishes.",
  },
};
