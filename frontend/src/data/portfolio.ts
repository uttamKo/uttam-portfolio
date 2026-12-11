import hydropowerScreenshot from '@/assets/projects/hydropower-gis.png'
import type {
  EducationItem,
  ExperienceItem,
  ProfileInfo,
  ProjectItem,
  SkillGroup,
} from '@/types/portfolio'

export const PROFILE: ProfileInfo = {
  wordmark: 'UK.',
  name: 'Uttam Koirala',
  title: 'Full-Stack Developer (Python)',
  location: 'Kathmandu, Nepal',
  availability: 'Available for engineering & graduate opportunities',
  email: 'uttamkoirala2060@gmail.com',
  phone: '+977-9861777654',
  website: 'https://uttamkoirala.com.np/',
  linkedin: 'https://www.linkedin.com/in/uttam-koirala-b4aba7283/',
  gitlab: 'https://gitlab.com/uttamkoirala2060',
  github: 'https://github.com/uttamKo',
  cvUrl: '/Uttam_Koirala_CV.pdf',
  headline: 'Building thoughtful digital products with Python & Vue.',
  subheadline:
    "I'm Uttam Koirala, a Full-Stack Developer focused on building practical web applications, reliable backend systems, and clean user experiences.",
}

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm a full-stack developer based in Kathmandu, Nepal, finishing my BSc. CSIT degree at Tribhuvan University (Nepalaya College) while working as a Full-Stack Developer (Python).",
  'My work sits between structured backend services and responsive web interfaces. On the server side, I write REST APIs, authentication layers, and data workflows in Python using FastAPI and Django backed by PostgreSQL and MySQL. On the client side, I build maintainable interfaces with Vue.js, TypeScript, HTML, and CSS.',
  'Over the past year, I have moved from converting Figma designs into production frontend layouts at Edit Enterprises to building backend services, reporting pipelines, and real-time audio/video communication features with LiveKit and WebRTC at Ambition Guru. I care about clean contracts between frontend and backend, readable database schemas, and software that remains straightforward for a team to maintain.',
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ambition-guru-fullstack',
    company: 'Ambition Guru',
    role: 'Full-Stack Developer (Python)',
    period: 'Jul 2025 – Present',
    location: 'Kathmandu, Nepal',
    employmentType: 'Full-time · Hybrid',
    current: true,
    summary:
      'Transitioned from internship into full-stack Python engineering, focusing on production REST APIs, relational data pipelines, and real-time audio/video sessions.',
    highlights: [
      'Design, build, and maintain RESTful APIs in Django and FastAPI alongside relational database schemas across PostgreSQL and MySQL.',
      'Implement token-based authentication, role-aware access controls, and data reporting workflows.',
      'Integrate LiveKit for real-time audio and video communication rooms, participant token issuance, and session lifecycle handling.',
      'Partner with cross-functional engineers on debugging, code reviews, and feature delivery from development through deployment.',
    ],
    technologies: ['Python', 'FastAPI', 'Django', 'Vue.js', 'PostgreSQL', 'MySQL', 'LiveKit'],
  },
  {
    id: 'ecomma-fzco',
    company: 'Ecomma FZCO',
    role: 'Freelance Frontend Designer (Shopify & E-commerce)',
    period: 'Oct 2025 – Jan 2026',
    location: 'Dubai, UAE · Remote',
    employmentType: 'Freelance Contract',
    summary:
      'Delivered responsive Shopify storefront customizations and product merchandising workflows for a remote international e-commerce team.',
    highlights: [
      'Set up and customized niche Shopify storefronts using HTML, CSS, and Shopify Liquid templates.',
      'Built responsive product pages structured around clear product specs, pricing clarity, and conversion-oriented calls to action.',
      'Compiled structured supplier catalogs and managed store listings, inventory setup, and remote team handoffs.',
    ],
    technologies: ['Shopify', 'Liquid', 'HTML5', 'CSS3', 'Responsive Design'],
  },
  {
    id: 'ambition-guru-intern',
    company: 'Ambition Guru',
    role: 'Full-Stack Developer Intern (Python)',
    period: 'Apr 2025 – Jul 2025',
    location: 'Kathmandu, Nepal',
    employmentType: 'Internship',
    summary:
      'Completed an intensive three-month engineering internship focused on Python web backends, relational data modeling, and real-time media foundations.',
    highlights: [
      'Built foundational backend services with Django and FastAPI while practicing schema design and Git-based team workflows.',
      'Studied and prototyped LiveKit media-streaming essentials—session initialization, JWT room tokens, and WebRTC client behavior.',
      'Contributed bug fixes and scoped feature modules under senior developer review, advancing into a full-stack engineering role.',
    ],
    technologies: ['Python', 'Django', 'FastAPI', 'Git', 'LiveKit', 'WebRTC'],
  },
  {
    id: 'edit-enterprises',
    company: 'Edit Enterprises',
    role: 'Frontend Development Intern',
    period: 'Apr 2025 – Jul 2025',
    location: 'Kathmandu, Nepal',
    employmentType: 'Internship',
    contextProject: 'Kanooni Paramarsha',
    summary:
      'Implemented the responsive public-facing frontend for Kanooni Paramarsha, an online legal consultation platform in Nepal.',
    highlights: [
      'Translated Figma designs into clean, semantic HTML, CSS, and vanilla JavaScript components across desktop and mobile viewports.',
      'Integrated client views with backend authentication and legal consultation APIs alongside backend engineers.',
      'Improved navigation hierarchy and mobile readability for first-time legal consultation visitors.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Figma', 'REST APIs'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'connecthub',
    title: 'ConnectHub (Chat-box)',
    subtitle: 'Real-Time Messaging & Peer-to-Peer WebRTC Audio Platform',
    category: 'Full-Stack Real-Time System',
    year: '2026',
    role: 'Solo Full-Stack Developer',
    statusBadge: 'Source Verified · Self-Hosted',
    statusTone: 'active',
    featured: true,
    hasArchitectureDiagram: true,
    summary:
      'A full-stack real-time chat and browser calling application pairing a Vue 3 SPA with a Django Channels ASGI backend over JWT-authenticated WebSockets and WebRTC signaling.',
    detailedOverview:
      'ConnectHub (published as Chat-box on GitLab and ConnectHub-Real-Time-Chat on GitHub) was engineered to explore stateful WebSocket communication alongside stateless JWT REST APIs. Connected clients authenticate via SimpleJWT, pass their token to a custom Channels WebSocket middleware, and immediately join personal direct-message channels, a shared global room, and a global presence group.',
    architectureNotes: [
      'HTTP authentication and media/voice file uploads are handled by Django REST Framework with SimpleJWT.',
      'Daphne ASGI routes persistent ws/chat/ connections through a custom JWTAuthMiddleware into AsyncWebsocketConsumer.',
      'Each authenticated user subscribes to a personal channel group (user_<username>), global_chat, and presence for fan-out updates.',
      'Peer-to-peer WebRTC audio sessions exchange SDP offers, answers, ICE candidates, and hangup signals directly over the WebSocket layer before establishing media streams.',
    ],
    implementedFeatures: [
      'Real-time #Global room and 1-to-1 private direct messaging with full message history',
      'Live online/offline presence indicators, typing indicators, and sent/delivered/seen status receipts',
      'Browser-native WebRTC peer-to-peer audio calling with dual canvas audio visualizers and call outcome logs',
      'In-browser voice message recording (MediaRecorder API) with waveform playback UI',
      'Image, video, and file attachments with full-screen lightbox viewer and message forwarding',
    ],
    technologies: [
      'Vue 3',
      'Vite',
      'Vue Router',
      'Python',
      'Django',
      'Django REST Framework',
      'Django Channels',
      'WebSockets',
      'WebRTC',
      'SimpleJWT',
    ],
    links: [
      {
        label: 'GitLab Repository',
        url: 'https://gitlab.com/uttamkoirala2060/chat-box',
        kind: 'gitlab',
      },
      {
        label: 'GitHub Repository',
        url: 'https://github.com/uttamKo/ConnectHub-Real-Time-Chat',
        kind: 'github',
      },
    ],
    caveatNote:
      'Public repositories implement audio-only WebRTC calling, media/voice uploads, and SQLite/InMemoryChannelLayer for local setup without Dockerfiles or AI transcription modules.',
  },
  {
    slug: 'nepal-hydropower-gis',
    title: 'Nepal Hydropower GIS',
    subtitle: 'GIS-Based Hydropower Information System & Spatial Dashboard',
    category: 'BSc. CSIT Final Year Project',
    year: '2026',
    role: 'Full-Stack & API Architect',
    statusBadge: 'Source Verified · Repository Screenshot',
    statusTone: 'active',
    screenshot: hydropowerScreenshot,
    screenshotAlt:
      'Nepal Hydropower GIS dark dashboard interface showing search bar, capacity slider filter from 0 to 1500 MW, and project status controls',
    summary:
      'A spatial web platform for visualizing, filtering, comparing, and exporting data on Nepal’s hydropower infrastructure using FastAPI, PostGIS/SQLAlchemy, Vue 3, and Leaflet.',
    detailedOverview:
      'Built as my BSc. CSIT final-year project, this system pairs a spatial Python backend with an interactive map and analytics dashboard. The FastAPI backend serves project coordinates, provincial summaries, and CSV export streams backed by SQLAlchemy and GeoAlchemy2, with a PostGIS Docker Compose database definition.',
    architectureNotes: [
      'FastAPI backend exposing filtered spatial queries, JWT-protected endpoints, and streaming CSV export.',
      'SQLAlchemy + GeoAlchemy2 data models paired with a PostGIS (postgis/postgis:15-3.3) Docker Compose setup and auto-seeded dataset.',
      'Vue 3 + Tailwind CSS frontend rendering interactive Leaflet province/project maps alongside Chart.js analytics.',
      'Supports multi-project side-by-side comparison modals, bookmarks/favorites, search across river/district/developer, and theme switching.',
    ],
    implementedFeatures: [
      'Interactive Leaflet map with provincial drill-down and clickable hydropower markers',
      'Dynamic MW capacity range slider, project status filtering, and instant keyword search',
      'Side-by-side hydropower comparison modal and analytical Chart.js summary breakdowns',
      'Streaming CSV data export, printable report hooks, and JWT user authentication',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'GeoAlchemy2',
      'PostgreSQL / PostGIS',
      'Docker Compose',
      'Vue 3',
      'Tailwind CSS',
      'Leaflet',
      'Chart.js',
    ],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/uttamKo/Finalyear-project',
        kind: 'github',
      },
    ],
  },
  {
    slug: 'kanooni-paramarsha',
    title: 'Kanooni Paramarsha',
    subtitle: 'Online Legal Consultation Web Platform (Client Internship)',
    category: 'Client Frontend Engineering',
    year: '2025',
    role: 'Frontend Development Intern · Edit Enterprises',
    statusBadge: 'Client Work · Domain Currently Offline',
    statusTone: 'archived',
    summary:
      'Responsive public-facing frontend built from Figma specifications for a Nepali legal consultation service, integrated with backend authentication and legal catalog APIs.',
    detailedOverview:
      'During my internship at Edit Enterprises (Apr–Jul 2025), I worked on Kanooni Paramarsha—a public legal consultation web platform for users in Nepal. My responsibility centered on turning the design team’s Figma layouts into responsive, accessible HTML, CSS, and JavaScript pages wired up to the backend team’s authentication and legal database endpoints.',
    architectureNotes: [
      'Implemented semantic, responsive page layouts directly from Figma handoff specs using HTML5, CSS3, and modular JavaScript.',
      'Connected authentication flows and consultation/legal record views with REST endpoints built by backend engineers.',
      'Prioritized clear navigation paths and legible typography for citizens accessing legal information on mobile devices.',
    ],
    implementedFeatures: [
      'Figma-to-frontend implementation across core consultation and informational views',
      'Responsive navigation and mobile-friendly content hierarchy',
      'Frontend integration with authentication and legal directory REST APIs',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Figma', 'Responsive Design', 'REST APIs'],
    links: [],
    caveatNote:
      'Previously deployed at kanooniparamarsha.com during internship; DNS for the client domain is currently inactive, and source code remains private to Edit Enterprises.',
  },
  {
    slug: 'krishi-guru',
    title: 'Krishi Guru',
    subtitle: 'AgriTech EdTech Concept & Web Presentation Prototype',
    category: 'Concept Prototype',
    year: '2025',
    role: 'Concept & Frontend Author',
    statusBadge: 'Concept Prototype · Live on Vercel',
    statusTone: 'prototype',
    summary:
      'A multi-section web concept presentation outlining an accessible Nepali AgriTech learning platform—exploring offline-first patterns, virtual farming ("Digital Baari"), and regional dialect voice assistance.',
    detailedOverview:
      'Krishi Guru is an early concept and pitch prototype hosted as a static web presentation on Vercel. It documents the problem space around agricultural information gaps in Nepal and proposes user workflows across rural farmers, cooperative extension workers, and researchers—intentionally presented here as a concept prototype rather than a live AI inference service.',
    architectureNotes: [
      'Single-page semantic HTML5 and CSS3 presentation hosted on Vercel with responsive card grids and staggered CSS reveals.',
      'Maps out product requirements for Nepali Devanagari UI, regional dialect audio guidance ("Krishi Sahayak"), and SMS fallback ideas.',
    ],
    implementedFeatures: [
      'Structured problem-impact-solution deck tailored for Nepali agricultural stakeholders',
      'Responsive multi-grid layout deployed continuously via GitHub and Vercel',
    ],
    technologies: ['HTML5', 'CSS3', 'Responsive Layout', 'Vercel'],
    links: [
      {
        label: 'Live Prototype',
        url: 'https://krishi-guru.vercel.app',
        kind: 'live',
      },
      {
        label: 'GitHub Repository',
        url: 'https://github.com/uttamKo/krishi-guru',
        kind: 'github',
      },
    ],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    category: 'Frontend',
    summary: 'Component-driven interfaces, responsive layouts, and design-to-code implementation.',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'Vue.js',
      'TypeScript',
      'Responsive Design',
      'Shopify Liquid',
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    summary: 'API design, asynchronous services, authentication, and server-side business logic.',
    items: [
      'Python',
      'Django',
      'Django Channels',
      'FastAPI',
      'REST APIs',
      'JWT Authentication',
    ],
  },
  {
    id: 'database',
    category: 'Databases',
    summary: 'Relational schema design, spatial querying, and data migration workflows.',
    items: ['PostgreSQL', 'MySQL', 'SQLAlchemy'],
  },
  {
    id: 'tools',
    category: 'Real-Time & Tooling',
    summary: 'Media streaming primitives, containerized environments, and collaborative workflows.',
    items: [
      'Git',
      'GitLab',
      'GitHub',
      'Linux CLI',
      'Docker',
      'WebSockets',
      'WebRTC',
      'LiveKit',
    ],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    id: 'bsc-csit',
    degree: 'BSc. Computer Science and Information Technology (BSc. CSIT)',
    institution: 'Nepalaya College',
    affiliation: 'Tribhuvan University',
    location: 'Kathmandu, Nepal',
    period: '2022 – Present',
    statusNote: '8th semester examinations completed · Final result pending confirmation',
    pendingResult: true,
  },
  {
    id: 'neb-plus-two',
    degree: 'Higher Secondary Education (Computer Science)',
    institution: 'Nilkantha Higher Secondary School',
    affiliation: 'National Examinations Board (NEB)',
    location: 'Dhading, Nepal',
    period: '2019 – 2021',
    statusNote: 'Completed (+2 Computer Science stream)',
    pendingResult: false,
  },
]
