import { ExperienceItem, ProjectItem, ReelHighlight, SkillItem } from '../types/portfolio';

/**
 * Easy-to-replace personal assets configuration.
 * - Drop your portrait photo into /public/images/profile.jpg and set `profileImage: '/images/profile.jpg'`
 * - Drop your PDF resume into /public/resume/Om_Jitendra_Chakravarti_Resume.pdf and set `resumePdfUrl`
 */
export const PORTFOLIO_ASSETS = {
  profileImage: '/src/assets/images/om_hero_cutout_1798271381091.jpg' as string,
  reelAudio: '/assets/aistudio/output_5faa2a6d.mp3' as string,
  resumePdfUrl: '' as string, // e.g., '/resume/Om_Jitendra_Chakravarti_Resume.pdf'
};

export const PERSONAL_INFO = {
  name: 'Om Jitendra Chakravarti',
  shortMark: 'Om C',
  roleLine: 'Data Scientist | AI & GenAI Engineer | Data Analyst',
  heroSolid: "Hi, I'm Om",
  heroOutlineTop: 'Data Scientist',
  heroOutlineBottom: '& AI Engineer',
  heroIntro:
    'Building predictive models, local-first RAG systems, and decision-ready analytics dashboards with Python, SQL, Machine Learning, and modern GenAI architectures.',
  location: 'Mumbai, India',
  email: 'Om.chakravarti2005@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/DataScientistOM',
  linkedinDisplay: 'linkedin.com/in/DataScientistOM',
  githubUrl: 'https://github.com/OmChakravarti05',
  githubDisplay: 'github.com/OmChakravarti05',
  substackUrl: 'https://substack.com/@omchakravarti',
  substackDisplay: 'substack.com/@omchakravarti',
  availability: 'Open to opportunities',
};

export const EDUCATION = {
  degree: 'B.Sc. Data Science',
  institution: 'Mumbai University',
  graduationYear: '2026',
  cgpi: '8.85',
  scale: '10.0',
  focusAreas: [
    'Probability & Statistical Inference',
    'Machine Learning & Predictive Modeling',
    'Database Management & SQL',
    'Data Visualization & Business Intelligence',
    'Applied Python & Analytical Workflows',
  ],
};

export const REEL_HIGHLIGHTS: ReelHighlight[] = [
  {
    id: 1,
    label: 'Introduction',
    startTime: 0,
    endTime: 5,
    text: "Hello, and welcome to my portfolio. I'm Om Chakravarti, a Data Science graduate from Mumbai University.",
  },
  {
    id: 2,
    label: 'Origin',
    startTime: 5,
    endTime: 9,
    text: 'My journey started with a strong interest in data, technology, and problem solving.',
  },
  {
    id: 3,
    label: 'Core Skills',
    startTime: 9,
    endTime: 14.5,
    text: 'During my academic journey, I developed practical skills in Python, SQL, Power BI, and Machine Learning through hands-on projects.',
  },
  {
    id: 4,
    label: 'Current Role',
    startTime: 14.5,
    endTime: 21.5,
    text: "Currently, I'm working as a Data Analyst at NMD InfoTech, where I work with data analysis, database management, predictive modeling, and business intelligence.",
  },
  {
    id: 5,
    label: 'Goal',
    startTime: 21.5,
    endTime: 29,
    text: 'Looking ahead, my goal is to grow at the intersection of Data Science, Artificial Intelligence, and Generative AI, while building practical solutions that solve real-world business problems.',
  },
  {
    id: 6,
    label: 'Closing',
    startTime: 29,
    endTime: 40,
    text: 'Thank you for visiting my portfolio. I hope you enjoy exploring my work.',
  },
];

export const SKILLS: SkillItem[] = [
  // Data & BI
  {
    name: 'Python',
    category: 'Data & BI',
    group: 'Core Languages & Analytics',
    summary: 'Data wrangling, automation scripts, modeling workflows, and backend APIs.',
  },
  {
    name: 'Pandas',
    category: 'Data & BI',
    group: 'Core Languages & Analytics',
    summary: 'Structured dataset cleaning, feature transformation, and exploratory analysis.',
  },
  {
    name: 'SQL',
    category: 'Data & BI',
    group: 'Core Languages & Analytics',
    summary: 'Analytical querying, joins, aggregations, CTEs, and data validation checks.',
  },
  {
    name: 'MySQL',
    category: 'Data & BI',
    group: 'Core Languages & Analytics',
    summary: 'Relational schema querying and structured storage for analytics datasets.',
  },
  {
    name: 'Power BI',
    category: 'Data & BI',
    group: 'Core Languages & Analytics',
    summary: 'Interactive executive dashboards, KPI reporting views, and visual storytelling.',
  },
  {
    name: 'Excel',
    category: 'Data & BI',
    group: 'Core Languages & Analytics',
    summary: 'Tabular reporting, pivot analysis, formula modeling, and data QA.',
  },

  // Machine Learning
  {
    name: 'Machine Learning',
    category: 'Machine Learning',
    group: 'Predictive Modeling',
    summary: 'Supervised regression, classification, evaluation metrics, and baseline comparison.',
  },
  {
    name: 'Scikit-learn',
    category: 'Machine Learning',
    group: 'Predictive Modeling',
    summary: 'Preprocessing pipelines, Gradient Boosting, cross-validation, and error diagnostics.',
  },

  // GenAI & RAG
  {
    name: 'LangChain',
    category: 'GenAI & RAG',
    group: 'Applied GenAI Stack',
    summary: 'Retrieval orchestration, prompt chaining, document splitting, and RAG pipelines.',
  },
  {
    name: 'RAG',
    category: 'GenAI & RAG',
    group: 'Applied GenAI Stack',
    summary: 'Retrieval-augmented generation with grounded context and source-referenced answers.',
  },
  {
    name: 'LLMs',
    category: 'GenAI & RAG',
    group: 'Applied GenAI Stack',
    summary: 'Local model inference workflows including Ollama (Llama 3.2:3b) integration.',
  },
  {
    name: 'Vector Databases',
    category: 'GenAI & RAG',
    group: 'Applied GenAI Stack',
    summary: 'Semantic embedding storage, similarity search, and hybrid retrieval design.',
  },

  // Backend & Data Engineering
  {
    name: 'FastAPI',
    category: 'Backend & Data Eng',
    group: 'Systems & Delivery',
    summary: 'Typed REST services, authentication routes, and ML/RAG inference endpoints.',
  },
  {
    name: 'Streamlit',
    category: 'Backend & Data Eng',
    group: 'Systems & Delivery',
    summary: 'Rapid Python-native interactive interfaces for document Q&A and analytics.',
  },
  {
    name: 'PostgreSQL',
    category: 'Backend & Data Eng',
    group: 'Systems & Delivery',
    summary: 'Relational persistence, structured metadata, and production-style querying.',
  },
  {
    name: 'pgvector',
    category: 'Backend & Data Eng',
    group: 'Systems & Delivery',
    summary: 'In-database vector indexing and cosine similarity queries inside PostgreSQL.',
  },
  {
    name: 'Git',
    category: 'Backend & Data Eng',
    group: 'Systems & Delivery',
    summary: 'Branching, version history, and structured iterative code management.',
  },
  {
    name: 'GitHub',
    category: 'Backend & Data Eng',
    group: 'Systems & Delivery',
    summary: 'Repository hosting, collaboration workflows, and project documentation.',
  },
  {
    name: 'ETL & Data Pipelines',
    category: 'Backend & Data Eng',
    group: 'Systems & Delivery',
    summary: 'Ingestion, cleaning, schema normalization, and repeatable analytical preparation.',
  },
  {
    name: 'Snowflake',
    category: 'Backend & Data Eng',
    group: 'Systems & Delivery',
    summary: 'Cloud data warehousing, SQL analytics, and structured data platform workflows.',
  },
  {
    name: 'Databricks',
    category: 'Backend & Data Eng',
    group: 'Systems & Delivery',
    summary: 'Lakehouse analytics, collaborative notebooks, and scalable data/ML engineering.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    index: '01',
    role: 'Graduate Engineer Trainee',
    organization: 'NMD InfoTech',
    period: 'January 2026 – June 2026',
    description:
      'Built foundational engineering and analytics execution across internal datasets, SQL querying, and reporting workflows.',
    responsibilities: [
      'Supported structured data cleaning, validation, and preparation tasks across project datasets.',
      'Wrote SQL queries to inspect, join, and verify relational records for reporting deliverables.',
      'Assisted with ETL pipeline documentation and recurring analytics maintenance.',
      'Collaborated with team members to translate reporting needs into consistent tabular outputs.',
    ],
    tools: ['Python', 'SQL', 'MySQL', 'Excel', 'ETL'],
    tiltDeg: 3.5,
    align: 'right',
  },
  {
    index: '02',
    role: 'Data Analyst',
    organization: 'NMD InfoTech',
    period: 'July 2026 – Present',
    description:
      'Delivering ongoing analytical reporting, structured data workflows, and clear visual summaries to support business decisions.',
    responsibilities: [
      'Analyze relational and flat-file datasets using Python, Pandas, SQL, and Excel.',
      'Build and maintain interactive Power BI dashboards and recurring KPI reports.',
      'Ensure consistency and quality across data extraction and transformation steps.',
      'Present concise findings and structured visual insights to stakeholders.',
    ],
    tools: ['Python', 'Pandas', 'SQL', 'Power BI', 'Excel'],
    tiltDeg: -3,
    align: 'left',
  },
  {
    index: '03',
    role: 'B.Sc. Data Science',
    organization: 'Mumbai University',
    period: '2023 – 2026 · CGPI 8.85',
    description:
      'Completed undergraduate degree in Data Science alongside applied capstone work in predictive modeling and local-first RAG engineering.',
    responsibilities: [
      'Graduated in 2026 with a Final CGPI of 8.85 on a 10.0 scale.',
      'Applied statistical reasoning and machine learning methods to real-world cybersecurity incident datasets.',
      'Explored local-first Generative AI architectures using LangChain, pgvector, and Ollama.',
    ],
    tools: ['Statistics', 'Machine Learning', 'Scikit-learn', 'LangChain', 'PostgreSQL'],
    tiltDeg: 2.5,
    align: 'right',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cybersecurity-threat-analytics',
    title: 'Cybersecurity Threat Analytics & Severity Prediction',
    categoryLabel: 'Predictive Analytics & BI',
    filterGroups: ['Featured', 'GenAI & ML', 'Analytics & BI'],
    featured: true,
    status: 'Completed',
    artworkType: 'cybersecurity',
    shortDescription:
      'Predictive severity modeling and interactive threat intelligence dashboards built on cybersecurity incident datasets.',
    fullDescription:
      'End-to-end analytics and machine learning workflow analyzing cybersecurity incident datasets. Combines relational preprocessing in MySQL, supervised severity regression using Gradient Boosting in Python, and interactive Power BI dashboards for exploring incident patterns.',
    highlights: [
      'Processed and modeled the 3,415 × 85 main cybersecurity incident dataset alongside supporting tables.',
      'Trained a Gradient Boosting regressor achieving R² of 0.79 on severity prediction.',
      'Reduced mean absolute error to 0.41 compared against a 1.46 baseline error.',
      'Structured analytical outputs in MySQL and built interactive Power BI reporting views.',
    ],
    metrics: [
      { label: 'Main Dataset', value: '3,415 × 85', detail: 'Incident records & features' },
      { label: 'R² Score', value: '0.79', detail: 'Gradient Boosting' },
      { label: 'MAE', value: '0.41', detail: 'vs. 1.46 baseline' },
    ],
    stack: ['Python', 'MySQL', 'Power BI', 'Gradient Boosting', 'Pandas', 'Scikit-learn'],
    githubLabel: 'View GitHub Profile',
    githubUrl: PERSONAL_INFO.githubUrl,
  },
  {
    id: 'personal-data-intelligence-vault',
    title: 'Personal Data Intelligence Vault',
    categoryLabel: 'Local-First Document RAG',
    filterGroups: ['Featured', 'GenAI & ML'],
    featured: true,
    status: 'Completed',
    artworkType: 'vault',
    shortDescription:
      'Privacy-focused, local-first document RAG application with FastAPI, Streamlit, LangChain, PostgreSQL/pgvector, and Ollama Llama 3.2:3b.',
    fullDescription:
      'A local-first document intelligence system engineered for secure personal and organizational knowledge retrieval without relying on cloud LLM APIs. Built intentionally with a Python-native Streamlit interface backed by FastAPI, LangChain retrieval pipelines, PostgreSQL with pgvector embeddings, and local Ollama inference using Llama 3.2:3b.',
    highlights: [
      'JWT authentication and access control lists (ACL) with revocable document sharing.',
      'Encrypted document storage combined with automated PII detection safeguards.',
      'Semantic chunking and vector retrieval using LangChain, PostgreSQL, and pgvector.',
      'Grounded, source-referenced answers powered locally by Ollama Llama 3.2:3b.',
    ],
    metrics: [
      { label: 'Local Model', value: 'Llama 3.2:3b', detail: 'via Ollama' },
      { label: 'Vector Store', value: 'pgvector', detail: 'PostgreSQL extension' },
      { label: 'Security', value: 'JWT · ACL', detail: 'Encrypted & PII-aware' },
    ],
    stack: ['Streamlit', 'FastAPI', 'LangChain', 'PostgreSQL', 'pgvector', 'Ollama'],
    architectureNote:
      'Retains its original Python-native architecture (Streamlit UI + FastAPI backend) — React is not used in this application.',
    githubLabel: 'View GitHub Profile',
    githubUrl: PERSONAL_INFO.githubUrl,
  },
  {
    id: 'automotive-demand-intelligence',
    title: 'Automotive Demand Intelligence',
    categoryLabel: 'Time-Series Forecasting',
    filterGroups: ['Featured', 'GenAI & ML', 'Analytics & BI'],
    featured: true,
    status: 'In Development',
    artworkType: 'automotive',
    shortDescription:
      'Automotive registration analysis and demand forecasting project spanning 32,808 processed records across 57 areas and 8 drivetrains.',
    fullDescription:
      'An active analytical and forecasting project examining regional automotive registration trends and drivetrain adoption. Currently in development — focusing on data preparation, time-series feature exploration, machine learning forecasting experiments, and Power BI visualization design rather than a finished production deployment.',
    highlights: [
      'Cleaned and structured 32,808 automotive registration records for multi-segment analysis.',
      'Covers 57 geographic areas and 8 drivetrain categories for comparative demand tracking.',
      'Exploring time-series analysis and machine learning forecasting approaches in Python.',
      'Status: Actively in development; not yet deployed as a completed production system.',
    ],
    metrics: [
      { label: 'Processed Records', value: '32,808', detail: 'Registration entries' },
      { label: 'Coverage', value: '57 Areas', detail: 'Multi-region scope' },
      { label: 'Segments', value: '8 Drivetrains', detail: 'Comparative breakdown' },
    ],
    stack: ['Python', 'Time-Series Analysis', 'Machine Learning', 'Power BI', 'Pandas'],
    githubLabel: 'View GitHub Profile',
    githubUrl: PERSONAL_INFO.githubUrl,
  },
  {
    id: 'customer-churn-prediction',
    title: 'Customer Churn Prediction',
    categoryLabel: 'Machine Learning',
    filterGroups: ['GenAI & ML'],
    featured: false,
    status: 'Case Study',
    artworkType: 'churn',
    shortDescription:
      'Classification pipeline analyzing customer tenure, usage patterns, and retention drivers to identify accounts at risk of churning.',
    fullDescription:
      'Supervised machine learning study focused on exploratory churn analysis, categorical encoding, imbalanced-class handling, and model evaluation using Python and Scikit-learn.',
    highlights: [
      'Exploratory analysis identifying key behavioral features associated with attrition.',
      'Structured preprocessing and model comparison using Scikit-learn pipelines.',
      'Clear reporting of classification evaluation trade-offs for retention teams.',
    ],
    stack: ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning'],
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    categoryLabel: 'GenAI & NLP',
    filterGroups: ['GenAI & ML'],
    featured: false,
    status: 'Case Study',
    artworkType: 'resume',
    shortDescription:
      'LLM-assisted resume evaluation workflow comparing candidate skills and document sections against structured role descriptions.',
    fullDescription:
      'Document parsing and prompt-driven analysis concept exploring how structured extraction and semantic matching help surface skill gaps and keyword alignment clearly.',
    highlights: [
      'Structured text extraction from resume documents into clean comparison fields.',
      'Role-requirement alignment checks highlighting covered vs. missing competencies.',
      'Designed around concise, readable feedback for iterative improvement.',
    ],
    stack: ['Python', 'LLMs', 'LangChain', 'Streamlit'],
  },
  {
    id: 'sales-analytics-dashboard',
    title: 'Sales Analytics Dashboard',
    categoryLabel: 'Business Intelligence',
    filterGroups: ['Analytics & BI'],
    featured: false,
    status: 'Case Study',
    artworkType: 'sales',
    shortDescription:
      'Interactive sales reporting dashboard tracking revenue trends, regional comparisons, product categories, and period-over-period views.',
    fullDescription:
      'Business intelligence dashboard built to organize transactional sales tables into interactive sliceable views across regions, channels, and product segments.',
    highlights: [
      'Data cleaning and aggregation workflows structured using SQL and Excel.',
      'Multi-page Power BI layout supporting cross-filtering across regions and categories.',
      'Focus on clean visual hierarchy and legible KPI presentation.',
    ],
    stack: ['Power BI', 'SQL', 'Excel', 'Pandas'],
  },
  {
    id: 'banking-data-analytics',
    title: 'Banking Data Analytics',
    categoryLabel: 'SQL & Analytics',
    filterGroups: ['Analytics & BI'],
    featured: false,
    status: 'Case Study',
    artworkType: 'banking',
    shortDescription:
      'Analytical exploration of banking accounts, transaction volumes, and customer segmentation using SQL, Python, and dashboard visuals.',
    fullDescription:
      'Structured financial dataset analysis highlighting account activity distributions, transaction patterns, and segment summaries for clear stakeholder reporting.',
    highlights: [
      'SQL querying across normalized customer, account, and transaction tables.',
      'Exploratory summary visuals covering balances, activity bands, and trends.',
      'Clean documentation of analytical assumptions and query logic.',
    ],
    stack: ['SQL', 'MySQL', 'Python', 'Power BI'],
  },
];

export const CORE_TECH_LOGOS = [
  'Python',
  'SQL',
  'Power BI',
  'Scikit-learn',
  'LangChain',
  'PostgreSQL',
  'Docker',
  'Git/GitHub',
  'CI/CD for ML pipelines',
  'MLOps / LLMOps',
  'Snowflake',
  'Databricks',
];
