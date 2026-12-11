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
    githubUrl: '#',
  },
  {
    name: 'CloudVault',
    description: 'Distributed reverse-proxy storage gateway backed by AWS S3, reducing p95 file retrieval latency from 200ms to 3.8ms (48.4× speedup) for hot assets. Prevents cache stampedes under concurrent traffic via in-memory/Redis LRU cache with singleflight request coalescing, eliminating 98% of redundant S3 API calls. Enforces multi-tenant isolation with JWT, RBAC, and TLS termination.',
    tech: ['TypeScript', 'Node.js', 'Redis', 'MySQL', 'AWS S3', 'AWS Lambda', 'Docker'],
    githubUrl: '#',
  },
  {
    name: 'DeployMe',
    description: 'Self-hosted PaaS deployment engine that clones Git repositories on webhook triggers, builds isolated Docker images in ephemeral containers, and deploys workloads to AWS ECS Fargate with dynamic reverse-proxy subdomain routing. Decoupled build orchestration from API ingestion via Apache Kafka, handling concurrent deployment bursts with zero dropped jobs. Streams real-time container build logs via Redis Pub/Sub and Socket.io WebSockets.',
    tech: ['Node.js', 'Docker', 'AWS ECS Fargate', 'Apache Kafka', 'Redis', 'Socket.io'],
    githubUrl: '#',
  },
];

export const blogs: Blog[] = [
  {
    title: 'Understanding Dynamic Routes and Slugs in Next.js (From Confusion to Clarity)',
    url: 'https://medium.com/@rajpurohitnikhil008/understanding-dynamic-routes-and-slugs-in-next-js-from-confusion-to-clarity-10d638493708'
  },
  {
    title: 'Understanding State Management in React: Context API v/s Zustand',
    url: 'https://medium.com/@rajpurohitnikhil008/understanding-state-management-in-react-context-api-v-s-zustand-98e7272d3513'
  }
];

export const social = {
  linkedin: 'https://linkedin.com/in/s-vinay',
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
      role: 'Cloud & Infrastructure Engineering Intern',
      company: 'Archer IRM',
      duration: 'July 2026 – Present',
      location: 'Bengaluru, India',
      bullets: [
        'Engineered a zero-data-loss live migration of 20 multi-tenant SaaS databases (~14,000 tables) from MySQL to PostgreSQL using AWS DMS and custom Python/SQL checksum validation scripts, completing cutover with under 5 minutes downtime.',
        'Automated build, testing, and containerized deployment workflows in GitLab CI/CD using Python and Bash scripting, accelerating release cycles by 35% across multi-tenant environments.',
        'Built automated Checkly synthetic API monitors and microservice health endpoints, reducing incident detection latency by 40%.',
        'Debugged production container crash loops, network anomalies, and OS-level bottlenecks across Linux, AWS, and Kubernetes clusters using Coralogix and SolarWinds, cutting MTTR by 30%.',
      ],
    },
  ],
};
