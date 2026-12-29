export interface ProjectItem {
  id: string;
  label: string;
  category: 'ai' | 'web';
  eyebrow: string;
  story: string;
  summary: string;
  description: string;
  date: string;
  tags: string[];
  repo: string | null;
  link: string | null;
  demoSubtitle: string;
  demoTitle: string;
  demoCopy: string;
  demoStack: string;
  demoCta: string;
}

export interface ExperienceItem {
  id: string;
  kind: 'Experience' | 'Education';
  label: string;
  org: string;
  date: string;
  description: string;
  chips: string[];
}

export interface AchievementItem {
  id: string;
  kind: 'hackathon' | 'course';
  label: string;
  sub: string;
  date: string;
  description: string;
  highlight?: string;
  certificateUrl?: string;
}

export interface ToolkitGroup {
  name: string;
  description: string;
  skills: Record<string, Record<string, string>>;
}

export const PORTFOLIO = {
  profile: {
    name: 'Hardik Saraf',
    shortName: 'HS',
    role: 'Full-Stack Developer',
    tagline:
      'I’m Hardik! A final-year Computer Science student building at the intersection of software engineering, AI, and data. I enjoy turning complex problems into practical solutions using modern technologies, intelligent tools, and a curious mind.',
    location: 'Chhatrapati Sambhajinagar, Maharashtra, India',
    shortLocation: 'Chhatrapati Sambhajinagar, India',
    email: 'sarafhardik48@gmail.com',
    availability: 'Open to internships',
    availabilityLong: 'Open to software development & AI internships',
    replyTime: 'Replies within 24–48 hrs',
    links: {
      github: 'https://github.com/LostHardik',
      linkedin: 'https://linkedin.com/in/sarafhardik',
      resume: '/Hardik-Saraf-Resume.pdf',
      resumeFilename: 'Hardik-Saraf-Resume.pdf',
    },
    education: {
      school: "MGM's Jawaharlal Nehru Engineering College",
      shortSchool: "MGM's JNEC",
      degree: 'B.Tech in Computer Science and Engineering, minor in Cyber Security',
      detail: '8.53 CGPA',
      period: '2023 – 2027',
    },
    focusAreas: ['Full-Stack Apps', 'Computer Vision', 'SQL & Databases', 'FastAPI & AI'],
  },
  projects: [
    {
      id: 'satquery',
      label: 'SatQuery AI',
      category: 'ai',
      eyebrow: 'Earth observation',
      story:
        'I combined radar and optical satellite images to spot changes in water, vegetation and built-up areas. Users can ask a question, inspect the results on a map and export a report.',
      summary: 'Ask a question about a satellite image and see the answer on a map.',
      description:
        'I combined optical imagery with radar data to detect changes across a region. The platform uses vegetation, water and built-up area indices to highlight different kinds of land cover. The results include map overlays, area measurements and GeoJSON boundaries. Users can export a PDF report for further review.',
      date: 'Aug – Sep 2026',
      tags: ['Python', 'FastAPI', 'PyTorch', 'React', 'TypeScript', 'Rasterio', 'GDAL', 'SQLite', 'Docker'],
      repo: 'https://github.com/SM07675/SQ1',
      link: 'https://frontend-chi-mauve-51.vercel.app/',
      demoSubtitle: 'SatQuery AI / Simulated imagery',
      demoTitle: 'Where did the river flood?',
      demoCopy:
        'Drag the divider to see where floodwater spreads into fields around the village. Watch the bend just below the houses.',
      demoStack: 'Python · PyTorch · Rasterio',
      demoCta: 'How I built SatQuery',
    },
    {
      id: 'property',
      label: 'PropertyPulse',
      category: 'web',
      eyebrow: 'Property management',
      story:
        'I linked leases, payments and maintenance records in one dashboard. Six SQL reports show which units are occupied and where rent is overdue.',
      summary: 'Track leases, rent payments and maintenance tickets in a single dashboard.',
      description:
        'I designed a relational database linking properties and units to tenants, leases and payments. Six reports use SQL joins, common table expressions and window functions. The dashboard connects to JWT-protected REST endpoints. Users can search records and export reports to Excel or PDF.',
      date: 'Aug – Sep 2026',
      tags: ['SQL Server', 'Node.js', 'React', 'Express', 'JWT', 'Vercel'],
      repo: 'https://github.com/LostHardik/PropertyPulse',
      link: 'https://property-pulse-wine.vercel.app/',
      demoSubtitle: 'PropertyPulse / Sample records',
      demoTitle: 'Follow the rent payments',
      demoCopy:
        'Switch reports to find unpaid balances or group rent by building. Each view shows the matching SQL and the results for six sample units.',
      demoStack: 'SQL Server · Node.js · React',
      demoCta: 'How I built PropertyPulse',
    },
    {
      id: 'tarang',
      label: 'Tarang',
      category: 'ai',
      eyebrow: 'Coastal safety',
      story:
        'Our team mapped coastal hazards in real time for the Smart India Hackathon national finals. I worked on flagging false reports and syncing updates with Firebase.',
      summary: 'Map coastal hazards in real time using community reports and social media data.',
      description:
        'Our team built Tarang for INCOIS at Smart India Hackathon 2025, where we reached the national finals. I worked on a model to flag potentially false reports. I also used Firebase to synchronize reports and visualize clusters of incidents on a map.',
      date: 'Sep – Dec 2025',
      tags: ['React', 'Firebase', 'Leaflet', 'Node.js', 'Express', 'Machine learning', 'Geospatial data'],
      repo: 'https://github.com/SRG2004/Tarang-Hazard-Response-Platform',
      link: 'https://tarang-484812.web.app/',
      demoSubtitle: 'Tarang / Fictional reports',
      demoTitle: 'Review a coastal alert',
      demoCopy:
        'Select a pin to read a community report. Mark it verified, then filter the map to see which reports still need review. Changes stay on this page.',
      demoStack: 'React · Firebase · Geospatial data',
      demoCta: 'How I built Tarang',
    },
    {
      id: 'evently',
      label: 'Evently',
      category: 'web',
      eyebrow: 'Ticket booking',
      story:
        'I built the booking flow from event discovery to cancellation, along with a dashboard for organizers. Automated tests cover reservations and cancellations.',
      summary: 'Browse events, book tickets and manage reservations from a personal account.',
      description:
        'I built an authenticated booking flow and an admin dashboard for managing events and reservations. The REST API stores booking records in PostgreSQL through Prisma. I wrote automated tests for the booking and cancellation flows.',
      date: 'Dec 2026',
      tags: ['React', 'TypeScript', 'PostgreSQL', 'Prisma', 'Express', 'Node.js'],
      repo: 'https://github.com/LostHardik/evently-ticket-booking-system',
      link: 'https://evently-ticket-booking-system.vercel.app/',
      demoSubtitle: 'Evently / Sample event',
      demoTitle: 'Pick your seats',
      demoCopy:
        'Choose seats for a concert, review the total and reserve them. Cancel to make them available again. This demo runs in your browser without payments.',
      demoStack: 'React · TypeScript · PostgreSQL',
      demoCta: 'How I built Evently',
    },
    {
      id: 'aura',
      label: 'Aura AI 2.0',
      category: 'ai',
      eyebrow: 'Conversational AI',
      story:
        'I built a wellness companion that remembers earlier conversations. People can type or speak during a check-in and hear Aura’s replies.',
      summary: 'A wellness companion that supports text and voice conversations.',
      description:
        "I combined text chat, speech recognition and spoken replies in a wellness companion. Conversation memory helps Aura carry context across sessions. The portfolio demo uses the project's mascot and scripted replies to show how a check-in leads into a conversation.",
      date: 'Aug 2026 – present',
      tags: ['React', 'FastAPI', 'Python', 'TypeScript', 'MediaPipe', 'PostgreSQL', 'Redis'],
      repo: 'https://github.com/SM07675/AuraAI_v1',
      link: 'https://github.com/SM07675/AuraAI_v1',
      demoSubtitle: 'Aura AI 2.0 / Interactive preview',
      demoTitle: 'Check in with Aura',
      demoCopy:
        'Pick a mood, choose a reply and see how your check-in changes the weekly chart. This walkthrough uses scripted conversations and sample data.',
      demoStack: 'React · FastAPI · Computer vision',
      demoCta: 'How I built Aura',
    },
  ] satisfies ProjectItem[],
  experience: [
    {
      id: 'infra',
      kind: 'Experience',
      label: 'AI/ML Intern',
      org: 'Infosys Springboard',
      date: 'Sep – Dec 2026',
      description:
        'I prepared image datasets for InfraScan, a project that detects cracks and potholes. I helped define inspection workflows for different types of infrastructure.',
      chips: ['InfraScan', 'Image Datasets', 'Inspection Workflows'],
    },
    {
      id: 'education',
      kind: 'Education',
      label: 'B.Tech in Computer Science and Engineering',
      org: "MGM's Jawaharlal Nehru Engineering College",
      date: 'Jun 2023 – Jun 2027',
      description: 'I study computer science with a minor in Cyber Security. My current CGPA is 8.53 out of 10.',
      chips: ['Minor in Cyber Security', 'CGPA 8.53 / 10'],
    },
  ] satisfies ExperienceItem[],
  achievements: [
    {
      id: 'sih',
      kind: 'hackathon',
      label: 'Smart India Hackathon',
      sub: 'INCOIS · Tarang',
      highlight: 'National Finalist',
      date: '2025',
      description:
        'National finalist. Our team built Tarang for INCOIS to map ocean hazards and analyze reports from the public.',
      certificateUrl:
        'https://github.com/LostHardik/PropertyPulse/blob/main/certificates/Smart-India-Hackathon-2025-Grand-Finale-Certificate.pdf',
    },
    {
      id: 'gdg',
      kind: 'hackathon',
      label: 'GDG Hackathon',
      sub: 'Multi-hazard Mapping',
      date: 'Participant',
      description: 'I extended our ocean hazard reporting system to cover multiple types of hazards.',
    },
    {
      id: 'tata',
      kind: 'hackathon',
      label: 'Tata Elxsi Hackathon',
      sub: 'Autism Screening Prototype',
      date: 'Participant',
      description: 'I worked on an early prototype for autism screening.',
    },
    {
      id: 'nptel',
      kind: 'course',
      label: 'SQL',
      sub: 'NPTEL Certification',
      date: 'NPTEL',
      description: 'I completed the NPTEL course on SQL.',
    },
    {
      id: 'infosys',
      kind: 'course',
      label: 'Database and SQL',
      sub: 'Infosys Springboard',
      date: 'Sep 2026',
      description: 'I completed the Database and SQL course through Infosys Springboard.',
      certificateUrl:
        'https://github.com/LostHardik/PropertyPulse/blob/main/certificates/Infosys-Springboard-Database-and-SQL-Certificate.pdf',
    },
  ] satisfies AchievementItem[],
  toolkit: [
    {
      name: 'Languages',
      description: 'The languages I use to build interfaces, process images and query data.',
      skills: {
        Python: {
          satquery: 'Processed satellite imagery and calculated land cover indices.',
          aura: 'Connected speech and chat services through FastAPI.',
        },
        JavaScript: {
          property: 'Built the API for property records and rent reports.',
        },
        TypeScript: {
          satquery: 'Displayed analysis results on a map.',
          tarang: 'Connected the reporting interface to Firebase.',
          evently: 'Handled event listings, bookings and cancellations.',
          aura: 'Built the chat and check-in screens.',
        },
        SQL: {
          property: 'Wrote six reports using joins, CTEs and window functions.',
          nptel: 'Completed the NPTEL course on SQL.',
          infosys: 'Completed Database and SQL on Infosys Springboard.',
        },
      },
    },
    {
      name: 'AI / ML',
      description: 'How I work with images, speech and real-world data.',
      skills: {
        'Machine learning': {
          tarang: 'Flagged potentially false hazard reports.',
          infra: 'Prepared image datasets for a road damage detection project.',
        },
        'Computer vision': {
          satquery: 'Detected changes between satellite images.',
          infra: 'Defined inspection workflows for cracks and potholes.',
          aura: 'Analyzed facial cues during conversations.',
        },
        PyTorch: {
          satquery: 'Ran computer vision models on satellite imagery.',
        },
        MediaPipe: {
          aura: 'Tracked facial landmarks in the video interface.',
        },
        'Speech recognition': {
          aura: 'Turned spoken input into text for a conversation.',
        },
        'Geospatial analysis': {
          satquery: 'Measured areas and exported GeoJSON boundaries.',
          tarang: 'Mapped clusters of coastal hazard reports.',
          sih: 'Reached the national finals with a coastal hazard map for INCOIS.',
          gdg: 'Extended the mapping project to cover more hazards.',
        },
        Rasterio: {
          satquery: 'Read satellite bands for vegetation and water analysis.',
        },
        GDAL: {
          satquery: 'Processed georeferenced raster data for map overlays.',
        },
      },
    },
    {
      name: 'Full Stack',
      description: 'The tools behind my web interfaces, APIs and databases.',
      skills: {
        React: {
          satquery: 'Showed imagery and analysis results together.',
          property: 'Built the rent and maintenance dashboard.',
          tarang: 'Displayed community reports on the map.',
          evently: 'Built the reservation interface.',
          aura: 'Created the conversational interface.',
        },
        'Node.js': {
          property: 'Served reporting endpoints for the dashboard.',
          evently: 'Handled ticket reservations and cancellations.',
        },
        'Express.js': {
          property: 'Routed authenticated requests to the reporting API.',
          evently: 'Connected booking routes to the database.',
        },
        FastAPI: {
          satquery: 'Exposed image analysis through a Python API.',
          aura: 'Handled requests from the conversational interface.',
        },
        'REST APIs': {
          property: 'Connected the dashboard to searchable records.',
          evently: 'Created and cancelled bookings from the web app.',
          aura: 'Connected the web interface to conversation services.',
        },
        'SQL Server': {
          property: 'Modeled units, tenants, leases and rent payments.',
        },
        PostgreSQL: {
          evently: 'Stored event details and booking records.',
          aura: 'Kept conversation context across sessions.',
        },
        SQLite: {
          satquery: 'Stored structured data for the analysis platform.',
        },
        Firebase: {
          tarang: 'Synchronized incident reports in real time.',
          sih: 'Built a real-time hazard reporting platform with my team.',
        },
        Prisma: {
          evently: 'Read and wrote reservations in PostgreSQL.',
        },
        Docker: {
          satquery: 'Packaged the image analysis service and its dependencies.',
          property: 'Ran the SQL Server environment locally.',
          aura: 'Packaged the app and its supporting services.',
        },
      },
    },
  ] satisfies ToolkitGroup[],
};

export const TOTAL_SKILLS = PORTFOLIO.toolkit.reduce(
  (sum, group) => sum + Object.keys(group.skills).length,
  0
);
export const TOTAL_HACKATHONS = PORTFOLIO.achievements.filter((a) => a.kind === 'hackathon').length;
export const TOTAL_COURSES = PORTFOLIO.achievements.filter((a) => a.kind === 'course').length;
export const TOTAL_CERTIFICATES = PORTFOLIO.achievements.filter((a) => Boolean(a.certificateUrl)).length;
