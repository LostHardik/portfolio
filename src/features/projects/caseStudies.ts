export interface CaseStudy {
  problem: string;
  solution: string;
  architecture: string[];
  impact: string[];
  deployment: string;
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  satquery: {
    problem: 'Satellite images hold useful information, but reading them usually takes specialist GIS tools and knowledge.',
    solution: 'A web platform where a plain-language question runs an analysis on optical and radar (SAR) imagery, using computer vision models and spectral indices, and shows the answer on a map.',
    architecture: ['Image upload', 'Query planning', 'Vision models and spectral indices', 'Evidence cross-check', 'Map overlays and report'],
    impact: ['Detects water, vegetation and built-up changes', 'Gives area measurements and GeoJSON boundaries', 'Exports a PDF report for review'],
    deployment: 'Web dashboard on Vercel, with a containerized FastAPI backend.',
  },
  property: {
    problem: 'Leases, rent, payments and maintenance are hard to follow when the records are not connected.',
    solution: 'A relational database and dashboard that links properties, units, tenants and leases, with handwritten T-SQL reports for occupancy and overdue rent.',
    architecture: ['React dashboard', 'Express REST API with JWT', 'SQL Server', 'Charts, PDF and Excel export'],
    impact: ['Six SQL-backed reports', '956 generated operational records', 'Admin and read-only roles with audited changes'],
    deployment: 'The public demo on Vercel uses resettable generated data instead of a persistent SQL Server database.',
  },
  tarang: {
    problem: 'During coastal hazards, responders need timely reports from the ground and a way to check which ones are reliable.',
    solution: 'A team-built platform for INCOIS where citizens report hazards with location and photos, images are checked with AI, and responders coordinate from a live map.',
    architecture: ['React web and Android app', 'Firebase Auth and Storage', 'AI image check (Gemini)', 'Firestore sync', 'Responder map'],
    impact: ['National finalist, Smart India Hackathon 2025', 'Supports five languages', 'Covers reporting, resources and field teams'],
    deployment: 'Web app hosted on Firebase.',
  },
  evently: {
    problem: 'People need a simple way to book and cancel event tickets, and organisers need to manage those reservations.',
    solution: 'A booking app with user accounts and an admin dashboard, backed by a REST API.',
    architecture: ['React and TypeScript app', 'Express REST API', 'Prisma', 'PostgreSQL'],
    impact: ['Complete flow from event discovery to cancellation', 'Organiser dashboard for events and reservations', 'Automated tests for booking and cancellation'],
    deployment: 'Live on Vercel.',
  },
  aura: {
    problem: 'Many chatbots forget earlier conversations and respond only to typed words.',
    solution: 'A wellness companion with text and voice check-ins, conversation memory, and facial expression signals that help shape its replies.',
    architecture: ['Camera, mic and text input', 'FastAPI and WebSockets', 'MediaPipe and emotion recognition', 'LLM with memory', 'Text and spoken reply'],
    impact: ['Text and voice conversations', 'Carries context across sessions', 'Tracks 478 facial landmarks'],
    deployment: 'No hosted demo yet. The code runs from the GitHub repository.',
  },
};
