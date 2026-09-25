import type { Experience, Education } from '../types/content';

export const experience: Experience[] = [
  {
    id: 'hartford',
    role: 'Software Engineer Intern',
    org: 'The Hartford India',
    location: 'Hyderabad, India',
    dates: 'Jul 2026 – Present',
    description: 'Contributing to enterprise full-stack application development using Java, Spring Boot, Angular, and TypeScript. Engineering robust backend APIs and user interface modules for enterprise software ecosystems.',
    image: '/images/Experience_1.jpg',
    featuredOnHomepage: true,
  },
  {
    id: 'sarat-incois',
    role: 'Project Intern — SARAT (Search and Aid Rescue Tool)',
    org: 'Indian National Centre for Ocean Information Sciences (INCOIS), Ministry of Earth Sciences',
    location: 'Hyderabad, India',
    dates: 'Apr 2026 – Jul 2026',
    description: 'Implemented adaptive seeding logic in ocean drift simulations for SARAT v3, improving physical realism of particle dispersion in multi-day search-and-rescue scenarios. Developed GeoJSON-based geospatial outputs with interactive Leaflet visualizations for time-evolving probability regions, and automated multi-page PDF report generation for operational SAR teams.',
    image: '/images/Experience_2.jpg',
    featuredOnHomepage: true,
  },
  {
    id: 'cbit-research-intern',
    role: 'AI/ML Research Intern',
    org: 'CBIT — under Prof. Dr. Ramakrishna Kolikipogu',
    location: 'Hyderabad, India',
    dates: 'Jun 2025 – Aug 2025',
    description: 'Developed an OCR pipeline for handwritten medical prescriptions using OpenCV-based preprocessing; benchmarked Tesseract, EasyOCR, and TrOCR on 129 real-world prescription images and implemented regex-based structured entity extraction (medicine name, dosage, frequency).',
    image: '/images/Experience_3.jpg',
    featuredOnHomepage: false,
  },
];

export const education: Education[] = [
  {
    id: 'cbit',
    institution: 'Chaitanya Bharathi Institute of Technology (CBIT)',
    location: 'Hyderabad, India',
    program: 'B.E. Information Technology',
    dates: '2023–2027',
    detail: 'CGPA: 9.69/10',
    gpa: '9.69/10',
    image: '/images/Education_1.jpg',
  },
  {
    id: 'ms-jc',
    institution: 'MS Junior College',
    location: 'Hyderabad, India',
    program: 'Intermediate (MPC)',
    dates: '2021–2023',
    detail: '97.9% · 4th State Rank',
    image: '/images/Education_2.jpg',
  },
  {
    id: 'st-marks',
    institution: "St. Mark's Boys Town High School",
    location: 'Hyderabad, India',
    program: 'Grades 9–10',
    dates: '2019–2021',
    detail: '10 CGPA',
    image: '/images/Education_3.jpg',
  },
  {
    id: 'iisj',
    institution: 'International Indian School of Jeddah (IISJ)',
    location: 'Jeddah, Saudi Arabia',
    program: 'Up to Grade 8',
    dates: '2010–2019',
    detail: 'Grade A+',
    image: '/images/Education_4.jpg',
  },
];
