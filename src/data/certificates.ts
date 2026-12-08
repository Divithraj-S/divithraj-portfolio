export type CertificateCategory =
  | 'All'
  | 'Technical & Cloud'
  | 'Academic / NPTEL'
  | 'Internship & Participation';

export interface CertificateItem {
  id: string;
  number: string;
  title: string;
  organization: string;
  year: string;
  filePath: string;
  downloadFilename: string;
  imageSrc?: string;
  imageAlt?: string;
  category: Exclude<CertificateCategory, 'All'>;
  documentType: string;
  accuracyNote?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'infosys-web-design',
    number: '01',
    title: 'Web Design Enhancements',
    organization: 'Infosys Springboard',
    year: '2024',
    filePath: '/assets/certificates/infosys-web-design-enhancements-2024.pdf',
    downloadFilename: 'Infosys-Web-Design-Enhancements-2024.pdf',
    imageSrc: '/assets/images/certs/infosys-web-design.svg',
    imageAlt: 'Modern web design wireframe grids and frontend layout illustration',
    category: 'Technical & Cloud',
    documentType: 'Course Completion Certificate',
  },
  {
    id: 'oracle-ai-foundations',
    number: '02',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    organization: 'Oracle',
    year: '2025',
    filePath: '/assets/certificates/oracle-ai-foundations-associate-2025.pdf',
    downloadFilename: 'Oracle-AI-Foundations-Associate-2025.pdf',
    imageSrc: '/assets/images/certs/oracle-ai-foundations.svg',
    imageAlt: 'Cloud infrastructure and neural network architecture illustration',
    category: 'Technical & Cloud',
    documentType: 'Industry Certification',
  },
  {
    id: 'nasscom-acquiring-data',
    number: '03',
    title: 'Acquiring Data',
    organization: 'NASSCOM / FutureSkills Prime',
    year: '2024',
    filePath: '/assets/certificates/nasscom-acquiring-data-2024.pdf',
    downloadFilename: 'NASSCOM-Acquiring-Data-2024.pdf',
    imageSrc: '/assets/images/certs/nasscom-acquiring-data.svg',
    imageAlt: 'Data acquisition pipeline streams and structured storage illustration',
    category: 'Technical & Cloud',
    documentType: 'Skill Credential',
    accuracyNote: 'The original certificate displays the recipient name as DIVITH SELVARAJ.',
  },
  {
    id: 'tcsion-ai-real-world',
    number: '04',
    title: 'Artificial Intelligence for Real World Application',
    organization: 'TCS iON',
    year: '2025',
    filePath: '/assets/certificates/tcsion-artificial-intelligence-real-world-application-2025.pdf',
    downloadFilename: 'TCSiON-Artificial-Intelligence-Real-World-Application-2025.pdf',
    imageSrc: '/assets/images/certs/tcsion-ai-real-world.svg',
    imageAlt: 'Applied artificial intelligence and intelligent automation workflow illustration',
    category: 'Internship & Participation',
    documentType: 'Participation Certificate & Assessment Scorecard',
    accuracyNote:
      'Participation certificate including an assessment scorecard, presented accurately as issued.',
  },
  {
    id: 'nptel-data-science',
    number: '05',
    title: 'Data Science for Engineers',
    organization: 'NPTEL / IIT Madras',
    year: '2025',
    filePath: '/assets/certificates/nptel-data-science-for-engineers-2025.pdf',
    downloadFilename: 'NPTEL-Data-Science-for-Engineers-2025.pdf',
    imageSrc: '/assets/images/certs/nptel-data-science.svg',
    imageAlt: 'Engineering data science distribution curves and statistical plot illustration',
    category: 'Academic / NPTEL',
    documentType: 'NPTEL Course Certificate',
  },
  {
    id: 'hackerrank-java-basic',
    number: '06',
    title: 'Java Basic',
    organization: 'HackerRank',
    year: '2026',
    filePath: '/assets/certificates/hackerrank-java-basic-2026.pdf',
    downloadFilename: 'HackerRank-Java-Basic-2026.pdf',
    imageSrc: '/assets/images/certs/hackerrank-java-basic.svg',
    imageAlt: 'Java object-oriented programming and code syntax illustration',
    category: 'Technical & Cloud',
    documentType: 'Skill Assessment Certificate',
  },
  {
    id: 'nptel-software-testing',
    number: '07',
    title: 'Software Testing',
    organization: 'NPTEL / IIT Kharagpur',
    year: '2026',
    filePath: '/assets/certificates/nptel-software-testing-2026.pdf',
    downloadFilename: 'NPTEL-Software-Testing-2026.pdf',
    imageSrc: '/assets/images/certs/nptel-software-testing.svg',
    imageAlt: 'Software testing verification shield and quality assurance circuit illustration',
    category: 'Academic / NPTEL',
    documentType: 'NPTEL Course Certificate',
  },
  {
    id: 'ybi-internship',
    number: '08',
    title: 'Data Science and Machine Learning Internship',
    organization: 'YBI Foundation',
    year: '2025',
    filePath:
      '/assets/certificates/ybi-foundation-data-science-machine-learning-internship-2025.pdf',
    downloadFilename: 'YBI-Foundation-Data-Science-Machine-Learning-Internship-2025.pdf',
    imageSrc: '/assets/images/certs/ybi-internship.svg',
    imageAlt: 'Machine learning predictive analytics and cluster boundary illustration',
    category: 'Internship & Participation',
    documentType: 'Internship Certificate (2 Weeks · Completed 03 July 2025)',
  },
];

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  'All',
  'Technical & Cloud',
  'Academic / NPTEL',
  'Internship & Participation',
];
