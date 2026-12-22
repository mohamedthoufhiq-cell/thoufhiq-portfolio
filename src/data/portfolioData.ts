export interface Project {
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  stack: string[];
  status: string;
  githubUrl: string;
  liveUrl?: string;
  kaggleUrl?: string;
  highlight?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
}

export interface Hackathon {
  title: string;
  event: string;
  roleOrResult: string;
  year: string;
  detail: string;
  badge: string;
  projectRef?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  domain: string;
  credentialId?: string;
  year: string;
}

export interface Training {
  title: string;
  organization: string;
  type: string;
  description: string;
  skillsAcquired: string[];
}

export const profile = {
  name: "Mohamed Thoufhiq",
  fullName: "Mohamed Thoufhiq H",
  title: "AI & Data Science Undergrad · Backend & Systems Enthusiast",
  degree: "B.Tech – Artificial Intelligence and Data Science",
  college: "Dhaanish Chennai College of Engineering",
  graduation: "2024 – 2028",
  cgpa: "8.9",
  email: "mohamedthoufhiq@gmail.com",
  phone: "9942153339",
  displayPhone: "+91 99421 53339",
  location: "Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/mohamed-thoufhiq-775934328",
  github: "https://github.com/mohamedthoufhiq-cell",
  resumePath: "/Mohamed_Thoufhiq_Resume.pdf",
  bio: "Third-year B.Tech Artificial Intelligence and Data Science student with a CGPA of 8.9/10 at Dhaanish Chennai College of Engineering. Passionate about backend architecture, intelligent recommendation systems, machine learning fundamentals, and building reliable, scalable software solutions.",
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Tamil", level: "Native" },
    { name: "Malayalam", level: "Fluent" },
  ],
};

export const stats = [
  { value: "8.9", label: "Current CGPA", sublabel: "Academic Excellence" },
  { value: "2024–28", label: "B.Tech AI & DS", sublabel: "Dhaanish Chennai College of Engineering" },
  { value: "6+", label: "Projects & Architectures", sublabel: "AI, Systems & Backend" },
  { value: "4+", label: "Hackathons & Challenges", sublabel: "National & Regional" },
];

export const skillCategories = [
  {
    title: "Programming Languages",
    description: "Core languages for high-performance systems and analytics",
    skills: [
      { name: "Python", level: "Advanced", primary: true },
      { name: "SQL", level: "Intermediate (HackerRank)", primary: true },
      { name: "TypeScript", level: "Proficient", primary: true },
      { name: "JavaScript", level: "Proficient", primary: true },
      { name: "C Programming", level: "Foundational", primary: false },
    ],
  },
  {
    title: "AI & Data Science",
    description: "Machine learning workflows, data wrangling, and predictive pipelines",
    skills: [
      { name: "Machine Learning Fundamentals", level: "Active", primary: true },
      { name: "Data Analytics & EDA", level: "Specialist", primary: true },
      { name: "Pandas & NumPy", level: "Proficient", primary: true },
      { name: "Natural Language Processing (NLP)", level: "Working Knowledge", primary: true },
      { name: "Generative AI Concepts", level: "Intermediate", primary: true },
      { name: "Recommendation Logic", level: "Implemented", primary: true },
    ],
  },
  {
    title: "Backend & Databases",
    description: "Distributed architectures, scalable persistence, and async communication",
    skills: [
      { name: "Node.js", level: "Proficient", primary: true },
      { name: "Firebase & Firestore", level: "Proficient", primary: true },
      { name: "MongoDB", level: "Certified", primary: true },
      { name: "REST APIs & JSON", level: "Proficient", primary: true },
      { name: "AsyncIO & aiohttp", level: "Practical", primary: true },
    ],
  },
  {
    title: "Tools & Engineering Practices",
    description: "Developer tooling, testing suites, version control, and design",
    skills: [
      { name: "Git & GitHub", level: "Daily Driver", primary: true },
      { name: "VS Code", level: "Primary IDE", primary: false },
      { name: "Figma (UI/UX)", level: "Practical", primary: false },
      { name: "Pytest & Concurrency Testing", level: "Practical", primary: false },
      { name: "DaVinci Resolve", level: "Creative", primary: false },
    ],
  },
];

export const experiences: Experience[] = [
  {
    role: "UI/UX Intern",
    company: "CodSoft",
    period: "Dec 2025 – Jan 2026",
    type: "Virtual Internship",
    description:
      "Engineered intuitive user interface architectures, user flows, and wireframes for web applications, emphasizing human-computer interaction and responsive design systems.",
    highlights: [
      "Designed responsive wireframes and modular interface components.",
      "Conducted usability flows to optimize clarity and navigation speed.",
      "Collaborated on visual hierarchy and accessible color contrast patterns.",
    ],
  },
  {
    role: "Social Media Marketing Intern",
    company: "Inamigos Solution",
    period: "Dec 2025 – Jan 2026",
    type: "Internship",
    description:
      "Analyzed digital engagement metrics, crafted data-backed media distribution strategies, and optimized outreach for community interaction.",
    highlights: [
      "Extracted performance patterns from engagement analytics.",
      "Curated structured communication strategies to expand outreach.",
      "Reported data trends to guide marketing initiatives.",
    ],
  },
  {
    role: "Cloud Computing Intern",
    company: "CodTech",
    period: "Nov 2025 – Dec 2025",
    type: "Virtual Internship",
    description:
      "Explored cloud architecture paradigms, infrastructure orchestration, cloud security basics, and virtual compute instance deployments.",
    highlights: [
      "Worked with fundamental cloud compute, storage, and networking layers.",
      "Practiced deploying applications to virtualized cloud hosting environments.",
      "Studied cloud resilience, scaling mechanisms, and access management.",
    ],
  },
  {
    role: "Incoming Intern (Onboarding)",
    company: "Labmentix",
    period: "Nov 2026",
    type: "Internship (Selected)",
    description:
      "Selected for specialized engineering and technology onboarding covering collaborative software workflows, modern engineering tools, and systems.",
    highlights: [
      "Underwent pre-joining orientation and developer workflow setup.",
      "Engaged in technical preparation for upcoming production projects.",
    ],
  },
];

export const projects: Project[] = [
  {
    number: "01",
    title: "Innovation DNA",
    category: "EDTECH · AI · STUDENT OPERATING SYSTEM",
    tagline: "Intelligent Student Operating System for Skill Development & Growth",
    description:
      "An AI-powered Student Operating System engineered to help undergraduates systematically build their professional profile, develop technical skills, discover high-fit opportunities, and accelerate their career progress.",
    features: [
      "Innovation Passport for multi-dimensional achievement & evidence logging",
      "AI-driven student recommendation system tailored to skill gaps and goals",
      "Comprehensive Hackathon, project collaboration, and career hub",
      "Dynamic learning roadmaps with continuous progression tracking",
    ],
    stack: ["React", "TypeScript", "Firebase", "Firestore", "AI"],
    status: "In Development",
    githubUrl: "https://github.com/mohamedthoufhiq-cell",
    highlight: true,
  },
  {
    number: "02",
    title: "Student Intelligence Core",
    category: "RECOMMENDATION ENGINE · ALGORITHMS",
    tagline: "Multi-Criteria Evaluation Engine for Student Opportunity Ranking",
    description:
      "A recommendation engine written in TypeScript that models and evaluates student profiles, demonstrated evidence, skill proficiencies, and ambitions to score and rank opportunities with personalized rationale.",
    features: [
      "Student profile, taxonomy, and verifiable evidence data modeling",
      "Multi-factor scoring algorithm weighting relevance, deadlines, and prerequisites",
      "Dynamic skill and career goal matching with clear fit explanation",
      "Comprehensive test suite validating edge cases and ranking stability",
    ],
    stack: ["TypeScript", "Algorithms", "Recommendation Systems", "Data Structures"],
    status: "Implemented & Tested",
    githubUrl: "https://github.com/mohamedthoufhiq-cell",
    highlight: true,
  },
  {
    number: "03",
    title: "MEDSEAL",
    category: "HEALTHTECH · AI PRIVACY · HACKZ’26",
    tagline: "Clinical Evidence Intelligence Engine & Privacy-Preserving Health Platform",
    description:
      "A proposed healthcare intelligence and trust platform designed to address fragmented healthcare documentation by integrating a Clinical Evidence Intelligence Engine with strict data privacy guarantees. Proposed for HACKZ’26.",
    features: [
      "Clinical Evidence Intelligence Engine concept for record consolidation",
      "Hybrid AI architecture combining semantic NLP with deterministic rules",
      "Zero-compromise privacy-first architecture protecting patient confidentiality",
      "LLM summarization coupled with verifiable medical ontology guardrails",
    ],
    stack: ["AI", "NLP", "LLM Guardrails", "Healthcare Security", "System Architecture"],
    status: "Concept & Development (HACKZ’26 Proposal)",
    githubUrl: "https://github.com/mohamedthoufhiq-cell",
    highlight: true,
  },
  {
    number: "04",
    title: "Python Rate Limiter",
    category: "BACKEND SYSTEMS · HIGH PERFORMANCE",
    tagline: "Dual-Policy High-Throughput Rate Limiting Engine for LLM Gateways",
    description:
      "A Python rate-limiting system implementing Sliding Window and Token Bucket policies designed for high-concurrency API gateways. Built with memory-efficient deque structures and tested against heavy asynchronous load.",
    features: [
      "Configurable Sliding Window and Token Bucket throttling policies",
      "High-throughput deque-based sliding window minimizing memory allocation",
      "Asynchronous HTTP API built on aiohttp with structured JSON error responses",
      "Comprehensive pytest test suite covering edge-case bursts and concurrent clients",
    ],
    stack: ["Python", "AsyncIO", "aiohttp", "Pytest", "Data Structures"],
    status: "Implemented & Tested",
    githubUrl: "https://github.com/mohamedthoufhiq-cell/python-rate-limiter",
    highlight: true,
  },
  {
    number: "05",
    title: "Aquarhythm",
    category: "AI · WATER MANAGEMENT · ATOMQUEST 2026",
    tagline: "AI-Oriented Water Conservation & Resource Optimization Concept",
    description:
      "Originally conceived as AquaGuard AI and evolved into Aquarhythm, this initiative was submitted for Round 1 of AtomQuest 2026, presenting an algorithmic approach to water resource monitoring and intelligent distribution.",
    features: [
      "Algorithmic modeling of municipal and institutional water distribution",
      "Predictive anomaly detection framework for leakages and over-utilization",
      "Data-driven resource balancing concept submitted for AtomQuest 2026 Round 1",
    ],
    stack: ["AI", "Sustainability Tech", "Predictive Analytics", "System Design"],
    status: "AtomQuest 2026 Round 1 Submitted",
    githubUrl: "https://github.com/mohamedthoufhiq-cell",
  },
  {
    number: "06",
    title: "Google Quantum AI Circuit Compilation",
    category: "QUANTUM COMPUTING · KAGGLE COMPETITION",
    tagline: "Verifiable Circuit Compilation Pipeline Verified Against Official Benchmarks",
    description:
      "A technical case study and submission package for the Google Quantum AI Kaggle Competition, focused on verifiable quantum circuit compilation. The pipeline passed DQI, Inverse Square Root, and DFTHCSOS benchmark verifiers.",
    features: [
      "End-to-end verifiable quantum circuit compilation pipeline",
      "Successfully passed DQI, Inverse Square Root, and DFTHCSOS benchmark verification",
      "Achieved a 1.00000 score on the public leaderboard (Rank 3367 snapshot, Nov 2026)",
      "Published reproducible Kaggle notebook and accompanying repository",
    ],
    stack: ["Python", "Quantum Algorithms", "Kaggle", "Verification Systems"],
    status: "Kaggle Competition Entry (Score 1.00000)",
    githubUrl: "https://github.com/mohamedthoufhiq-cell/google-quantum-ai-circuit-compilation",
    kaggleUrl: "https://www.kaggle.com/code/mohamedthoufhiq/notebook0c18b2c9cf",
  },
];

export const hackathons: Hackathon[] = [
  {
    title: "Second Runner-Up",
    event: "Adi Shankara Institute Hackathon 2026",
    roleOrResult: "2nd Runner-Up Award",
    year: "2026",
    detail:
      "Recognized on the podium at Adi Shankara Institute of Engineering & Technology, Kerala, for developing a high-impact technical solution under intensive hackathon time constraints.",
    badge: "Podium Finish",
  },
  {
    title: "Smart India Hackathon 2026 (SIH 2026)",
    event: "CAREVOICE AI · Problem Statement SIH26047",
    roleOrResult: "National Participant",
    year: "2026",
    detail:
      "Designed and proposed CAREVOICE AI, an intelligent healthcare accessibility and vocal synthesis system addressing problem statement SIH26047 at India's premier nationwide hackathon.",
    badge: "National Hackathon",
    projectRef: "CAREVOICE AI",
  },
  {
    title: "AtomQuest 2026",
    event: "Aquarhythm (AquaGuard AI)",
    roleOrResult: "Round 1 Submission",
    year: "2026",
    detail:
      "Formulated and submitted the Aquarhythm AI water conservation and intelligent resource distribution proposal for Round 1 of the AtomQuest 2026 challenge.",
    badge: "Innovation Challenge",
    projectRef: "Aquarhythm",
  },
  {
    title: "HACKZ’26",
    event: "MEDSEAL Platform Proposal",
    roleOrResult: "Project Proposal Submission",
    year: "2026",
    detail:
      "Submitted the comprehensive MEDSEAL proposal featuring a Clinical Evidence Intelligence Engine and privacy-first hybrid AI architecture for HACKZ’26.",
    badge: "HealthTech Submission",
    projectRef: "MEDSEAL",
  },
  {
    title: "Google Quantum AI Competition",
    event: "Kaggle Technical Case Study",
    roleOrResult: "Verified Submission (Score: 1.00000)",
    year: "2026",
    detail:
      "Authored a verified quantum circuit compilation solution passing all primary benchmark verifiers with a top 1.00000 score on the public competition leaderboard.",
    badge: "Kaggle Challenge",
    projectRef: "Google Quantum AI",
  },
];

export const achievements = [
  {
    metric: "Second Runner-Up",
    title: "Adi Shankara Institute Hackathon 2026",
    description: "Awarded podium finish among regional engineering teams in Kerala.",
    highlight: true,
  },
  {
    metric: "1.00000",
    title: "Google Quantum AI Kaggle Score",
    description: "Perfect benchmark pass across DQI, InvSqrt, and DFTHCSOS verifiers.",
    highlight: true,
  },
  {
    metric: "8.9 / 10",
    title: "B.Tech CGPA Excellence",
    description: "Consistently maintained top academic standing in AI & Data Science.",
    highlight: true,
  },
  {
    metric: "SIH26047",
    title: "Smart India Hackathon 2026",
    description: "Selected participant for national-level healthcare AI solution design.",
    highlight: false,
  },
];

export const certifications: Certification[] = [
  {
    name: "SQL (Intermediate)",
    issuer: "HackerRank",
    domain: "Databases & Complex Queries",
    year: "Verified",
  },
  {
    name: "30 Days MasterClass in Data Analytics",
    issuer: "NoviTech R&D Private Limited",
    domain: "Data Analysis & Business Intelligence",
    year: "Verified",
  },
  {
    name: "MongoDB Certification",
    issuer: "MongoDB",
    domain: "NoSQL Database & Document Modeling",
    year: "Verified",
  },
  {
    name: "Python Completion Certificate",
    issuer: "Python",
    domain: "Core & Advanced Python Programming",
    year: "Verified",
  },
  {
    name: "Quantum — Data Analytics Job Simulation",
    issuer: "Forage",
    domain: "Customer Analytics & Statistical Testing",
    year: "Verified",
  },
  {
    name: "Tata — GenAI Powered Data Analytics Job Simulation",
    issuer: "Forage",
    domain: "Generative AI, Business Insights & Visualizations",
    year: "Verified",
  },
];

export const trainings: Training[] = [
  {
    title: "Tata GenAI Powered Data Analytics Simulation",
    organization: "Tata Group · Forage",
    type: "Virtual Experience Program",
    description:
      "Completed real-world business simulation analyzing large datasets, synthesizing actionable executive insights, and leveraging generative AI workflows for rapid analytical reporting.",
    skillsAcquired: ["Generative AI in Analytics", "Exploratory Data Analysis", "Executive Insights", "Data Storytelling"],
  },
  {
    title: "Quantum Data Analytics Job Simulation",
    organization: "Quantium · Forage",
    type: "Industry Job Simulation",
    description:
      "Analyzed supermarket transaction data, benchmarked trial and control stores using statistical metrics, and presented data-driven recommendations for commercial decision-making.",
    skillsAcquired: ["Statistical Testing", "Retail Analytics", "Trial Store Benchmarking", "Data Validation"],
  },
  {
    title: "30 Days MasterClass in Data Analytics",
    organization: "NoviTech R&D Private Limited",
    type: "Intensive 30-Day Training",
    description:
      "Immersive 30-day curriculum covering Python data libraries, SQL query optimization, data cleaning, exploratory data analysis, and dashboard visualization techniques.",
    skillsAcquired: ["Python Analytics", "Pandas & NumPy", "SQL Optimization", "Data Visualization"],
  },
];

export const githubSpotlights = [
  {
    name: "python-rate-limiter",
    description: "Dual-policy rate limiting engine (Sliding Window & Token Bucket) with deque optimization, aiohttp API, and pytest concurrency suite.",
    language: "Python",
    stars: "Active",
    url: "https://github.com/mohamedthoufhiq-cell/python-rate-limiter",
  },
  {
    name: "google-quantum-ai-circuit-compilation",
    description: "Verifiable circuit compilation pipeline tested on DQI, InvSqrt, and DFTHCSOS benchmarks for Google Quantum AI competition.",
    language: "Jupyter / Python",
    stars: "1.00000",
    url: "https://github.com/mohamedthoufhiq-cell/google-quantum-ai-circuit-compilation",
  },
  {
    name: "student-intelligence-core",
    description: "Multi-factor recommendation engine scoring student profiles, evidence, and opportunity fit in TypeScript.",
    language: "TypeScript",
    stars: "Tested",
    url: "https://github.com/mohamedthoufhiq-cell",
  },
  {
    name: "innovation-dna",
    description: "AI-powered student operating system featuring an Innovation Passport and personalized progression pathways.",
    language: "TypeScript / React",
    stars: "Core",
    url: "https://github.com/mohamedthoufhiq-cell",
  },
];
