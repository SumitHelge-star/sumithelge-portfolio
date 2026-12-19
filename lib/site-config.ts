/**
 * Central configuration for the portfolio.
 * Edit this file to update personal details, links, skills and projects.
 * Values marked `TODO` are placeholders that still need your real information.
 */

export type SkillItem = {
  name: string
  /** Optional Simple Icons slug (https://simpleicons.org) for a technology logo. */
  icon?: string
}

export type SkillCategory = {
  id: string
  title: string
  description: string
  items: SkillItem[]
  span?: 'wide' | 'tall' | 'default'
}

export type Project = {
  slug: string
  name: string
  tagline: string
  description: string
  features: string[]
  planned?: string[]
  stack: string[]
  /** Leave empty until the repository is public. */
  githubUrl?: string
  /** Leave empty until a live demo is deployed. */
  demoUrl?: string
  featured?: boolean
}

export const siteConfig = {
  name: 'Sumit Pramod Helge',
  shortName: 'Sumit Helge',
  initials: 'SH',
  title: 'AI Engineer | GenAI Developer | Backend Developer',
  location: 'Pune, Maharashtra, India',
  availability: 'Open to internships, hackathons and collaborative opportunities',
  tagline:
    'Building intelligent systems that turn complex problems into practical solutions.',
  rotatingRoles: [
    'Generative AI Developer',
    'AI Agent Developer',
    'Backend Developer',
    'Computer Science Undergraduate',
  ],
  siteUrl: 'https://your-portfolio.vercel.app', // TODO: replace after deploying
  email: 'your.email@example.com', // TODO: replace with your email address
  /** Set to a path in /public (e.g. "/profile.jpg") once you add your photo. */
  photo: '' as string,
  /** Replace /public/resume.pdf with your actual resume (keep the same filename). */
  resumeUrl: '/resume.pdf',
  socials: {
    github: 'https://github.com/your-username', // TODO
    linkedin: 'https://www.linkedin.com/in/your-username', // TODO
    leetcode: 'https://leetcode.com/u/your-username', // TODO
    devpost: 'https://devpost.com/your-username', // TODO
  },
}

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const about = {
  paragraphs: [
    'I am a Computer Science undergraduate at IIIT Pune with a strong interest in Generative AI, Agentic AI, backend engineering and AI system design.',
    'I focus on building intelligent applications powered by Large Language Models, tool-using AI agents, retrieval-augmented generation and multi-agent architectures.',
    'My interests include developing reliable, scalable AI systems, integrating AI into real-world applications and exploring production-grade AI engineering practices.',
    'I enjoy solving challenging problems, participating in hackathons and continuously learning emerging technologies.',
  ],
  focusAreas: [
    'LLM applications',
    'Tool-using agents',
    'Retrieval-augmented generation',
    'Multi-agent systems',
    'Backend engineering',
  ],
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'genai',
    title: 'Generative AI & Agentic AI',
    description: 'Designing LLM-powered agents that reason, call tools and coordinate.',
    span: 'wide',
    items: [
      { name: 'Large Language Models' },
      { name: 'LangChain', icon: 'langchain' },
      { name: 'LangGraph', icon: 'langgraph' },
      { name: 'Agno AI' },
      { name: 'Google ADK', icon: 'google' },
      { name: 'Model Context Protocol', icon: 'model-context-protocol' },
      { name: 'Multi-Agent Systems' },
      { name: 'Tool Calling' },
      { name: 'Structured Outputs' },
      { name: 'Prompt Engineering' },
      { name: 'Agent Memory' },
      { name: 'Pydantic', icon: 'pydantic' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages for systems, data and the web.',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'C++', icon: 'cplusplus' },
      { name: 'SQL', icon: 'postgresql' },
      { name: 'JavaScript', icon: 'javascript' },
    ],
  },
  {
    id: 'retrieval',
    title: 'Retrieval & Search',
    description: 'Grounding models in the right context.',
    items: [
      { name: 'RAG' },
      { name: 'Embeddings' },
      { name: 'Semantic Search' },
      { name: 'Hybrid Search' },
      { name: 'Re-ranking' },
      { name: 'FAISS', icon: 'meta' },
      { name: 'pgvector', icon: 'postgresql' },
      { name: 'Vector Databases' },
      { name: 'Information Retrieval' },
    ],
  },
  {
    id: 'evaluation',
    title: 'AI Evaluation & Reliability',
    description: 'Measuring quality so AI systems can be trusted.',
    items: [
      { name: 'LLM-as-a-Judge' },
      { name: 'RAG Evaluation' },
      { name: 'Regression Testing' },
      { name: 'AI Guardrails' },
      { name: 'Recall@K' },
      { name: 'Mean Reciprocal Rank' },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Development',
    description: 'APIs, real-time services and interfaces around AI.',
    items: [
      { name: 'React.js', icon: 'react' },
      { name: 'Node.js', icon: 'nodedotjs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'REST APIs' },
      { name: 'JWT Auth', icon: 'jwt' },
      { name: 'Socket.IO', icon: 'socketdotio' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    description: 'Shipping and collaborating.',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'visual-studio-code' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Render', icon: 'render' },
      { name: 'Streamlit', icon: 'streamlit' },
    ],
  },
]

export const currentlyExploring = [
  'LLMOps',
  'AgentOps',
  'AI System Design',
  'AI Observability',
  'Inference Optimization',
  'Production AI Deployment',
]

export const projects: Project[] = [
  {
    slug: 'tpool',
    name: 'TPool',
    tagline: 'Intelligent Ride Pooling Platform',
    description:
      'A college-focused private ride-pooling platform designed to make transportation affordable, efficient and accessible.',
    features: [
      'Bike and car pooling',
      'Dynamic multi-stop routing',
      'Route compatibility matching',
      'Dynamic fare splitting',
      'Detour-aware pricing',
      'Driver earnings calculation',
      'Passenger booking management',
    ],
    planned: [
      'Live GPS tracking',
      'SOS and emergency assistance',
      'Route deviation alerts',
      'Driver and passenger verification',
      'Payment integration',
    ],
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'OpenRouteService', 'JWT'],
    githubUrl: '', // TODO
    demoUrl: '', // TODO
    featured: true,
  },
  {
    slug: 'ai-world-builder',
    name: 'AI World Builder',
    tagline: 'Agentic AI Simulation Platform',
    description:
      'An intelligent world simulation platform where users explore dynamically evolving environments, quests and AI-driven interactions.',
    features: [
      'AI-driven world simulation',
      'Dynamic quest generation',
      'Counterfactual scenarios',
      'World replay functionality',
      'Social relationship graphs',
      'AI orchestration',
      'Consequence tracking',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLAlchemy', 'SQLite'],
    githubUrl: '', // TODO
    demoUrl: '', // TODO
    featured: true,
  },
  {
    slug: 'krushisamadhan',
    name: 'KrushiSamadhan',
    tagline: 'Agricultural Marketplace',
    description:
      'A digital marketplace connecting farmers and buyers to improve agricultural produce distribution.',
    features: [
      'Farmer and buyer dashboards',
      'Agricultural produce listings',
      'Produce quality categorization',
      'Radius-based marketplace',
      'Order management',
      'Secure authentication',
      'Planned Generative AI integration',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    githubUrl: '', // TODO
    demoUrl: '', // TODO
  },
  {
    slug: 'vireo-audio',
    name: 'Vireo Audio',
    tagline: 'Customer Support Intelligence',
    description:
      'A customer support analytics solution that transforms support ticket data into actionable business insights.',
    features: [
      'Analysis of 12,500+ raw support records',
      'Duplicate ticket detection',
      'SLA breach analysis',
      'Agent performance leaderboard',
      'Weekly support digest',
      'Financial impact and ROI modeling',
      'Interactive analytics dashboard',
      '44 passing automated tests',
    ],
    stack: ['Python', 'Streamlit', 'Pandas', 'Data Analytics'],
    githubUrl: '', // TODO
    demoUrl: '', // TODO
  },
  {
    slug: 'student-erp',
    name: 'Centralized Student ERP',
    tagline: 'Institutional Management Portal',
    description:
      'A centralized student management platform designed to replace fragmented institutional management systems.',
    features: [
      'Role-based dashboards',
      'Centralized student profiles',
      'Academic record management',
      'Hostel occupancy management',
      'Fee and receipt management',
      'Administrative workflows',
    ],
    stack: ['React', 'SQL'],
    githubUrl: '', // TODO
    demoUrl: '', // TODO
  },
]

export const stats = [
  { value: 300, suffix: '+', decimals: 0, label: 'LeetCode problems solved' },
  { value: 99.45, suffix: '+', decimals: 2, label: 'Percentile in MHT-CET' },
  { value: 97.8, suffix: '', decimals: 1, label: 'Percentile in JEE Main' },
]

export const achievements = [
  {
    title: 'JEE Advanced Qualified',
    description: 'Qualified one of India’s most competitive engineering entrance examinations.',
  },
  {
    title: 'Smart India Hackathon',
    description: 'Project experience building a solution for the Smart India Hackathon.',
  },
  {
    title: 'National & International Hackathons',
    description: 'Participated in hackathons, building working prototypes under time pressure.',
  },
  {
    title: 'Full-Stack & AI Applications',
    description: 'Hands-on experience shipping full-stack and AI-powered applications end to end.',
  },
]

export const education = {
  institute: 'Indian Institute of Information Technology, Pune',
  shortName: 'IIIT Pune',
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  duration: 'Aug 2024 – May 2028 (Expected)',
  coursework: [
    'Data Structures and Algorithms',
    'Artificial Intelligence',
    'Machine Learning',
    'Database Management Systems',
    'Operating Systems',
    'Computer Networks',
    'Software Engineering',
    'Object-Oriented Programming',
  ],
}

export const codingProfiles = [
  {
    name: 'GitHub',
    icon: 'github',
    description: 'Source code, experiments and open-source work.',
    url: siteConfig.socials.github,
  },
  {
    name: 'LeetCode',
    icon: 'leetcode',
    description: '300+ problems solved across data structures and algorithms.',
    url: siteConfig.socials.leetcode,
  },
  {
    name: 'LinkedIn',
    icon: 'linkedin',
    description: 'Professional profile, updates and network.',
    url: siteConfig.socials.linkedin,
  },
  {
    name: 'Devpost',
    icon: 'devpost',
    description: 'Hackathon submissions and project write-ups.',
    url: siteConfig.socials.devpost,
  },
]
