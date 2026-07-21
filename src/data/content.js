export const profile = {
  name: 'Krunal Kadtan',
  role: 'Software Developer',
  location: 'Surat, Gujarat, India',
  tagline: 'I build things I can fully explain, and document the decisions behind them.',
  email: 'krunalkadtan19@gmail.com',
  github: 'https://github.com/KrunalKadtan',
  linkedin: 'https://www.linkedin.com/in/krunal-kadtan-77b6861b7/',
}

export const currentLog = [
  { type: 'build', text: 'fintrack — personal finance + group splits, shipping to Railway' },
  { type: 'learn', text: 'DSA in C++ — rebuilding core data structures from scratch to actually understand how they work' },
  { type: 'workflow', text: 'Using AI (Claude, Antigravity) to build faster, but making sure I can still engineer the whole system without it' },
]

export const projects = [
  {
    id: 'fintrack',
    name: 'fintrack',
    year: '2026',
    period: 'June — Present',
    tagline: 'Personal finance and group expense splitting platform',
    description: 'Currently building. Expected launch: August 2026.',
    highlights: [],
    stack: ['React Native', 'Expo', 'Node.js', 'PostgreSQL', 'Prisma'],
    github: null,
    demo: null,
    featured: true,
  },
  {
    id: 'assetflow',
    name: 'AssetFlow',
    year: '2026',
    period: 'Aug',
    tagline: 'Asset & resource management system',
    description:
      'Built an ERP for the Odoo Hackathon 2026 (Virtual Round) in a single 8-hour sprint using Antigravity AI. Out of 3 problem statements, I chose this one because the core challenge was figuring out how to prevent double-booking at the database level, rather than just relying on application logic.',
    highlights: [
      'Used PostgreSQL GIST exclusion constraints to physically block double-bookings at the database level.',
      'Built role-based access control directly into the Express and Prisma backend.',
      'Built the frontend in React using Zustand for state management and custom slide-over navigation.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'JWT'],
    github: 'https://github.com/KrunalKadtan/Odoo-Hackathon---2026',
    demo: null,
    featured: true,
  },
  {
    id: 'echowalker',
    name: 'EchoWalker',
    year: '2026',
    period: 'Jan — Mar',
    tagline: 'A maze game with zero visual output — navigated entirely through 3D spatial audio',
    image: 'echowalker.png',
    description:
      'A browser maze game with no graphics. You navigate purely using 3D spatial audio. I built this to challenge myself with procedural generation and to see what an audio-only interface would actually take to build.',
    highlights: [
      'Used the Web Audio API (PannerNode) to create directional 3D sound.',
      'Wrote a custom raycasting engine for sonar echolocation, calculating echo delay based on distance.',
      'Generated the mazes procedurally with recursive backtracking, and used BFS pathfinding for the monster AI.',
    ],
    stack: ['JavaScript', 'Web Audio API'],
    github: 'https://github.com/KrunalKadtan/echowalker',
    demo: 'https://krunalkadtan.github.io/EchoWalker/',
    featured: true,
  },
  {
    id: 'banking-system',
    name: 'Banking Transaction System',
    year: '2026',
    period: 'Feb — Mar',
    tagline: 'Backend REST API for core banking operations',
    description:
      'I built this to actually understand authentication and how to model financial data correctly. It handles user registration, login, and transactions with a strict schema.',
    highlights: [
      'Handled authentication using JWTs stored in HTTP-only cookies.',
      'Wrote strict Mongoose schemas with field-level validation to prevent bad data.',
      'Secured protected API routes using custom Express middleware.',
    ],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
    github: 'https://github.com/KrunalKadtan/Banking-Transaction-System',
    demo: null,
    featured: false,
  },
  {
    id: 'chess',
    name: 'Chess Game',
    year: '2024',
    period: 'Jan',
    tagline: 'Two-player terminal chess built from scratch',
    description:
      'I built this entirely on my own, without tutorials, to prove I could handle complex state management in C. It is the project I am most proud of because I can defend every single line of code.',
    highlights: [
      'Wrote full move validation for every piece, including checking if paths are blocked.',
      'Implemented check and checkmate detection algorithms.',
      'Built a dynamic terminal UI that updates the board after every turn.',
    ],
    stack: ['C'],
    github: 'https://github.com/KrunalKadtan/Chess',
    demo: null,
    featured: false,
  },
]

export const skills = {
  Languages: ['C', 'C++', 'JavaScript', 'Python', 'Java'],
  Backend: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'Sequelize ORM', 'Prisma ORM'],
  Frontend: ['React', 'Angular 21', 'React Native', 'HTML', 'CSS'],
  Databases: ['PostgreSQL', 'MongoDB', 'MariaDB'],
  Tools: ['Git', 'GitHub', 'Postman', 'VS Code', 'Docker (learning)'],
}

export const experience = {
  role: 'Software Developer Intern',
  company: 'AverIQA Solutions',
  period: 'April 2026 — July 2026',
  description:
    'Worked on SmartCare, a SaaS hospital management platform. I fixed the authentication flows and connected all 5 user portals (Admin, Doctor, Reception, Pharmacy, Patient) from frontend to backend. I built the role-based access control and the entire consultation workflow: from booking the appointment and taking vitals, to writing structured prescriptions and managing pharmacy dispensing.',
  stack: ['Angular 21', 'Node.js', 'Express.js', 'Sequelize ORM', 'MariaDB'],
}

export const education = {
  school: 'G H Patel College of Engineering & Technology — CVM University',
  degree: 'B.Tech in Computer Science & Engineering (IoT), Minor in Robotics',
  location: 'Anand, Gujarat',
  period: '2023 — 2027',
  cgpa: '9.14',
}
