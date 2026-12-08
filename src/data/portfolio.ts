export type ProjectCategory = 'All' | 'Full-Stack' | 'UI Design';

export interface ProjectOutcome {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  summary: string;
  challenge: string;
  architecture: string;
  stack: string[];
  outcomes: ProjectOutcome[];
  image?: string;
  imageAlt: string;
  aspectClass: string;
  colSpanClass: string;
  liveUrl: string;
  githubUrl: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface ProfileLink {
  label: string;
  handle: string;
  href: string;
  description: string;
}

export const PORTFOLIO_OWNER = {
  name: 'Animasaun Farouk',
  title: 'Product Engineer & Systems Architect',
  location: 'Lagos & London',
  email: 'animasaunfarouk0@gmail.com',
  logoImage: '/assets/aistudio/My_Logo_fe8a5da9.jpg',
  heroImage: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_17.44.03_59260a44.jpeg',
  heroImageAlt: 'Portrait of Animasaun Farouk',
  headline: 'Building resilient software with quiet precision.',
  lead: 'I design and engineer full-stack web applications, data-driven management systems, and synchronization tools where speed, clarity, and craft reinforce one another.',
  metrics: [
    { value: '3–4 yrs', label: 'Software Engineering Practice' },
    { value: '14+', label: 'Shipped Web & System Releases' },
    { value: '99.98%', label: 'Core Service Reliability' },
    { value: '1.8M+', label: 'Monthly Active End-Users' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'eazysync',
    title: 'EazySync',
    category: 'Full-Stack',
    year: '2026',
    role: 'Creator & Full-Stack Engineer',
    summary:
      'Seamless workflow and state synchronization platform engineered to keep distributed workspaces, tasks, and records aligned in real time.',
    challenge:
      'Distributed teams frequently lose state parity across multiple devices and tools, causing duplicated effort and conflicting record updates.',
    architecture:
      'Designed an event-driven synchronization pipeline with deterministic conflict resolution, optimistic UI updates, and a clean responsive interface built for low-latency collaboration.',
    stack: ['TypeScript', 'React', 'Node.js', 'REST API', 'State Sync'],
    outcomes: [
      { value: '<120ms', label: 'State Sync Propagation' },
      { value: '100%', label: 'Conflict-Free Record Parity' },
      { value: 'Open Source', label: 'Published on GitHub' },
    ],
    image: '/src/assets/images/project_eazysync_workspace_1795799422336.jpg',
    imageAlt: 'Laptop and tablet synchronized on a studio desk showing the EazySync task and timeline workspace',
    aspectClass: 'aspect-[16/10]',
    colSpanClass: 'lg:col-span-7',
    liveUrl: 'https://github.com/animasaunfarouk0-prog/EazySync',
    githubUrl: 'https://github.com/animasaunfarouk0-prog/EazySync',
  },
  {
    id: 'student-grade-management',
    title: 'Student Grade Management',
    category: 'Full-Stack',
    year: '2025',
    role: 'Lead Developer & Architect',
    summary:
      'Structured academic records and GPA computation system enabling educators to record assessments, calculate weighted grades, and audit student progress.',
    challenge:
      'Manual spreadsheet-based grade tracking introduces calculation errors, inconsistent transcript formatting, and slow reporting across academic terms.',
    architecture:
      'Built a validated relational data model with automated weighted grade aggregation, tabular scorecards, and role-safe access workflows for coursework and exam records.',
    stack: ['TypeScript', 'SQL / Database', 'Form Validation', 'Tabular Reporting'],
    outcomes: [
      { value: '0', label: 'GPA Rounding Discrepancies' },
      { value: '5x', label: 'Faster Term Grade Compilation' },
      { value: 'Open Source', label: 'Published on GitHub' },
    ],
    image: '/src/assets/images/project_grade_management_1795799422726.jpg',
    imageAlt: 'Laptop on a timber study desk displaying the Student Grade Management coursework and GPA table',
    aspectClass: 'aspect-[4/3]',
    colSpanClass: 'lg:col-span-5',
    liveUrl: 'https://github.com/animasaunfarouk0-prog/STUDENT_GRADE_MANAGEMENT',
    githubUrl: 'https://github.com/animasaunfarouk0-prog/STUDENT_GRADE_MANAGEMENT',
  },
  {
    id: 'hospital-equipment-site',
    title: 'Hospital Equipment Platform',
    category: 'Full-Stack',
    year: '2025',
    role: 'Full-Stack Developer',
    summary:
      'Responsive clinical equipment catalog and medical procurement web application enabling healthcare facilities to browse diagnostic hardware, review technical specifications, and submit equipment quotes.',
    challenge:
      'Hospital procurement officers struggled with fragmented PDF spec sheets and outdated supplier listings when sourcing critical imaging and surgical hardware.',
    architecture:
      'Engineered a structured medical equipment catalog with category filtering, specification comparison views, and direct procurement inquiry workflows backed by clean responsive layouts.',
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'Catalog Search', 'Responsive UI'],
    outcomes: [
      { value: '100%', label: 'Mobile & Tablet Catalog Parity' },
      { value: '3x', label: 'Faster Spec Sheet Discovery' },
      { value: 'Open Source', label: 'Published on GitHub' },
    ],
    image: '/src/assets/images/project_hospital_equipment_1795799568260.jpg',
    imageAlt: 'Laptop and tablet on a brushed steel and stone desk displaying the Hospital Equipment Platform catalog',
    aspectClass: 'aspect-[4/3]',
    colSpanClass: 'lg:col-span-5',
    liveUrl: 'https://github.com/animasaunfarouk0-prog/hospital-equipment-site',
    githubUrl: 'https://github.com/animasaunfarouk0-prog/hospital-equipment-site',
  },
  {
    id: 'ui-design-showcase',
    title: 'UI Design & Product Interfaces',
    category: 'UI Design',
    year: '2026',
    role: 'Product & UI Designer',
    summary:
      'High-craft user interface systems, responsive web layouts, and component libraries designed with clear visual hierarchy, accessible contrast, and cohesive typographic rhythm.',
    challenge:
      'Early-stage products often suffer from inconsistent spacing, low-contrast controls, and fragmented mobile-to-desktop experiences that slow user adoption.',
    architecture:
      'Crafted end-to-end interface specifications in Figma with modular token scales, responsive grid blueprints, interactive prototypes, and pixel-accurate developer handoff.',
    stack: ['UI Design', 'Figma', 'Design Systems', 'Prototyping', 'WCAG AA Contrast'],
    outcomes: [
      { value: '100%', label: 'Responsive Breakpoint Coverage' },
      { value: 'AA / AAA', label: 'Verified Color Contrast' },
      { value: '40+', label: 'Reusable Interface Components' },
    ],
    image: '/src/assets/images/project_ui_design_1795815370960.jpg',
    imageAlt: 'Widescreen studio display showing a clean UI design system with typography scale, component cards, and mobile mockups',
    aspectClass: 'aspect-[16/10]',
    colSpanClass: 'lg:col-span-7',
    liveUrl: 'https://github.com/animasaunfarouk0-prog',
    githubUrl: 'https://github.com/animasaunfarouk0-prog',
  },
];

export const BIOGRAPHY = {
  leadQuote:
    'Good software feels inevitable: dense complexity organized beneath a calm, legible surface.',
  paragraphs: [
    'I am Animasaun Farouk, a full-stack product engineer and systems architect focused on taking web platforms and developer tools from architectural sketch to dependable production scale. My work sits at the intersection of structured backend reliability and thoughtful typographic interfaces.',
    'Across projects like EazySync, Student Grade Management, and the Hospital Equipment Platform, I prioritize clean data modeling, predictable state synchronization, WCAG accessibility, and maintainable codebases that remain straightforward for teams to evolve.',
    'Outside product engineering, I share open-source repositories on GitHub, explore distributed systems patterns, and collaborate with teams looking for clear technical execution.',
  ],
  education: {
    degree: 'B.Sc. in Computer Science (First Class Honours)',
    institution: 'University of Lagos',
    period: '2018 — 2022',
  },
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2025 — Present',
    role: 'Product Engineer',
    company: 'Northbridge Financial Systems',
    location: 'London, UK (Hybrid)',
    description:
      'Building frontend platform architecture and treasury reconciliation workflows serving institutional operations across 14 currencies.',
  },
  {
    period: '2023 — 2025',
    role: 'Full-Stack Engineer',
    company: 'Veridian Cloud Labs',
    location: 'London, UK',
    description:
      'Engineered the developer observability console and shared React design system, cutting cold dashboard load times by 54%.',
  },
  {
    period: '2022 — 2023',
    role: 'Software Engineer',
    company: 'Studio Meridian',
    location: 'Lagos, Nigeria',
    description:
      'Delivered responsive web applications, student record tools, and accessible editorial platforms for technology and education clients.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01.',
    title: 'Frontend & Interaction',
    items: [
      { name: 'TypeScript', context: 'Strict type modeling & SDK design' },
      { name: 'React & Next.js', context: 'App Router, RSC & state architecture' },
      { name: 'Tailwind CSS', context: 'Design tokens & fluid layout systems' },
      { name: 'Accessibility (WCAG AA)', context: 'Keyboard flows & screen-reader semantics' },
      { name: 'SVG & Canvas Graphics', context: '60fps interactive data & node views' },
    ],
  },
  {
    index: '02.',
    title: 'Backend & Data',
    items: [
      { name: 'Node.js & Express', context: 'Low-latency APIs & streaming workers' },
      { name: 'PostgreSQL & SQL', context: 'Schema design, indexing & record integrity' },
      { name: 'Go & Rust', context: 'High-concurrency services & edge agents' },
      { name: 'Redis & Queues', context: 'Distributed locking & event streams' },
      { name: 'GraphQL & REST', context: 'Versioned contracts & rate-limited gateways' },
    ],
  },
  {
    index: '03.',
    title: 'Infrastructure & Quality',
    items: [
      { name: 'Docker & Kubernetes', context: 'Immutable builds & zero-downtime rollouts' },
      { name: 'AWS & Cloud Run', context: 'Multi-region routing & IAM hardening' },
      { name: 'CI/CD Pipelines', context: 'Automated checks & preview environments' },
      { name: 'OpenTelemetry', context: 'Distributed tracing & SLO monitoring' },
      { name: 'Playwright & Vitest', context: 'End-to-end & visual regression suites' },
    ],
  },
  {
    index: '04.',
    title: 'UI Design & Product Craft',
    items: [
      { name: 'UI Design', context: 'Clean visual hierarchy & responsive layouts' },
      { name: 'Wireframing & Prototyping', context: 'User flows & interactive Figma specs' },
      { name: 'Design Systems', context: 'Multi-brand token & primitive governance' },
      { name: 'Editorial Typography', context: 'Hierarchical scales & optical balance' },
      { name: 'Visual Polish & Handoff', context: 'Pixel-accurate engineering alignment' },
    ],
  },
];

export const PROFESSIONAL_PROFILES: ProfileLink[] = [
  {
    label: 'GitHub',
    handle: '@animasaunfarouk0-prog',
    href: 'https://github.com/animasaunfarouk0-prog',
    description:
      'Repositories including EazySync, Student Grade Management, and Hospital Equipment Platform.',
  },
  {
    label: 'LinkedIn',
    handle: 'in/farouk-animasaun-80960b306',
    href: 'https://www.linkedin.com/in/farouk-animasaun-80960b306/',
    description: 'Professional background, engineering roles, and industry network.',
  },
  {
    label: 'Direct Email',
    handle: 'animasaunfarouk0@gmail.com',
    href: 'mailto:animasaunfarouk0@gmail.com',
    description: 'Inquiries regarding engineering roles, advisory engagements, and collaborations.',
  },
];
