import type { ProjectDTO } from './models/Project.js';

export const INITIAL_PROJECTS: Omit<ProjectDTO, 'id' | 'createdAt'>[] = [
  {
    title: 'Cipher and Decipher Technology',
    category: 'Completed Project',
    description:
      'Built during the Creator Space Lab internship, this cryptographic utility implements symmetric substitution, Vigenère polyalphabetic shifting, XOR byte-stream masking, and Base64/Hex serialization with deterministic key verification and round-trip integrity checks.',
    techStack: ['Node.js', 'TypeScript', 'Express', 'Cryptography', 'REST API'],
    githubUrl: 'https://github.com/hariharan-p/cipher-decipher-tech',
    liveUrl: '#cipher-demo',
    timeframe: 'Jun 26, 2026 – Jul 10, 2026',
    organization: 'Creator Space Lab',
    certificateId: 'CSL-INT-AINL-029',
    hasCipherDemo: true,
  },
  {
    title: 'Campus Connect Academic Portal',
    category: 'Future Plans',
    description:
      'Planned full-stack departmental workspace for Dhanalakshmi College of Engineering students to publish semester projects, coordinate peer code reviews, and archive verified internship milestones in a searchable repository.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    githubUrl: 'https://github.com/hariharan-p',
    liveUrl: '',
    timeframe: 'Planned · Q1 2027',
    organization: 'Dhanalakshmi College of Engineering',
  },
  {
    title: 'API Sentinel & Rate Limiter',
    category: 'Future Plans',
    description:
      'Upcoming Express middleware gateway designed to enforce sliding-window request quotas, validate JSON Web Tokens, sanitize payloads, and persist structured security audit logs to MongoDB.',
    techStack: ['Express.js', 'MongoDB', 'JWT', 'Redis Pattern', 'TypeScript'],
    githubUrl: 'https://github.com/hariharan-p',
    liveUrl: '',
    timeframe: 'Planned · Q2 2027',
    organization: 'Independent Architecture',
  },
  {
    title: 'InternFlow Remote Sprint Tracker',
    category: 'Future Plans',
    description:
      'Planned lightweight project-based internship companion inspired by remote engineering workflows at Thiranex EduTech LLP, enabling weekly milestone check-ins, PR link verification, and automated progress summaries.',
    techStack: ['React', 'Vite', 'Express', 'Mongoose', 'REST API'],
    githubUrl: 'https://github.com/hariharan-p',
    liveUrl: '',
    timeframe: 'Planned · Q2 2027',
    organization: 'Thiranex Workflow Concept',
  },
];
