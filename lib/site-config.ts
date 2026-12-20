/**
 * Central configuration for the portfolio.
 * Edit this file to update personal details, links, skills and projects.
 * Values marked `TODO` still need live URLs when ready.
 */

export type SkillItem = {
  name: string
  /** Optional icon slug matching /public/icons/<slug>.svg */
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
  period?: string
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

export type Achievement = {
  title: string
  description: string
}

export type Certification = {
  title: string
  issuer: string
  description: string
  url: string
}

export const siteConfig = {
  name: 'Sumit Pramod Helge',
  shortName: 'Sumit Helge',
  initials: 'SH',
  title: 'AI Engineer | GenAI Developer | Backend Developer',
  location: 'Pune, Maharashtra, India',
  availability: 'Open to internships, hackathons and collaborative opportunities',
  tagline:
    'Building tool-using LLM agents, retrieval systems and reliable Python backends.',
  rotatingRoles: [
    'Generative AI Developer',
    'AI Agent Developer',
    'Backend Developer',
    'Computer Science Undergraduate',
  ],
  siteUrl: 'https://v0-sumit-helge-portfolio.vercel.app',
  email: '112415081@cse.iiitp.ac.in',
  photo: '/profile.jpg',
  resumeUrl: '/resume.pdf',
  socials: {
    github: 'https://github.com/SumitHelge-star',
    linkedin: 'https://www.linkedin.com/in/sumit-helge-b84375367/',
    leetcode: 'https://leetcode.com/u/sumithelge5302/',
    codechef: 'https://www.codechef.com/users/sumithelge',
    devpost: 'https://devpost.com/112415081',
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
    'I am a Computer Science undergraduate at IIIT Pune (B.Tech CSE, 2024–2028) focused on backend engineering, Generative AI and agentic system design.',
    'I build tool-using LLM agents, multi-agent orchestration pipelines and hybrid retrieval systems in Python — with a strong emphasis on evaluation, deterministic fallbacks and sandboxed execution.',
    'From a 5-agent simulation council backed by 221 automated tests to a Docker-sandboxed coding agent evaluated with LLM-as-a-Judge, I care about making AI systems measurable and reliable.',
    'Outside coursework, I have solved 500+ DSA problems across coding platforms and placed as a Top 10 finalist among 750+ teams at the LaserHack Hackathon as a solo developer.',
  ],
  focusAreas: [
    'Tool-using LLM agents',
    'Multi-agent systems',
    'Hybrid RAG & search',
    'LLM evaluation & guardrails',
    'Python & FastAPI backends',
  ],
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'genai',
    title: 'Generative AI & Agentic AI',
    description: 'Designing LLM-powered agents that reason, call tools and coordinate safely.',
    span: 'wide',
    items: [
      { name: 'Large Language Models' },
      { name: 'Conversational AI Agents' },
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
    id: 'retrieval',
    title: 'Retrieval & Search',
    description: 'Grounding models and ranking pipelines in relevant context.',
    items: [
      { name: 'RAG' },
      { name: 'Embeddings' },
      { name: 'Semantic Search' },
      { name: 'Hybrid Search' },
      { name: 'Re-ranking' },
      { name: 'FAISS', icon: 'meta' },
      { name: 'ChromaDB' },
      { name: 'pgvector', icon: 'postgresql' },
      { name: 'Information Retrieval' },
      { name: 'Recommendation Systems' },
    ],
  },
  {
    id: 'evaluation',
    title: 'AI Evaluation & Reliability',
    description: 'Measuring quality and resilience so AI systems hold up in production.',
    items: [
      { name: 'LLM-as-a-Judge' },
      { name: 'RAG Evaluation' },
      { name: 'Regression Testing' },
      { name: 'AI Guardrails' },
      { name: 'Recall@K' },
      { name: 'Mean Reciprocal Rank' },
      { name: 'Fault Tolerance' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages for AI systems, backends and the web.',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'SQL', icon: 'postgresql' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'TypeScript' },
      { name: 'Java' },
      { name: 'C' },
      { name: 'C++', icon: 'cplusplus' },
    ],
  },
  {
    id: 'fullstack',
    title: 'Backend & Full-Stack',
    description: 'APIs, databases, real-time services and interfaces around AI.',
    items: [
      { name: 'FastAPI' },
      { name: 'Node.js', icon: 'nodedotjs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'React.js', icon: 'react' },
      { name: 'Next.js' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL' },
      { name: 'SQLite' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'SQLAlchemy' },
      { name: 'Prisma' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'REST APIs' },
      { name: 'JWT Auth', icon: 'jwt' },
      { name: 'Socket.IO', icon: 'socketdotio' },
    ],
  },
  {
    id: 'tools',
    title: 'Production & Tools',
    description: 'Sandboxing, CI/CD, deployment and developer workflows.',
    items: [
      { name: 'Docker' },
      { name: 'GitHub Actions CI/CD' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Render', icon: 'render' },
      { name: 'Streamlit', icon: 'streamlit' },
      { name: 'VS Code', icon: 'visual-studio-code' },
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
    slug: 'codepilot',
    name: 'CodePilot',
    tagline: 'Sandboxed AI Software-Engineering Agent',
    period: 'Nov 2026 – Dec 2026',
    description:
      'A conversational software-engineering agent with tool calling and structured outputs that analyzes GitHub repositories, plans multi-file edits and validates changes inside a policy-controlled Docker sandbox.',
    features: [
      '151 passing tests across 50 automated suites',
      'Policy-controlled Docker sandbox with path-traversal protection and rollback',
      'SHA-256 stale-edit detection, AST validation and human approval gates',
      'Tree-sitter AST semantic code search across 10 repos (500+ source files)',
      'LLM-as-a-Judge eval harness with 86% task success rate (43 of 50 tasks)',
    ],
    stack: ['Python', 'FastAPI', 'AI Agents', 'Tree-sitter', 'Docker', 'LLM-as-a-Judge'],
    githubUrl: 'https://github.com/SumitHelge-star/CODEPILOT',
    demoUrl: '', // TODO: attach live demo URL when deployed
    featured: true,
  },
  {
    slug: 'ai-world-builder',
    name: 'AI World Builder',
    tagline: 'Multi-Agent AI Simulation Platform',
    period: 'Aug 2026 – Sep 2026',
    description:
      'An end-to-end multi-agent simulation platform where a 5-agent council drives persistent world-state transitions across governance, diplomacy, military, economy and knowledge domains.',
    features: [
      '5-agent council verified by 221 automated backend tests',
      'Deterministic fallback execution recovering 96% of 50 injected Gemini failures',
      'Persistent agent memory, consequence propagation and indexed SQLAlchemy snapshots',
      'Counterfactual simulation, predictive warnings and world replay',
      'Deployed on Render with GitHub Actions CI running tests on every push',
    ],
    stack: ['Python', 'FastAPI', 'Gemini', 'React', 'TypeScript', 'SQLAlchemy', 'SQLite'],
    githubUrl: 'https://github.com/SumitHelge-star/AI-WORLD-BUILDER',
    demoUrl: '', // TODO: attach live demo URL soon
    featured: true,
  },
  {
    slug: 'tpool',
    name: 'TPool',
    tagline: 'Intelligent Ride Pooling Platform',
    description:
      'A college-focused private ride-pooling platform designed to make campus commuting affordable, efficient and accessible through detour-aware matching.',
    features: [
      'Bike and car pooling with dynamic multi-stop routing',
      'Route compatibility matching and detour-aware pricing',
      'Dynamic fare splitting and driver earnings calculation',
      'Passenger booking management and JWT authentication',
    ],
    planned: [
      'Live GPS tracking',
      'SOS and emergency assistance',
      'Route deviation alerts',
      'Driver and passenger verification',
      'Payment integration',
    ],
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'OpenRouteService', 'JWT'],
    githubUrl: 'https://github.com/SumitHelge-star/tpool-ai',
    demoUrl: 'https://tpool-ai.vercel.app/',
  },
  {
    slug: 'krushisamadhan',
    name: 'Krishi Samadhan',
    tagline: 'Hybrid RAG Agricultural Marketplace',
    period: 'Sep 2025 – Oct 2025',
    description:
      'A full-stack agricultural marketplace with a hybrid retrieval and ranking pipeline matching farmers with hotels, restaurants, vendors and animal-care centers.',
    features: [
      'Hybrid retrieval scoring grade, freshness, location, quantity and buyer demand',
      'Improved Recall@10 (0.62 → 0.84) and MRR (0.48 → 0.72) on 50 test queries',
      'Embeddings-based semantic search across 500 synthetic agricultural listings',
      'LangChain & RAG farmer assistance with <5s incremental search indexing',
      'Integrated Cloudinary media, Razorpay payments and Google Maps search',
    ],
    stack: ['LangChain', 'RAG', 'React.js', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/SumitHelge-star/KRISHISAMADHAN',
    demoUrl: '', // TODO: attach live demo URL soon
  },
  {
    slug: 'vireo-audio',
    name: 'Vireo Audio',
    tagline: 'Customer Support Intelligence',
    description:
      'A customer support analytics solution that transforms raw support ticket data into actionable operational, SLA and ROI insights.',
    features: [
      'Analysis of 12,500+ raw support records',
      'Duplicate ticket detection and SLA breach analysis',
      'Agent performance leaderboard and weekly support digest',
      'Financial impact modeling with 44 passing automated tests',
    ],
    stack: ['Python', 'Streamlit', 'Pandas', 'Data Analytics'],
    githubUrl: 'https://github.com/SumitHelge-star/vireo-support-intelligence',
    demoUrl: 'https://vireo-support-intelligence.onrender.com/',
  },
  {
    slug: 'student-erp',
    name: 'Centralized Student ERP',
    tagline: 'Institutional Management Portal',
    description:
      'A centralized student management platform designed to unify academic records, hostel occupancy and fee administration in one portal.',
    features: [
      'Role-based dashboards for students and administrators',
      'Centralized student profiles and academic record management',
      'Hostel occupancy tracking and allocation workflows',
      'Fee tracking and receipt management',
    ],
    stack: ['React', 'SQL'],
    githubUrl: 'https://github.com/SumitHelge-star/ERP-PORTAL',
    demoUrl: '', // TODO: attach live demo URL soon
  },
]

export const stats = [
  { value: 500, suffix: '+', decimals: 0, label: 'DSA problems solved (300+ on LeetCode)' },
  { value: 99.45, suffix: '', decimals: 2, label: 'Percentile in MHT-CET' },
  { value: 97.8, suffix: '', decimals: 2, label: 'Percentile in JEE Main' },
]

export const achievements: Achievement[] = [
  {
    title: 'Top 10 Finalist — LaserHack Hackathon',
    description:
      'Placed in the top 10 among 750+ competing teams, architecting and building the entire solution independently as a solo developer.',
  },
  {
    title: '500+ DSA Problems Solved',
    description:
      'Solved 300+ algorithmic problems on LeetCode and 500+ data structures and algorithms problems across coding platforms.',
  },
  {
    title: 'JEE Advanced 2024 Qualified',
    description:
      'Qualified JEE Advanced 2024 after securing 97.80 percentile in JEE Main and 99.45 percentile in MHT-CET.',
  },
]

export const certifications: Certification[] = [
  {
    title: 'GeeksforGeeks GfG 160 (National Level)',
    issuer: 'GeeksforGeeks',
    description:
      'Completed 160 consecutive days of structured algorithmic problem solving and daily coding practice.',
    url: 'https://media.geeksforgeeks.org/courses/certificates/f759dfbb39bdbfdfe128c7f102521c0a.pdf',
  },
  {
    title: 'GeeksforGeeks MERN Stack Program',
    issuer: 'GeeksforGeeks',
    description:
      'Designed and completed 21 full-stack projects spanning MongoDB, Express.js, React.js and Node.js.',
    url: 'https://media.geeksforgeeks.org/courses/certificates/c65953f555dbeb1dac9d3a2381fb42e2.pdf',
  },
  {
    title: 'Delta — Full Stack Web Development (Sigma 5.0)',
    issuer: 'Apna College',
    description:
      'Completed end-to-end full-stack web development training covering frontend architecture, backend APIs and databases.',
    url: '/certificates/apna-college-delta-fullstack.pdf',
  },
  {
    title: 'Prompt Engineering for ChatGPT',
    issuer: 'Great Learning • July 2025',
    description:
      'Completed hands-on certification in structured prompting, reasoning patterns and LLM workflow design.',
    url: 'https://www.mygreatlearning.com/certificate/BEVVLTUP',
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
    description: 'Source code, AI agents and full-stack repositories.',
    url: siteConfig.socials.github,
  },
  {
    name: 'LeetCode',
    icon: 'leetcode',
    description: '300+ algorithmic problems solved across data structures and algorithms.',
    url: siteConfig.socials.leetcode,
  },
  {
    name: 'CodeChef',
    icon: 'codechef',
    description: 'Competitive programming profile and contest submissions.',
    url: siteConfig.socials.codechef,
  },
  {
    name: 'LinkedIn',
    icon: 'linkedin',
    description: 'Professional background, updates and network.',
    url: siteConfig.socials.linkedin,
  },
  {
    name: 'Devpost',
    icon: 'devpost',
    description: 'Hackathon submissions and project write-ups.',
    url: siteConfig.socials.devpost,
  },
]
