export interface SiteConfig {
  brandName: string;
  fullName: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  resumePdfUrl: string;
  githubUrl: string;
  linkedinUrl: string;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'Harshitha.',
  fullName: 'Sai Harshitha M',
  role: 'Software Development Engineer',
  location: 'Hyderabad, India',
  email: 'saiharshithamandapalli@gmail.com',
  phone: '+91-7672044351',
  resumePdfUrl: '',
  githubUrl: '',
  linkedinUrl: '',
};

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export interface HeroMetric {
  label: string;
  value: string;
}

export const HERO_SUMMARY: HeroMetric[] = [
  { label: 'CURRENT ROLE', value: 'SDE @ Snaphomz' },
  { label: 'EVAL ACCURACY', value: '66% → 100%' },
  { label: 'CORE STACK', value: 'Python · FastAPI · React' },
  { label: 'BASED IN', value: 'Hyderabad, India' },
];

export interface FocusArea {
  index: string;
  title: string;
  description: string;
}

export const FOCUS_AREAS: FocusArea[] = [
  {
    index: '01',
    title: 'Backend Engineering',
    description: 'Resilient Python/FastAPI and Node.js services with clean REST API contracts.',
  },
  {
    index: '02',
    title: 'AI Agents & LLM Workflows',
    description: 'Multi-turn reasoning, deterministic rule layers, typed tool calling, and evals.',
  },
  {
    index: '03',
    title: 'Modular Service Design',
    description: 'Decoupling heavy application logic into focused, maintainable backend services.',
  },
  {
    index: '04',
    title: 'Full-Stack Development',
    description: 'Connecting React and Next.js interfaces with reliable APIs and relational data.',
  },
  {
    index: '05',
    title: 'Reliable Execution',
    description: 'Idempotent, failure-recoverable background workflows on PostgreSQL and AWS.',
  },
];

export interface EducationInfo {
  degree: string;
  institution: string;
  period: string;
  grade: string;
}

export const EDUCATION: EducationInfo = {
  degree: 'B.Tech in Computer Science and Engineering',
  institution: "Vignan's Institute of Information Technology",
  period: 'Nov 2021 – May 2025',
  grade: 'CGPA: 9.01 / 10',
};

export interface ExperienceItem {
  id: string;
  company: string;
  badge?: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  stack: string[];
  contributions: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-snaphomz',
    company: 'Snaphomz',
    badge: 'Current',
    role: 'Software Development Engineer',
    period: 'August 2026 – Present',
    location: 'Hyderabad, India',
    summary:
      'Building AI-powered property intelligence features, modular Python/FastAPI backend services, and reliable conversational workflows.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'AWS', 'Next.js', 'Claude', 'GPT-4o', 'Gemini'],
    contributions: [
      'Built multimodal AI property insight workflows combining structured records and image analysis into grounded summaries and Q&A.',
      'Improved multi-turn conversational agent evaluation accuracy from 66% to 100% through typed tool schemas, validation, and context tuning.',
      'Decoupled heavy logic out of frontend routes into modular Python/FastAPI services with idempotent workflow execution and service parity.',
      'Automated inbound lead verification, account provisioning, and routing via webhook integrations for 20+ customers.',
    ],
  },
  {
    id: 'exp-inncircles',
    company: 'Inncircles Technologies Pvt. Ltd.',
    role: 'Software Engineer',
    period: 'May 2025 – June 2026',
    location: 'Hyderabad, India',
    summary:
      'Delivered full-stack product features, REST APIs, database optimizations, and LLM-assisted QA automation.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'GPT-4o'],
    contributions: [
      'Built full-stack features with React.js, Node.js, Express.js, and MongoDB alongside 30+ REST API integrations.',
      'Automated test case generation using GPT-4o, cutting manual QA effort by ~80%.',
      'Optimized MongoDB queries and backend workflows, improving overall performance by ~20%.',
    ],
  },
];

export type ProjectDiagramId = 'snappy' | 'property-intel' | 'rent-vs-buy' | 'lead-pipeline';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: ProjectDiagramId;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  results?: ProjectMetric[];
  highlights: string[];
  stack: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'snappy',
    label: '01 // Conversational AI',
    title: 'Conversational Property Discovery Assistant',
    subtitle: 'Multi-turn search with deterministic guardrails and verified tool execution',
    description:
      'Enables natural-language property search with contextual follow-ups, location disambiguation, and verified actions.',
    results: [
      { label: 'Eval Accuracy', value: '66% → 100%' },
      { label: 'Reliability', value: 'Idempotent Workflows' },
    ],
    highlights: [
      'Combined deterministic business rules with typed LLM tool schemas for predictable responses.',
      'Added input validation and post-execution checks before committing user actions.',
      'Tuned multi-turn context handling across an automated evaluation suite to reach 100%.',
    ],
    stack: ['Python', 'FastAPI', 'LLMs', 'PostgreSQL', 'AWS'],
  },
  {
    id: 'property-intel',
    label: '02 // Multimodal AI',
    title: 'Property Intelligence & Grounded Insights',
    subtitle: 'Synthesizing structured records and visual evidence into verifiable summaries',
    description:
      'Aggregates property records and visual media into concise highlights, watch-outs, and page-aware Q&A.',
    results: [
      { label: 'Service Design', value: 'Decoupled API' },
      { label: 'Modalities', value: 'Structured + Vision' },
    ],
    highlights: [
      'Moved heavy AI workflows from monolithic frontend routes into dedicated FastAPI services.',
      'Paired vision classification with structured data extraction across Claude, Gemini, and GPT-4o.',
      'Enforced strict output schemas so insights stay grounded in source records.',
    ],
    stack: ['Python', 'FastAPI', 'Next.js', 'React', 'Claude', 'Gemini', 'GPT-4o'],
  },
  {
    id: 'rent-vs-buy',
    label: '03 // Financial Tooling',
    title: 'Interactive Financial Comparison Assistant',
    subtitle: 'Page-aware AI reasoning backed by deterministic math tools',
    description:
      'Helps users evaluate housing scenarios using live page parameters, exact financial calculations, and interactive 3D UI.',
    highlights: [
      'Separated conversational orchestration from deterministic math functions to avoid calculation drift.',
      'Injected live page context for natural scenario follow-ups and verified UI updates.',
      'Integrated a custom interactive 3D mascot modeled in Blender.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Claude', 'Gemini', 'GPT-4o', 'Blender'],
  },
  {
    id: 'lead-pipeline',
    label: '04 // Event Automation',
    title: 'Automated Lead Onboarding Pipeline',
    subtitle: 'Webhook-driven lead validation, account setup, and routing',
    description:
      'Connects inbound lead capture forms with backend provisioning to onboard prospective customers with zero manual delay.',
    results: [
      { label: 'Onboarded', value: '20+ Customers' },
      { label: 'Trigger', value: 'Webhook Events' },
    ],
    highlights: [
      'Built idempotent webhook handlers to validate payloads and provision user accounts automatically.',
      'Initialized preference-based property lists during onboarding.',
      'Automated welcome notifications and team assignment routing.',
    ],
    stack: ['Webhooks', 'CRM APIs', 'FastAPI', 'REST APIs'],
  },
];

export type SkillCategoryKey =
  | 'All'
  | 'Programming'
  | 'Backend'
  | 'Frontend'
  | 'Databases'
  | 'AI'
  | 'Cloud'
  | 'Tools';

export const SKILL_FILTERS: SkillCategoryKey[] = [
  'All',
  'Programming',
  'Backend',
  'Frontend',
  'Databases',
  'AI',
  'Cloud',
  'Tools',
];

export interface SkillCategory {
  key: Exclude<SkillCategoryKey, 'All'>;
  title: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    key: 'Programming',
    title: 'Programming',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    key: 'Backend',
    title: 'Backend',
    items: ['FastAPI', 'Node.js', 'NestJS', 'Express.js', 'REST APIs'],
  },
  {
    key: 'Frontend',
    title: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS'],
  },
  {
    key: 'Databases',
    title: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'],
  },
  {
    key: 'AI',
    title: 'AI',
    items: [
      'Agent Orchestration',
      'LLM Integration',
      'Tool Calling',
      'Claude',
      'GPT-4o',
      'Gemini',
    ],
  },
  {
    key: 'Cloud',
    title: 'Cloud',
    items: ['AWS', 'EC2', 'S3', 'Lambda', 'ECS', 'SQS', 'DBOS', 'Docker'],
  },
  {
    key: 'Tools',
    title: 'Tools',
    items: ['Git', 'GitHub Actions', 'Postman', 'Playwright'],
  },
];

export interface AchievementItem {
  metric: string;
  title: string;
  description: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    metric: '450+',
    title: 'LeetCode Problems Solved',
    description:
      'Consistent problem solving across data structures, dynamic programming, graphs, and algorithms.',
  },
  {
    metric: '3-Star',
    title: 'CodeChef Competitive Rating',
    description:
      'Earned 3-star rating in timed algorithmic contests focused on optimal time and space complexity.',
  },
  {
    metric: '4x Certified',
    title: 'HackerRank Verified Skills',
    description: 'Certified across Java, JavaScript, SQL, and Problem Solving.',
  },
];
