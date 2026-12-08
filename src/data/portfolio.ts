export interface NavItem {
  id: string;
  label: string;
}

export interface PersonalInfoItem {
  label: string;
  value: string;
  iconName: 'user' | 'map-pin' | 'graduation-cap' | 'building' | 'calendar' | 'award' | 'briefcase';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'blue' | 'violet';
  items: {
    name: string;
    iconKey: string;
  }[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  technologies: string[];
  highlightsLabel: 'Key Achievements' | 'Key Features';
  highlights: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  githubUrl: string;
  liveDemoUrl: string;
  previewTheme: 'phishguard' | 'invoiceguard';
}

export interface InternshipInfo {
  organization: string;
  title: string;
  duration: string;
  completionDate: string;
  certificateHolder: string;
  certificateFile: string;
  certificateDownloadName: string;
  documentLabel: string;
}

export interface EducationItem {
  id: string;
  number: string;
  degree: string;
  institution: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
  status: string;
}

export const RESUME_ASSET = {
  path: '/resume.pdf',
  downloadFilename: 'Divithraj_S_Resume.pdf',
};

export const PROFILE_IMAGE = {
  path: '/assets/images/profile.webp',
  cutoutPath: '/assets/images/profile-cutout.webp',
  cinematicPath: '/assets/images/profile-cinematic.webp',
  alt: 'Portrait of Divithraj S, Software Developer',
};

export const RESUME_SUMMARY =
  'Aspiring Software Developer with knowledge of Full Stack Development, Machine Learning, and Database Management. Proficient in Java, Python, MySQL, HTML, CSS, and JavaScript through academic projects. Passionate about solving real-world problems and seeking an entry-level Software Developer role to contribute and grow in the IT industry.';

export const SOCIAL_LINKS = {
  github: 'https://github.com/Divithraj-S',
  linkedin: 'https://www.linkedin.com/in/divithraj-s',
  email: 'divithmaha1328@gmail.com',
  mailto: 'mailto:divithmaha1328@gmail.com',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'internship', label: 'Internship' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_CONTENT = {
  eyebrow: "HELLO, I'M",
  name: 'DIVITHRAJ S',
  designations: [
    'Aspiring Software Developer',
    'Full Stack Developer',
    'Machine Learning Enthusiast',
  ],
  intro:
    'Passionate about building intelligent applications, developing modern web experiences, and solving real-world problems through technology.',
};

export const ABOUT_CONTENT = {
  label: 'ABOUT ME',
  heading: 'Building Ideas Into Intelligent Solutions.',
  biography:
    'I am an aspiring Software Developer pursuing a Bachelor of Technology in Information Technology at Panimalar Engineering College. I have a strong interest in Full Stack Development, Machine Learning, and Database Management. Through academic and personal projects, I have developed practical experience in building software applications and exploring intelligent solutions. I enjoy learning emerging technologies and continuously improving my technical skills to create efficient, scalable, and user-focused applications.',
  personalInfo: [
    { label: 'Name', value: 'Divithraj S', iconName: 'user' },
    { label: 'Current Location', value: 'Chennai, Tamil Nadu, India', iconName: 'map-pin' },
    { label: 'Native Place', value: 'Perambalur, Tamil Nadu, India', iconName: 'map-pin' },
    { label: 'Degree', value: 'B.Tech Information Technology', iconName: 'graduation-cap' },
    { label: 'Institution', value: 'Panimalar Engineering College', iconName: 'building' },
    { label: 'Graduation', value: '2027', iconName: 'calendar' },
    { label: 'CGPA', value: '8.4/10', iconName: 'award' },
    { label: 'Career Interest', value: 'Software Development', iconName: 'briefcase' },
  ] satisfies PersonalInfoItem[],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages used for algorithms, backend logic, and ML workflows',
    accent: 'blue',
    items: [
      { name: 'Java', iconKey: 'java' },
      { name: 'Python', iconKey: 'python' },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    subtitle: 'Foundational frontend standards for structured, responsive interfaces',
    accent: 'violet',
    items: [
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'JavaScript', iconKey: 'javascript' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational data modeling, querying, and persistence',
    accent: 'blue',
    items: [{ name: 'MySQL', iconKey: 'mysql' }],
  },
  {
    id: 'tools',
    title: 'Tools and Platforms',
    subtitle: 'Version control, collaborative repositories, and IDEs',
    accent: 'violet',
    items: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Eclipse', iconKey: 'eclipse' },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    subtitle: 'Software engineering foundations and applied intelligence principles',
    accent: 'blue',
    items: [
      { name: 'Object-Oriented Programming', iconKey: 'oop' },
      { name: 'CRUD Operations', iconKey: 'crud' },
      { name: 'Responsive Web Design', iconKey: 'responsive' },
      { name: 'Basic Machine Learning Concepts', iconKey: 'ml' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'phishguard-ai',
    number: '01',
    title: 'Reducing False Positives in Phishing Email Detection',
    shortTitle: 'PhishGuard AI',
    category: 'Machine Learning & Email Security',
    description:
      'Developed a hybrid Machine Learning and rule-based phishing email detection system to reduce false positives and improve email classification reliability.',
    technologies: ['Python', 'Scikit-learn', 'NLP', 'Random Forest', 'Logistic Regression'],
    highlightsLabel: 'Key Achievements',
    highlights: [
      '94% accuracy',
      '2.86% false positive rate',
      'SpamAssassin dataset',
      'Email preprocessing',
      'Feature engineering',
      'Machine learning classification',
    ],
    metrics: [
      { label: 'Classification Accuracy', value: '94%' },
      { label: 'False Positive Rate', value: '2.86%' },
    ],
    githubUrl: 'https://github.com/Divithraj-S/phishguard-ai',
    liveDemoUrl: 'https://phishguard-web-sage.vercel.app/',
    previewTheme: 'phishguard',
  },
  {
    id: 'intelligent-invoice-guard',
    number: '02',
    title: 'Intelligent Automation System for Invoice Fraud Detection',
    shortTitle: 'Intelligent Invoice Guard',
    category: 'OCR, Automation & Anomaly Detection',
    description:
      'Developed an automated invoice fraud detection system using OCR and Machine Learning to identify suspicious invoices, calculate fraud scores, and automate email alerts.',
    technologies: ['Python', 'OCR', 'UiPath', 'Isolation Forest', 'Streamlit'],
    highlightsLabel: 'Key Features',
    highlights: [
      'OCR-based invoice processing',
      'Anomaly detection',
      'Fraud scoring',
      'Automated email alerts',
      'Streamlit dashboard for analysis and reporting',
    ],
    metrics: [
      { label: 'Detection Engine', value: 'Isolation Forest' },
      { label: 'Workflow Pipeline', value: 'OCR + UiPath' },
    ],
    githubUrl: 'https://github.com/Divithraj-S/intelligent-invoice-guard',
    liveDemoUrl: 'https://invoice-fraud-detection.vercel.app/',
    previewTheme: 'invoiceguard',
  },
];

export const INTERNSHIP: InternshipInfo = {
  organization: 'YBI Foundation',
  title: 'Data Science and Machine Learning',
  duration: '2 Weeks',
  completionDate: '03 July 2025',
  certificateHolder: 'Divithraj S',
  certificateFile:
    '/assets/certificates/ybi-foundation-data-science-machine-learning-internship-2025.pdf',
  certificateDownloadName:
    'YBI-Foundation-Data-Science-Machine-Learning-Internship-2025.pdf',
  documentLabel: 'Verified Internship Certificate (PDF)',
};

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'btech-it',
    number: '01',
    degree: 'B.Tech Information Technology',
    institution: 'Panimalar Engineering College',
    duration: '2023–2027',
    scoreLabel: 'CGPA',
    scoreValue: '8.4/10',
    status: 'Currently Pursuing',
  },
  {
    id: 'higher-secondary',
    number: '02',
    degree: 'Higher Secondary (State Board)',
    institution: 'Sri Ramakrishna Boys Matric Hr. Sec. School, Perambalur',
    duration: '2022–2023',
    scoreLabel: 'Percentage',
    scoreValue: '77.7%',
    status: 'Completed',
  },
];

export const ACHIEVEMENTS_LIST: string[] = [
  'Solved Java programming problems on HackerRank and LeetCode.',
  'Completed certifications from Oracle, NPTEL, Infosys Springboard, and TCS iON.',
  'Active participant in technical workshops and coding events.',
];

export const LANGUAGES_LIST: string[] = ['Tamil', 'English'];

export const CONTACT_CONTENT = {
  heading: "LET'S BUILD SOMETHING GREAT TOGETHER.",
  description:
    "Have an opportunity, collaboration, or interesting project in mind? Let's connect.",
  currentLocation: 'Chennai, Tamil Nadu, India',
  nativePlace: 'Perambalur, Tamil Nadu, India',
};

export const FOOTER_CONTENT = {
  name: 'DIVITHRAJ S',
  tagline: 'Designed with passion. Built with technology.',
  copyright: '© 2026 Divithraj S. All Rights Reserved.',
};
