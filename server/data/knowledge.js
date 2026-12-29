export const KNOWLEDGE = {
  profile: {
    name: 'Hardik Saraf',
    role: 'Full-Stack Developer & AI Builder',
    location: 'Chhatrapati Sambhajinagar, Maharashtra, India',
    email: 'sarafhardik48@gmail.com',
    github: 'https://github.com/LostHardik',
    linkedin: 'https://linkedin.com/in/sarafhardik',
    resume: '/Hardik-Saraf-Resume.pdf',
    availability: 'Open to software development and AI/ML internships (replies within 24–48 hrs).',
    education: "B.Tech in Computer Science and Engineering (minor in Cyber Security), MGM's Jawaharlal Nehru Engineering College, June 2023 – June 2027, CGPA 8.53 / 10.",
    bio: 'Final-year CS student who turns questions into working software — from relational SQL pipelines to satellite imagery and conversational AI.',
  },
  documents: [
    {
      id: 'about',
      source: 'PROFILE',
      title: 'About Hardik Saraf',
      tags: ['about', 'who', 'bio', 'profile', 'hardik', 'summary', 'intro', 'availability', 'hire', 'internship'],
      content:
        "Hardik Saraf is a final-year B.Tech Computer Science and Engineering student at MGM's Jawaharlal Nehru Engineering College (June 2023 – June 2027, minor in Cyber Security, CGPA 8.53/10) based in Chhatrapati Sambhajinagar, Maharashtra, India. He focuses on full-stack development, relational databases, and applied computer vision/AI. He is open to software development and AI/ML internships and typically replies within 24–48 hours. Email: sarafhardik48@gmail.com. GitHub: https://github.com/LostHardik. LinkedIn: https://linkedin.com/in/sarafhardik.",
    },
    {
      id: 'proj_satquery',
      source: 'PROJECTS',
      title: 'SatQuery AI (Aug – Sep 2026)',
      projectId: 'satquery',
      tags: ['satquery', 'satellite', 'flood', 'radar', 'optical', 'rasterio', 'gdal', 'geojson', 'pytorch', 'fastapi', 'sqlite', 'docker', 'react', 'typescript', 'earth'],
      content:
        'SatQuery AI lets users ask questions about a satellite image and see the answer on a map. It combines optical imagery with radar data to detect changes across a region using vegetation, water, and built-up area indices. Outputs include map overlays, area measurements, GeoJSON boundaries, and PDF report exports. Stack: Python, FastAPI, PyTorch, React, TypeScript, Rasterio, GDAL, SQLite, Docker. Live demo: https://frontend-chi-mauve-51.vercel.app/ Repo: https://github.com/SM07675/SQ1.',
    },
    {
      id: 'proj_property',
      source: 'PROJECTS',
      title: 'PropertyPulse (Aug – Sep 2026)',
      projectId: 'property',
      tags: ['propertypulse', 'property', 'rent', 'lease', 'tenant', 'sql', 'sql server', 'cte', 'window functions', 'jwt', 'node', 'express', 'react', 'vercel', 'docker', 'excel', 'pdf'],
      content:
        'PropertyPulse tracks leases, rent payments, and maintenance tickets in a single dashboard. Features a normalized relational SQL Server database linking properties, units, tenants, leases, and payments. Six reports use SQL joins, CTEs, and window functions behind JWT-protected Node/Express REST APIs with search and Excel/PDF exports. Stack: SQL Server, Node.js, React, Express, JWT, Vercel, Docker. Live demo: https://property-pulse-wine.vercel.app/ Repo: https://github.com/LostHardik/PropertyPulse.',
    },
    {
      id: 'proj_tarang',
      source: 'PROJECTS',
      title: 'Tarang (Sep – Dec 2025)',
      projectId: 'tarang',
      tags: ['tarang', 'coastal', 'ocean', 'hazard', 'incois', 'sih', 'smart india hackathon', 'firebase', 'geospatial', 'machine learning', 'ml', 'map'],
      content:
        'Tarang maps coastal hazards in real time using community reports and social media data. Built for INCOIS at Smart India Hackathon 2025, where the team reached the National Finals. Hardik worked on flagging potentially false reports with ML and synchronizing real-time incident clusters on a map using Firebase. Stack: Firebase, React, TypeScript, Machine learning, Geospatial data. Live demo: https://tarang-484812.web.app/ Repo: https://github.com/SRG2004/Tarang-Hazard-Response-Platform.',
    },
    {
      id: 'proj_evently',
      source: 'PROJECTS',
      title: 'Evently (Dec 2026)',
      projectId: 'evently',
      tags: ['evently', 'event', 'ticket', 'booking', 'seat', 'concert', 'reservation', 'postgresql', 'prisma', 'express', 'node', 'react', 'typescript', 'tests'],
      content:
        'Evently lets users browse events, book tickets, and manage reservations from a personal account, plus an admin dashboard for organizers. REST API stores bookings in PostgreSQL through Prisma, with automated tests covering booking and cancellation flows. Stack: React, TypeScript, PostgreSQL, Prisma, Express, Node.js. Live demo: https://evently-ticket-booking-system.vercel.app/. Repo: https://github.com/LostHardik/evently-ticket-booking-system.',
    },
    {
      id: 'proj_aura',
      source: 'PROJECTS',
      title: 'Aura AI 2.0 (Aug 2026 – present)',
      projectId: 'aura',
      tags: ['aura', 'wellness', 'voice', 'speech', 'mood', 'mediapipe', 'computer vision', 'fastapi', 'python', 'postgresql', 'redis', 'react', 'typescript', 'docker'],
      content:
        'Aura AI 2.0 is a wellness companion supporting text and voice conversations with interruption-safe WebSocket audio, improved Hindi voice support, conversation summaries, speech recognition, spoken replies, and conversation memory across sessions via PostgreSQL and Redis. Also uses MediaPipe for facial cue analysis in the video interface. Stack: React, FastAPI, Python, TypeScript, MediaPipe, PostgreSQL, Redis, Docker. Repo: https://github.com/SM07675/AuraAI_v1.',
    },
    {
      id: 'exp_infra',
      source: 'EXPERIENCE',
      title: 'AI/ML Intern — Infosys Springboard (Sep – Dec 2026)',
      tags: ['internship', 'intern', 'infosys', 'springboard', 'infrascan', 'crack', 'pothole', 'dataset', 'computer vision', 'experience', 'work'],
      content:
        'AI/ML Intern at Infosys Springboard (Sep – Dec 2026). Prepared image datasets for InfraScan, a computer vision project that detects cracks and potholes, and helped define inspection workflows for different types of infrastructure.',
    },
    {
      id: 'exp_edu',
      source: 'EDUCATION',
      title: "B.Tech CSE — MGM's JNEC (2023 – 2027)",
      tags: ['education', 'college', 'degree', 'btech', 'cgpa', 'grade', 'minor', 'cyber', 'security', 'jnec', 'mgm', 'university'],
      content:
        "B.Tech in Computer Science and Engineering at MGM's Jawaharlal Nehru Engineering College (June 2023 – June 2027) with a minor in Cyber Security. Current CGPA is 8.53 out of 10.",
    },
    {
      id: 'ach_sih',
      source: 'ACHIEVEMENTS',
      title: 'Smart India Hackathon 2025 — National Finalist',
      tags: ['sih', 'smart india', 'hackathon', 'national finalist', 'finalist', 'award', 'certificate', 'incois', 'tarang'],
      content:
        'National Finalist at Smart India Hackathon 2025. Built Tarang for INCOIS to map ocean hazards and analyze public reports. Certificate: https://github.com/LostHardik/PropertyPulse/blob/main/certificates/Smart-India-Hackathon-2025-Grand-Finale-Certificate.pdf.',
    },
    {
      id: 'ach_other',
      source: 'ACHIEVEMENTS',
      title: 'Hackathons & SQL Courses',
      tags: ['gdg', 'tata', 'elxsi', 'autism', 'nptel', 'sql', 'infosys', 'course', 'certificate', 'database'],
      content:
        'GDG Hackathon (Participant): extended the ocean hazard reporting system to cover multiple hazard types. Tata Elxsi Hackathon (Participant): worked on an early prototype for autism screening. NPTEL SQL course completed. Infosys Springboard Database and SQL course completed (Sep 2026). Certificate: https://github.com/LostHardik/PropertyPulse/blob/main/certificates/Infosys-Springboard-Database-and-SQL-Certificate.pdf.',
    },
    {
      id: 'skills_all',
      source: 'TOOLKIT',
      title: 'Technical Skills (23 Technologies)',
      tags: ['skills', 'stack', 'tech', 'toolkit', 'languages', 'python', 'javascript', 'typescript', 'sql', 'pytorch', 'mediapipe', 'rasterio', 'gdal', 'react', 'node', 'express', 'fastapi', 'postgresql', 'sqlite', 'firebase', 'prisma', 'docker', 'rest'],
      content:
        'Languages (4): Python, JavaScript, TypeScript, SQL. AI/ML (8): Machine learning, Computer vision, PyTorch, MediaPipe, Speech recognition, Geospatial analysis, Rasterio, GDAL. Full Stack (11): React, Node.js, Express.js, FastAPI, REST APIs, SQL Server, PostgreSQL, SQLite, Firebase, Prisma, Docker.',
    },
  ],
};
