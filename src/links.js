// Contact links used across the site. Change them here and every page follows.
export const EMAIL = 'stavya.palassery@gmail.com'
export const GITHUB_URL = 'https://github.com/antiqstav'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/stavya-palassery-74249b291'
export const RESUME_URL = '/Stavya-Palassery-Resume.pdf' // served from public/

// Awards and leadership, shown on the home page and the About page.
export const RECOGNITION = [
  { value: '1st', label: 'Texas TSA 2024–25, Software Development' },
  { value: '4th', label: 'Texas TSA 2025–26, Software Development' },
  { value: '3rd', label: 'KTHack 2025' },
]

// Experience and leadership highlights, mirrored from the résumé.
export const EXPERIENCE = [
  {
    role: 'Technology Intern',
    org: 'Zentech Incorporated',
    period: '2025',
    kind: 'Internship',
    summary: 'Migrated hundreds of GB of employee data to Azure Blob Storage and deployed ~20 Docker environments for self-service access.',
  },
  {
    role: 'Vision Subteam Lead',
    org: 'FRC Robotics Programming Team',
    period: '2025–2026',
    kind: 'Leadership',
    summary: 'Led programmers developing neural-network computer vision to detect game pieces and track robot position in real time.',
  },
  {
    role: 'President',
    org: 'Computer Science Club',
    period: '2025–2026',
    kind: 'Leadership',
    summary: 'Founded the ACSL competitive programming team (4 national finalists) and led participation to 3rd Place at KTHack 2025.',
  },
  {
    role: 'Eagle Scout (Bronze Palms)',
    org: 'BSA Scouts',
    period: '2019–2026',
    kind: 'Leadership',
    summary: 'Assistant Senior Patrol Leader, Patrol Leader, and Historian; inducted into the Order of the Arrow.',
  },
]

// Grouped technical skills for fast scanning.
export const SKILL_GROUPS = [
  { label: 'Languages', items: ['Python', 'Java', 'C++', 'TypeScript', 'JavaScript', 'C'] },
  { label: 'Frameworks & ML', items: ['React', 'FastAPI', 'Flask', 'Electron', 'scikit-learn', 'OpenAI Whisper'] },
  { label: 'Systems, Data & Cloud', items: ['AWS', 'Microsoft Azure', 'CompTIA Network+', 'Docker', 'PostgreSQL / pgvector', 'CMake'] },
]

// Wall Street-style ticker tape items shown below the terminal header.
export const TICKER_ITEMS = [
  { sym: '$STAV', detail: "USC CS '30", badge: 'OPEN · SUMMER 2027', tone: 'up' },
  { sym: 'HFT', detail: 'JAVA ORDER BOOK', badge: '39K MSG/S', tone: 'up' },
  { sym: 'TAVS', detail: 'C++20 + X86-64 JIT', badge: 'FIXED-POINT DEC', tone: 'gold' },
  { sym: 'NTRA', detail: 'LOCAL AI STUDY APP', badge: 'FASTAPI · PGVECTOR', tone: 'info' },
  { sym: 'ZENTECH', detail: 'TECH INTERN', badge: 'AZURE · 20 DOCKER ENVS', tone: 'up' },
  { sym: 'TSA', detail: 'TEXAS SOFTWARE DEV', badge: '1ST PLACE', tone: 'gold' },
  { sym: 'CERTS', detail: 'CLOUD & NET', badge: 'AWS · AZURE · NETWORK+', tone: 'up' },
]
