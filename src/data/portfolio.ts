export interface Skill {
  name: string;
  icon: string;
}

export interface SkillCategory {
  category: string;
  items: Skill[];
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface Blog {
  title: string;
  url: string;
  date?: string;
  tag?: string;
  readTime?: string;
}

export interface Resume {
  education: {
    degree: string;
    institution: string;
    year: string;
    gpa?: string;
  }[];
  experience: {
    role: string;
    company: string;
    duration: string;
    location?: string;
    bullets: string[];
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    items: [
      { name: 'Java', icon: '☕' },
      { name: 'Python', icon: '🐍' },
      { name: 'TypeScript', icon: 'TS' },
      { name: 'JavaScript', icon: 'JS' },
      { name: 'C++', icon: 'C++' },
      { name: 'SQL', icon: '◫' },
      { name: 'Bash', icon: '$_' },
    ],
  },
  {
    category: 'Backend & AI',
    items: [
      { name: 'Spring Boot', icon: '🌿' },
      { name: 'FastAPI', icon: '⚡' },
      { name: 'Node.js', icon: 'N' },
      { name: 'REST APIs', icon: '↔' },
      { name: 'Microservices', icon: '◈' },
      { name: 'RAG / pgvector', icon: '🧠' },
      { name: 'Socket.io', icon: '⬡' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    items: [
      { name: 'AWS', icon: '☁' },
      { name: 'Docker', icon: '🐋' },
      { name: 'Kubernetes', icon: '⎈' },
      { name: 'Terraform', icon: '◇' },
      { name: 'GitLab CI/CD', icon: '◉' },
      { name: 'Linux', icon: '🐧' },
      { name: 'AWS DMS', icon: '⇄' },
    ],
  },
  {
    category: 'Databases & Messaging',
    items: [
      { name: 'PostgreSQL', icon: '🐘' },
      { name: 'MySQL', icon: '◫' },
      { name: 'MongoDB', icon: '🍃' },
      { name: 'Redis', icon: '⚡' },
      { name: 'Apache Kafka', icon: 'K' },
    ],
  },
  {
    category: 'Observability & Tools',
    items: [
      { name: 'Coralogix', icon: '◎' },
      { name: 'SolarWinds', icon: '☼' },
      { name: 'Checkly', icon: '✓' },
      { name: 'Git', icon: '◆' },
      { name: 'Postman', icon: '◉' },
    ],
  },
];

export const projects: Project[] = [
  {
    name: 'FinSearch',
    description: 'Microservices financial RAG engine pairing a Java 17 Spring Boot API Gateway with a Python FastAPI service. Delivers real-time synthesis via Server-Sent Events and cuts repeat query latency by 85% (sub-50ms) via Redis semantic vector caching. Features a two-stage hybrid retrieval pipeline with HyDE query expansion, SQL RRF (pgvector + GIN full-text), and Cross-Encoder reranking.',
    tech: ['Java 17', 'Spring Boot', 'Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Redis', 'AWS S3', 'AWS Lambda', 'AWS SQS'],
    githubUrl: 'https://github.com/vinay020606/Finsearch',
  },
  {
    name: 'CloudVault',
    description: 'Distributed reverse-proxy storage gateway backed by AWS S3, reducing p95 file retrieval latency from 200ms to 3.8ms (48.4× speedup) for hot assets. Prevents cache stampedes under concurrent traffic via in-memory/Redis LRU cache with singleflight request coalescing, eliminating 98% of redundant S3 API calls. Enforces multi-tenant isolation with JWT, RBAC, and TLS termination.',
    tech: ['TypeScript', 'Node.js', 'Redis', 'MySQL', 'AWS S3', 'AWS Lambda', 'Docker'],
    githubUrl: 'https://github.com/vinay020606/CloudVault',
  },
  {
    name: 'DeployMe',
    description: 'Self-hosted PaaS deployment engine that clones Git repositories on webhook triggers, builds isolated Docker images in ephemeral containers, and deploys workloads to AWS ECS Fargate with dynamic reverse-proxy subdomain routing. Decoupled build orchestration from API ingestion via Apache Kafka, handling concurrent deployment bursts with zero dropped jobs. Streams real-time container build logs via Redis Pub/Sub and Socket.io WebSockets.',
    tech: ['Node.js', 'Docker', 'AWS ECS Fargate', 'Apache Kafka', 'Redis', 'Socket.io'],
    githubUrl: 'https://github.com/vinay020606/Deploy-Me',
  },
];

// Add your blog posts here. Each entry supports optional date, tag, and readTime.
// Example:
// {
//   title: 'Your Blog Title',
//   url: 'https://medium.com/@yourprofile/your-post',
//   date: 'Dec 2026',
//   tag: 'System Design',
//   readTime: '6 min read',
// },
export const blogs: Blog[] = [];

export const social = {
  linkedin: 'https://www.linkedin.com/in/vinay-s-507b08325',
  github: 'https://github.com/vinay020606',
  email: 'mailto:jvinay170@gmail.com',
};

export const resume: Resume = {
  education: [
    {
      degree: 'Bachelor of Engineering in Computer Science and Engineering',
      institution: 'Siddaganga Institute of Technology, Tumakuru',
      year: '2023 – 2027',
      gpa: '8.9 / 10.0',
    },
  ],
  experience: [
    {
      role: 'SDE Intern (Backend, Cloud & Distributed Systems)',
      company: 'Archer IRM',
      duration: 'July 2026 – Present',
      location: 'Bengaluru, India',
      bullets: [
        'Architected an asynchronous batch evaluation engine in C# / .NET 10 on Kubernetes (EKS) using KEDA, consuming messages via 20s SQS long-polling and auto-scaling workers to up to 10 replicas, achieving a >99% task completion rate across multi-tenant workloads.',
        'Engineered stateless REST microservices in ASP.NET Core (.NET 10) for tenant use-case resolution and data-hygiene orchestration, sustaining p95 latency <1s and 99.9% uptime under production load.',
        'Built a responsive enterprise data-quality SPA using React 19, TypeScript 5.9, Redux Toolkit (RTK Query), and MUI 9, enabling tenants to inspect EDQI scores, audit rule executions, and drill into data findings.',
        'Automated end-to-end build and deployment pipelines using GitLab CI, Kaniko, ArgoCD, and Kustomize, containerizing database migration jobs with schema lock-timeout retries for zero-downtime releases.',
      ],
    },
  ],
};
