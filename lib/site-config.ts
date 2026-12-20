/**
 * Central configuration for the portfolio.
 * Edit this file to update personal details, links, skills and projects.
 * Values marked `TODO` are placeholders that still need your real information.
 */

export type SkillItem = {
  name: string
  /** Optional icon file name in /public/icons for a technology logo. */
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
  title: 'AI Engineer | Backend Developer | LLM Agents & Retrieval Systems',
  location: 'Pune, Maharashtra, India',
  availability: 'Open to internships, hackathons and collaborative opportunities',
  tagline:
    'Building tool-using LLM agents and retrieval systems in Python, with a focus on evaluation, reliability and production deployment.',
  rotatingRoles: [
    'AI Agent Developer',
    'AI System Designer',
    'Backend Engineer',
    'Retrieval Systems Builder',
  ],
  siteUrl: 'https://your-portfolio.vercel.app', // TODO: replace after deploying
  email: '112415081@cse.iiitp.ac.in',
  /** Set to a path in /public (e.g. "/profile.jpg") once you add your photo. */
  photo: '/profile.png' as string,
  /** Replace /public/resume.pdf with your actual resume (keep the same filename). */
  resumeUrl: '/resume.pdf',
  socials: {
    github: 'https://github.com/SumitHelge-star',
    linkedin: 'https://www.linkedin.com/in/your-username', // TODO
    leetcode: 'https://leetcode.com/u/your-username', // TODO
    codechef: 'https://www.codechef.com/users/your-username', // TODO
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
    'I am a backend and AI engineering student at IIIT Pune, pursuing a B.Tech in Computer Science and Engineering.',
    'I build tool-using LLM agents and retrieval systems in Python — conversational software-engineering agents, multi-agent simulations and hybrid search pipelines.',
    'I care about what happens after the demo: AI system design, evaluation harnesses, guardrails, sandboxing, deterministic fallbacks and the tests that keep AI systems reliable in production.',
    'I enjoy hard problems, competitive programming and hackathons — including a Top 10 finish among 750+ teams as a solo developer.',
  ],
  focusAreas: [
    'AI system design',
    'Tool-using LLM agents',
    'Retrieval & search',
    'LLM evaluation',
    'Production backends',
  ],
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'genai',
    title: 'LLMs, Agents & Frameworks',
    description: 'Designing LLM-powered agents that reason, call tools and coordinate.',
    span: 'wide',
    items: [
      { name: 'LLMs' },
      { name: 'Conversational AI Agents' },
      { name: 'Multi-Agent Systems' },
      { name: 'Tool Calling' },
      { name: 'Structured Outputs' },
      { name: 'Prompt Engineering' },
      { name: 'Agent Memory' },
      { name: 'LangChain', icon: 'langchain' },
      { name: 'LangGraph', icon: 'langgraph' },
      { name: 'Agno AI' },
      { name: 'Google ADK', icon: 'google' },
      { name: 'MCP', icon: 'model-context-protocol' },
      { name: 'Pydantic', icon: 'pydantic' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    description: 'Core languages for systems, data and the web.',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'SQL', icon: 'postgresql' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Java', icon: 'java' },
      { name: 'C++', icon: 'cplusplus' },
      { name: 'C' },
      { name: 'HTML' },
      { name: 'CSS' },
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
      { name: 'ChromaDB' },
      { name: 'Information Retrieval' },
      { name: 'Recommendation Systems' },
      { name: 'Personalization' },
    ],
  },
  {
    id: 'evaluation',
    title: 'LLM Evaluation',
    description: 'Measuring quality so AI systems can be trusted.',
    items: [
      { name: 'LLM-as-a-Judge' },
      { name: 'RAG Evaluation' },
      { name: 'Regression Testing' },
      { name: 'AI Guardrails' },
      { name: 'Recall@K' },
      { name: 'MRR' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    description: 'APIs, data models and interfaces around AI.',
    items: [
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Node.js', icon: 'nodedotjs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'REST APIs' },
      { name: 'React.js', icon: 'react' },
      { name: 'Next.js', icon: 'nextdotjs' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL' },
      { name: 'SQLite' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'SQLAlchemy' },
      { name: 'Prisma' },
      { name: 'Schema Design' },
      { name: 'Indexing & Query Optimization' },
    ],
  },
  {
    id: 'system-design',
    title: 'AI System Design & Production',
    description: 'Architecting AI systems that stay fast, safe and reliable under real load.',
    span: 'wide',
    items: [
      { name: 'AI System Design' },
      { name: 'System Design' },
      { name: 'Docker', icon: 'docker' },
      { name: 'CI/CD (GitHub Actions)', icon: 'github-actions' },
      { name: 'Caching' },
      { name: 'Latency Optimization' },
      { name: 'Streaming' },
      { name: 'Fault Tolerance' },
      { name: 'Sandboxing' },
      { name: 'Deterministic Fallbacks' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    description: 'Shipping and collaborating.',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Render', icon: 'render' },
      { name: 'VS Code', icon: 'visual-studio-code' },
    ],
  },
]

export const currentlyExploring = [
  'LLMOps',
  'AgentOps',
  'AI Observability',
  'Inference Optimization',
  'Production AI Deployment',
]

export const projects: Project[] = [
  {
    slug: 'codepilot',
    name: 'CodePilot',
    tagline: 'Conversational Software-Engineering Agent',
    description:
      'A tool-calling agent that analyzes GitHub repositories, plans multi-file changes and validates them through automated testing — backed by 151 passing tests across 50 suites.',
    features: [
      'Tool calling and structured outputs for multi-file change planning',
      'Policy-controlled Docker sandbox with resource limits',
      'Path-traversal protection and SHA-256 stale-edit detection',
      'AST validation, human approval gates and rollback',
      'Tree-sitter semantic code search across 10 repos and 500+ files',
      'LLM-as-a-Judge eval harness: 86% task success (43 of 50)',
    ],
    stack: ['Python', 'AI Agents', 'Tree-sitter', 'Docker', 'FastAPI'],
    githubUrl: 'https://github.com/SumitHelge-star/CODEPILOT',
    demoUrl: '',
    featured: true,
  },
  {
    slug: 'ai-world-builder',
    name: 'AI World Builder',
    tagline: 'Multi-Agent Simulation Platform',
    description:
      'An end-to-end simulation platform where a 5-agent council drives persistent world-state transitions across governance, diplomacy, military, economy and knowledge — verified by 221 backend tests.',
    features: [
      '5-agent council driving persistent world state',
      'Deterministic fallback behind a centralized Gemini LLM service',
      'Recovered 96% of 50 injected model failures (48 of 50)',
      'Persistent agent memory and consequence propagation',
      'Snapshot-based replay and counterfactual simulation',
      'Predictive warnings from an indexed SQLAlchemy schema',
      'Deployed on Render with GitHub Actions CI on every push',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLAlchemy', 'Gemini'],
    githubUrl: 'https://github.com/SumitHelge-star/AI-WORLD-BUILDER',
    demoUrl: '',
    featured: true,
  },
  {
    slug: 'krishi-samadhan',
    name: 'Krishi Samadhan',
    tagline: 'AI-Powered Agricultural Marketplace',
    description:
      'A full-stack marketplace with a hybrid retrieval and ranking pipeline that matches farmers with hotels, restaurants, vendors and animal-care centers.',
    features: [
      'Hybrid retrieval scoring grade, freshness, location, quantity and demand',
      'Embeddings-based semantic search over 500 listings',
      'Recall@10 improved from 0.62 to 0.84 vs. keyword baseline',
      'MRR improved from 0.48 to 0.72 on 50 test queries',
      'LangChain RAG assistant for farmers',
      'Incremental indexing — new listings searchable within 5 seconds',
      'Cloudinary, Razorpay and Google Maps integrations',
    ],
    stack: ['LangChain', 'RAG', 'React.js', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/SumitHelge-star/KRISHISAMADHAN',
    demoUrl: '',
  },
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
    ],
    planned: [
      'Live GPS tracking',
      'SOS and emergency assistance',
      'Driver and passenger verification',
      'Payment integration',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'OpenRouteService'],
    githubUrl: 'https://github.com/SumitHelge-star/tpool-ai',
    demoUrl: 'https://tpool-ai.vercel.app',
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
      'Financial impact and ROI modeling',
      '44 passing automated tests',
    ],
    stack: ['Python', 'Streamlit', 'Pandas'],
    githubUrl: 'https://github.com/SumitHelge-star/vireo-support-intelligence',
    demoUrl: '',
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
    ],
    stack: ['React', 'SQL'],
    githubUrl: 'https://github.com/SumitHelge-star/ERP-PORTAL',
    demoUrl: '',
  },
]

export const stats = [
  { value: 750, suffix: '+', decimals: 0, label: 'Teams outranked into LaserHack Top 10' },
  { value: 500, suffix: '+', decimals: 0, label: 'DSA problems solved across platforms' },
  { value: 99.45, suffix: '', decimals: 2, label: 'Percentile in MHT-CET' },
  { value: 97.8, suffix: '', decimals: 2, label: 'Percentile in JEE Main' },
]

export const achievements = [
  {
    title: 'LaserHack Hackathon — Top 10 Finalist',
    description: 'Top 10 among 750+ teams; built the entire solution independently as a solo developer.',
  },
  {
    title: 'JEE Advanced 2024 Qualified',
    description: 'Qualified JEE Advanced, with 97.80 percentile in JEE Main and 99.45 percentile in MHT-CET.',
  },
  {
    title: 'Competitive Programming',
    description: '300+ problems solved on LeetCode and 500+ DSA problems overall across platforms.',
  },
  {
    title: 'GeeksforGeeks GfG 160',
    description: 'National-level certification for completing 160 consecutive days of coding.',
  },
  {
    title: 'GeeksforGeeks MERN Stack Program',
    description: 'Designed and completed 21 projects across the MERN stack.',
  },
  {
    title: 'Reliability-First Engineering',
    description: '370+ automated tests across CodePilot and AI World Builder, with CI on every push.',
  },
]

export const education = {
  institute: 'Indian Institute of Information Technology, Pune',
  shortName: 'IIIT Pune',
  degree: 'B.Tech in Computer Science and Engineering',
  duration: 'Aug 2024 – May 2028 (Expected)',
  coursework: [
    'Data Structures and Algorithms',
    'Database Management Systems',
    'Operating Systems',
    'Object-Oriented Programming',
    'System Design',
    'Software Engineering',
  ],
}

export const codingProfiles = [
  {
    name: 'GitHub',
    icon: 'github',
    description: 'Source code for CodePilot, AI World Builder and more.',
    url: siteConfig.socials.github,
  },
  {
    name: 'LeetCode',
    icon: 'leetcode',
    description: '300+ problems solved across data structures and algorithms.',
    url: siteConfig.socials.leetcode,
  },
  {
    name: 'CodeChef',
    icon: 'codechef',
    description: 'Competitive programming contests and practice.',
    url: siteConfig.socials.codechef,
  },
  {
    name: 'LinkedIn',
    icon: 'linkedin',
    description: 'Professional profile, updates and network.',
    url: siteConfig.socials.linkedin,
  },
]
