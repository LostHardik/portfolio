// Text and accent colour for the project cards
export const CARDS: Record<string, { accent: string; headline: string; details: string }> = {
  satquery: {
    accent: '#6fe0c2',
    headline: 'Ask questions about satellite imagery.',
    details:
      'A remote sensing assistant that combines optical and radar (SAR) images to detect changes in water, vegetation and built-up areas. A plain-language question returns map overlays, area measurements, GeoJSON boundaries and a PDF report.',
  },
  property: {
    accent: '#f2a65a',
    headline: 'SQL-driven property management dashboard.',
    details:
      'Tracks properties, units, tenants, leases, rent and maintenance on SQL Server, with six handwritten T-SQL reports. Includes JWT login with admin and read-only roles, audited changes, PDF and Excel export, and unit and API tests. The public demo runs on resettable generated data.',
  },
  tarang: {
    accent: '#64b5f6',
    headline: 'Coastal hazard reporting for INCOIS.',
    details:
      'A team platform where citizens report floods, cyclones and other hazards with location and photos, and responders coordinate the response. Built with React and Firebase, with AI image verification and five languages. I worked on flagging false reports and syncing updates. National finalist, Smart India Hackathon 2025.',
  },
  evently: {
    accent: '#c792ea',
    headline: 'Event ticket booking, start to finish.',
    details:
      'Users browse events, book tickets and cancel reservations from their own account, while organisers manage events through an admin dashboard. A REST API stores bookings in PostgreSQL through Prisma, and automated tests cover booking and cancellation.',
  },
  aura: {
    accent: '#f48fb1',
    headline: 'Emotion-aware AI wellness companion.',
    details:
      'A companion that supports text and voice check-ins and remembers earlier conversations. The project uses MediaPipe facial tracking and emotion recognition alongside large language models to shape its replies. Built as a team project with React and FastAPI.',
  },
};
