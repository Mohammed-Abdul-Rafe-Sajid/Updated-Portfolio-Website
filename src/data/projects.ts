import type { Project } from '../types/content';

export const projects: Project[] = [
  {
    id: 'multi-agent-research-platform',
    title: 'Multi-Agent Research Platform',
    stack: ['Python', 'FastAPI', 'React', 'SQLite', 'LLM', 'RAG'],
    description: 'A modular self-reflective platform with 8 specialized agents communicating through structured JSON workflows for planning, retrieval, verification, and synthesis. Features a policy-driven reflection engine that verifies claims against arXiv evidence.',
    highlights: [
      'Planner → Retrieval → Verification → Reflection Engine → Synthesis pipeline',
      'Policy-driven reflection loop reducing hallucination rates by 40%',
      'Structured arXiv evidence verification & BibTeX export across 50+ sessions',
    ],
    links: {
      demo: 'https://mars-f.onrender.com/',
      code: 'https://github.com/Mohammed-Abdul-Rafe-Sajid/MARS-Multi-Agent-Reflective-Synthesis',
      caseStudy: '/projects/multi-agent-research-platform',
    },
    diagramType: 'multi-agent',
  },
  {
    id: 'smart-financial-system',
    title: 'Smart Financial Management System for Gig Workers',
    stack: ['React', 'Node.js', 'Express.js', 'LightGBM', 'REST APIs'],
    description: 'A full-stack financial analytics platform analyzing 10,000+ simulated gig-worker records, integrating a LightGBM earnings-prediction model with REST APIs for automated financial insight generation and adaptive budgeting.',
    highlights: [
      'LightGBM regression engine achieving 81% accuracy on variable income predictions',
      'Full-stack dashboard with real-time expense tracking & budget recommendation algorithms',
    ],
    links: {
      demo: '',
      code: 'https://github.com/Mohammed-Abdul-Rafe-Sajid/Financial-Management-System-for-Gig-workers',
      caseStudy: '/projects',
    },
    diagramType: 'generic',
  },
];
