export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: "AI & Security" | "Computer Vision" | "Full-Stack & Data" | "Mobile / P2P";
  year: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  github: string;
  live?: string;
  image?: string;
  highlights: string[];
  initialLikes: number;
}

export interface SkillGroup {
  category: string;
  shortLabel: string;
  items: {
    name: string;
    level: "Core" | "Proficient" | "Exploring";
  }[];
}

export interface RadarMetric {
  axis: string;
  score: number;
  fullMark: number;
  detail: string;
}

export interface JourneyItem {
  id: string;
  tab: "Education" | "Focus Areas" | "Milestones";
  period: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export const profileInfo = {
  name: "S Meghana Reddy",
  shortName: "MEGHANA",
  role: "AI/ML Engineer & Full-Stack Developer",
  degree: "B.Tech CSE — AI & Machine Learning",
  status: "Open to AI/ML & SWE Internships",
  email: "singareddymeghanareddy@gmail.com",
  github: "https://github.com/meghanasingareddy",
  leetcode: "https://leetcode.com/u/meghanasingareddy/",
  linkedin: "https://www.linkedin.com/in/meghana-reddy-singareddy-030527292/",
  typewriterRoles: [
    "Federated Learning Security",
    "Real-Time Computer Vision",
    "Full-Stack AI Applications",
    "Offline P2P Systems",
  ],
  bioShort:
    "I build software across artificial intelligence, modern web infrastructure, and interactive digital products — pairing deep technical rigor with clean interfaces.",
  bioParagraphs: [
    "I am a Computer Science engineering student specializing in Artificial Intelligence and Machine Learning. I focus on building software that bridges complex backend algorithms with clean, accessible user interfaces.",
    "My work spans federated learning security, computer vision systems, and full-stack web applications. I am drawn to problems that require deep technical understanding and translate them into intuitive digital experiences.",
    "Currently expanding my foundations in system design, data structures (200+ DSA problems), and applied ML models while seeking internship opportunities to ship impactful software.",
  ],
  heroStats: [
    { value: "5+", label: "Featured Builds" },
    { value: "200+", label: "DSA Problems" },
    { value: "4", label: "Core Domains" },
    { value: "B.Tech", label: "CSE — AI & ML" },
  ],
};

export const radarData: RadarMetric[] = [
  {
    axis: "AI / ML",
    score: 92,
    fullMark: 100,
    detail: "PyTorch, TensorFlow, Federated Learning defense, model training & evaluation",
  },
  {
    axis: "Vision",
    score: 88,
    fullMark: 100,
    detail: "YOLOv8 object detection, OpenCV video pipelines & custom annotation workflows",
  },
  {
    axis: "Full-Stack",
    score: 90,
    fullMark: 100,
    detail: "React, TypeScript, Next.js, Tailwind CSS, FastAPI, Django & Supabase",
  },
  {
    axis: "DSA",
    score: 86,
    fullMark: 100,
    detail: "200+ problems solved across graphs, dynamic programming, trees & optimization",
  },
  {
    axis: "Security",
    score: 84,
    fullMark: 100,
    detail: "IIoT intrusion detection, Sybil collusion mitigation & traffic pattern analysis",
  },
  {
    axis: "Mobile / P2P",
    score: 82,
    fullMark: 100,
    detail: "Flutter cross-platform apps & offline-first peer-to-peer local networking",
  },
];

export const skillsData: SkillGroup[] = [
  {
    category: "Languages",
    shortLabel: "Languages",
    items: [
      { name: "Python", level: "Core" },
      { name: "TypeScript", level: "Core" },
      { name: "JavaScript", level: "Core" },
      { name: "Java", level: "Proficient" },
      { name: "C", level: "Proficient" },
    ],
  },
  {
    category: "AI / ML & Vision",
    shortLabel: "AI / ML",
    items: [
      { name: "PyTorch", level: "Core" },
      { name: "TensorFlow", level: "Proficient" },
      { name: "YOLOv8", level: "Core" },
      { name: "OpenCV", level: "Core" },
      { name: "Pandas / Seaborn", level: "Proficient" },
    ],
  },
  {
    category: "Frontend",
    shortLabel: "Frontend",
    items: [
      { name: "React", level: "Core" },
      { name: "Next.js", level: "Proficient" },
      { name: "Tailwind CSS", level: "Core" },
      { name: "Vite", level: "Core" },
      { name: "HTML / CSS", level: "Core" },
    ],
  },
  {
    category: "Backend & Auth",
    shortLabel: "Backend",
    items: [
      { name: "FastAPI", level: "Core" },
      { name: "Django", level: "Proficient" },
      { name: "Node.js", level: "Proficient" },
      { name: "Express", level: "Proficient" },
      { name: "Firebase", level: "Exploring" },
    ],
  },
  {
    category: "Databases",
    shortLabel: "Database",
    items: [
      { name: "Supabase", level: "Core" },
      { name: "PostgreSQL", level: "Proficient" },
      { name: "MongoDB", level: "Proficient" },
      { name: "SQLite", level: "Proficient" },
    ],
  },
  {
    category: "Mobile & Tooling",
    shortLabel: "Tools",
    items: [
      { name: "Flutter", level: "Proficient" },
      { name: "Git & GitHub", level: "Core" },
      { name: "VS Code", level: "Core" },
      { name: "P2P Networking", level: "Exploring" },
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "p1",
    number: "01",
    title: "CleaRoute",
    tagline: "Real-Time Computer Vision Road Analysis",
    category: "Computer Vision",
    year: "2025",
    image: "/projects/clearoute.png",
    overview:
      "Real-time pothole detection system utilizing YOLOv8 object detection. Includes an end-to-end pipeline from custom dataset annotation and frame extraction to model evaluation.",
    problem:
      "Manual road surface inspection is slow and costly, while generic automated approaches struggled with real-time accuracy across varied lighting and road conditions.",
    solution:
      "Trained a custom YOLOv8 model on curated road datasets, integrating an automated video preprocessing pipeline to optimize inference precision and throughput.",
    features: [
      "Real-time YOLOv8 object detection",
      "Custom video frame extraction pipeline",
      "Automated dataset annotation workflow",
      "Precision / recall evaluation & tuning",
    ],
    highlights: ["YOLOv8 Pipeline", "Real-Time Inference", "Custom Dataset"],
    tech: ["Python", "YOLOv8", "OpenCV", "Computer Vision"],
    github: "https://github.com/meghanasingareddy/Clearoute",
    initialLikes: 24,
  },
  {
    id: "p2",
    number: "02",
    title: "SecureFL Guard",
    tagline: "AI-Powered Intrusion Defense for Federated Learning",
    category: "AI & Security",
    year: "2025",
    image: "/projects/securefl.png",
    overview:
      "A centralized ML-based intrusion detection system for federated learning in Industrial IoT environments, built to detect and isolate Sybil-based collusion attacks.",
    problem:
      "Federated learning models in IIoT networks are vulnerable to adversarial nodes coordinating Sybil attacks to poison shared global model updates.",
    solution:
      "Engineered a centralized behavioral monitoring layer that evaluates network traffic signatures with ML classifiers to quarantine malicious nodes before model aggregation.",
    features: [
      "ML-driven network traffic signature analysis",
      "Sybil node detection & quarantine protocol",
      "Django-powered live monitoring dashboard",
      "Real-time threat alerting & audit trail",
    ],
    highlights: ["Sybil Defense", "IIoT Security", "Django Dashboard"],
    tech: ["Python", "Machine Learning", "Django", "Network Security"],
    github: "https://github.com/meghanasingareddy/SCA-Sybil-based-Collusion-Attacks",
    initialLikes: 31,
  },
  {
    id: "p3",
    number: "03",
    title: "MindMate",
    tagline: "Intelligent AI Wellness & Mood Companion",
    category: "Full-Stack & Data",
    year: "2024",
    image: "/projects/mindmate.png",
    overview:
      "An AI-centered mental wellness platform offering users a secure, judgment-free space for guided emotional expression, journaling, and conversational support.",
    problem:
      "Immediate, private emotional support tools are often fragmented or intimidating, leaving users without a calming space for daily reflection.",
    solution:
      "Built a full-stack React + TypeScript application backed by Supabase authentication and AI conversational flows paired with real-time mood tracking.",
    features: [
      "AI conversational support assistant",
      "Secure authentication & persistence via Supabase",
      "Real-time mood tracking & private journaling",
      "Calm, accessible dark/light interface",
    ],
    highlights: ["Conversational AI", "Supabase Auth", "Mood Tracking"],
    tech: ["React", "TypeScript", "Vite", "Supabase", "AI"],
    github: "https://github.com/meghanasingareddy/MindMate",
    initialLikes: 19,
  },
  {
    id: "p4",
    number: "04",
    title: "Chatridge",
    tagline: "Offline-First Peer-to-Peer Messaging App",
    category: "Mobile / P2P",
    year: "2024",
    image: "/projects/chatridge.jpg",
    overview:
      "A cross-platform mobile application enabling real-time peer-to-peer communication without relying on cellular or internet connectivity.",
    problem:
      "In disaster zones or network-constrained environments, cloud-dependent messaging apps fail completely when infrastructure drops.",
    solution:
      "Implemented local network discovery protocols to identify nearby devices and establish direct peer-to-peer message synchronization.",
    features: [
      "Offline-first P2P messaging architecture",
      "Automatic local device discovery",
      "Real-time direct message synchronization",
      "Cross-platform Flutter mobile experience",
    ],
    highlights: ["Zero-Internet P2P", "Local Discovery", "Flutter Mobile"],
    tech: ["Flutter", "P2P Networking", "Mobile Dev", "Real-Time Sync"],
    github: "https://github.com/meghanasingareddy/Chatridge",
    initialLikes: 22,
  },
];

export const journeyData: JourneyItem[] = [
  {
    id: "edu-1",
    tab: "Education",
    period: "2023 — Present",
    title: "B.Tech in Computer Science & Engineering (AI & ML)",
    subtitle: "Undergraduate Specialization",
    description:
      "Coursework and applied engineering centered on machine learning, neural networks, computer vision, database management, operating systems, and algorithmic problem solving.",
    tags: ["Artificial Intelligence", "Machine Learning", "Data Structures", "System Design"],
  },
  {
    id: "focus-1",
    tab: "Focus Areas",
    period: "Core Track 01",
    title: "Applied AI Security & Computer Vision",
    subtitle: "Federated Learning + Edge Detection",
    description:
      "Designing resilient ML pipelines — from detecting Sybil-based collusion in Industrial IoT federated networks (SecureFL Guard) to real-time YOLOv8 road anomaly detection (CleaRoute).",
    tags: ["PyTorch", "YOLOv8", "OpenCV", "Intrusion Detection"],
  },
  {
    id: "focus-2",
    tab: "Focus Areas",
    period: "Core Track 02",
    title: "Full-Stack Product & Offline Systems",
    subtitle: "React / TypeScript + FastAPI / Flutter",
    description:
      "Translating complex technical backends into responsive, accessible user experiences — spanning Supabase-backed AI web apps and zero-internet P2P mobile communication.",
    tags: ["React", "TypeScript", "Supabase", "Flutter"],
  },
  {
    id: "mile-1",
    tab: "Milestones",
    period: "Consistency",
    title: "200+ Algorithmic & DSA Problems Solved",
    subtitle: "LeetCode & Competitive Practice",
    description:
      "Structured daily practice across graphs, dynamic programming, trees, sliding window, and greedy optimization to sharpen system performance and interview readiness.",
    tags: ["Java", "Python", "Algorithms", "Optimization"],
  },
];
