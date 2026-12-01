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
  { type: 'build', text: 'fintrack — personal finance + group splits deployed on Render & Neon with automated APK CI/CD' },
  { type: 'learn', text: 'DSA in C++ — rebuilding core data structures from scratch to actually understand how they work' },
  { type: 'workflow', text: 'Using AI (Claude, Antigravity) to build faster, while owning system design, security, and debugging' },
]

export const projects = [
  {
    id: 'fintrack',
    name: 'FinTrack',
    year: '2026',
    period: 'June — Present',
    tagline: 'Personal finance and group expense-splitting mobile platform',
    description:
      'Built a full-stack mobile finance app across 14 relational Prisma models (accounts, budgets, transactions, group splits, settlements, and notifications) backed by Neon PostgreSQL and deployed on Render.',
    highlights: [
      'Implemented JWT authentication with refresh-token rotation, grace-window concurrency handling, and scheduled stale-token cleanup.',
      'Hardened Express APIs with bcryptjs hashing, expo-secure-store, Helmet, rate limiting, and Zod schema validation.',
      'Engineered an automated GitHub Actions CI/CD pipeline to build signed release Android APKs (arm64-v8a) and a custom in-app OTA APK updater with cached release polling.',
    ],
    stack: ['React Native', 'Expo', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Zod'],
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
      'Built an ERP for the Odoo Hackathon 2026 (Virtual Round) in a single 8-hour sprint. Out of 3 problem statements, I chose this one because the core challenge was preventing resource double-booking at the database level rather than relying only on application logic.',
    highlights: [
      'Used PostgreSQL GIST exclusion constraints to mathematically block double-bookings at the database level.',
      'Built strict role-based access control directly into the Express and Prisma backend.',
      'Developed a component-driven React UI using Vite, Zustand, and custom slide-over navigation.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'JWT'],
    github: 'https://github.com/KrunalKadtan/Odoo-Hackathon---2026',
    demo: null,
    featured: true,
  },
  {
    id: 'neighborhood-watch',
    name: 'Neighborhood Watch Alert',
    year: '2026',
    period: 'Oct',
    tagline: 'Cross-platform safety reporting app backed by a 3-tier AWS architecture',
    description:
      'Built a Flutter mobile client and Express.js REST API for logging, filtering, and tracking neighborhood incidents — designed for zero-code switching between local SQLite and production AWS RDS MySQL.',
    highlights: [
      'Architected a 3-tier AWS backend behind an Application Load Balancer (/api/health target checks), Amazon EC2 launch templates with systemd, and private RDS MySQL 8.0 isolated via VPC Security Groups.',
      'Integrated AWS Secrets Manager for runtime database credential retrieval with automatic local SQLite fallback.',
      'Implemented JWT authentication and resilient HTTP 502 ALB gateway error interception in the Flutter Provider client.',
    ],
    stack: ['Flutter', 'Dart', 'Node.js', 'Express', 'AWS (EC2, ALB, RDS, Secrets Manager)', 'MySQL'],
    github: null,
    demo: null,
    featured: true,
  },
  {
    id: 'chess',
    name: 'Chess Game',
    year: '2024',
    period: 'Jan',
    tagline: 'Two-player terminal chess engine built in pure C',
    description:
      'Built a 1,150+ line terminal chess engine independently without tutorials to master modular state management and rule validation in C.',
    highlights: [
      'Implemented algebraic coordinate mapping (A–H, 1–8), dynamic ASCII board rendering, and sanitized turn-based input handling.',
      'Wrote full move and path-blocking validation across all piece types, preventing illegal jumps and friendly captures.',
      'Engineered real-time Check and Checkmate detection across horizontal, vertical, diagonal, knight, and pawn attack vectors.',
    ],
    stack: ['C'],
    github: 'https://github.com/KrunalKadtan/Chess',
    demo: null,
    featured: false,
  },
]

export const skills = {
  Languages: ['JavaScript', 'TypeScript', 'C', 'C++', 'Python', 'Dart', 'SQL'],
  Backend: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'Prisma ORM', 'Sequelize ORM', 'Zod'],
  'Frontend & Mobile': ['React', 'Angular 21', 'React Native', 'Expo', 'Flutter', 'Tailwind CSS', 'Zustand'],
  Databases: ['PostgreSQL', 'MySQL', 'MariaDB', 'MongoDB', 'SQLite'],
  'Cloud & DevOps': ['AWS (EC2, ALB, RDS, Secrets Manager, VPC, IAM)', 'GitHub Actions', 'Docker', 'Render'],
  Tools: ['Git', 'GitHub', 'Postman', "Google's Antigravity", 'VS Code'],
}

export const experience = {
  role: 'Full Stack Developer Intern',
  company: 'AverIQA Solutions',
  period: 'April 2026 — July 2026',
  description:
    'Developed SmartCare, a multi-tenant SaaS hospital management platform. Designed authentication and wired all 5 role portals (Clinic Admin, Doctor, Reception, Pharmacy, Patient) end-to-end with owner-only clinic control, scoped admin delegation, cross-clinic doctor scheduling, and the complete consultation-to-pharmacy partial fulfillment workflow.',
  stack: ['Angular 21', 'Node.js', 'Express.js', 'Sequelize ORM', 'MariaDB'],
}

export const education = {
  school: 'G H Patel College of Engineering & Technology — CVM University',
  degree: 'B.Tech in Computer Science & Engineering (IoT), Minor in Robotics',
  location: 'Anand, Gujarat',
  period: '2023 — 2027',
  cgpa: '9.10',
}
