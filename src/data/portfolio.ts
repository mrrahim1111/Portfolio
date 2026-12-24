export interface NavLink {
  label: string;
  href: string;
}

export interface AboutHighlight {
  label: string;
  value: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: "layout" | "server" | "cpu" | "cloud";
  skills: string[];
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  description: string;
  details: string;
  tags: string[];
  image: string;
  imageAlt: string;
  demoUrl?: string;
  repoUrl?: string;
  demoLabel: string;
  repoLabel: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  accent: "cyan" | "blue";
}

export const SITE_CONFIG = {
  initials: "RK",
  brandName: "RAHIM KHAN",
  brandSubtitle: "AI/ML & SOFTWARE",
  availability: "B.TECH STUDENT • OPEN TO OPPORTUNITIES",
  heroGreeting: "Hi, I’m",
  heroName: "Rahim Khan",
  heroIntro:
    "Second-year B.Tech student specializing in AI & Data Science, building AI/ML and software projects using Python, Machine Learning, APIs, and modern web technologies—combined with hands-on experience in B2B Business Development.",
  email: "iam.mr.rahim@gmail.com",
  phone: "+91 93989 30694",
  location: "Kakinada, Andhra Pradesh",
  github: "https://github.com/mrrahim1111",
  linkedin: "https://www.linkedin.com/in/rahim-khan-a4386838b",
  copyright: "© 2026 RAHIM KHAN // PERSONAL PORTFOLIO",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
];

export const ABOUT_DATA = {
  eyebrow: "01 // ABOUT ME",
  heading: "About Rahim Khan",
  image: "/images/rahim-khan.jpg",
  imageAlt: "Portrait of Rahim Khan wearing a navy blazer and white shirt",
  paragraphs: [
    "Second-year B.Tech student (Computer Science / AI–Data Science Specialization) at KIET Group of Institutions with hands-on experience building AI/ML and software projects using Python, Machine Learning, APIs, and web technologies.",
    "Also experienced in Business Development, including B2B lead generation, market research, client prospecting, and professional outreach using LinkedIn and Apollo. Skilled at turning ideas into functional products while understanding business needs and opportunities.",
  ],
  highlights: [
    { label: "Specialization", value: "AI & Data Science" },
    { label: "Institution", value: "KIET Group" },
    { label: "Languages", value: "EN • TE • HI • UR" },
  ] satisfies AboutHighlight[],
  softSkills: [
    "Toastmaster",
    "Public Speaking",
    "Leadership",
    "Presentation",
    "Team Collaboration",
    "Adaptability",
    "Quick Learning",
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages-web",
    title: "Languages & Web",
    icon: "layout",
    skills: ["Python", "JavaScript", "C", "HTML", "CSS"],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    icon: "cpu",
    skills: [
      "Machine Learning",
      "Regression",
      "Random Forest",
      "AI/ML Fundamentals",
      "AI APIs",
      "Generative AI",
    ],
  },
  {
    id: "fullstack-data",
    title: "Full-Stack & Data",
    icon: "server",
    skills: ["Next.js", "React", "Node.js", "REST APIs", "Supabase", "MySQL"],
  },
  {
    id: "tools-devops",
    title: "Tools & Workflow",
    icon: "cloud",
    skills: ["Git", "GitHub", "VS Code", "Google Colab", "Docker"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "campusgrow",
    category: "Web & AI Platform",
    title: "CampusGrow",
    description:
      "Student-focused platform designed to help engineering students navigate their learning journey with structured dashboards, CSE specialization paths, and AI-assisted support.",
    details:
      "Built progressively from frontend to backend with Next.js, React, and AI integrations to provide structured dashboards, curated course paths for CSE specializations, and practical AI-assisted student guidance.",
    tags: ["Next.js", "React", "AI", "Web Development"],
    image: "/images/project-campusgrow.jpg",
    imageAlt: "Futuristic AI learning platform visualization with holographic course roadmap for CampusGrow",
    demoUrl: "https://campusgrow-two.vercel.app/",
    repoUrl: "https://github.com/mrrahim1111/CampusGrow.",
    demoLabel: "Live Demo",
    repoLabel: "GitHub",
  },
  {
    id: "idr-nav",
    category: "AI / ML & Sensors",
    title: "IDR-NAV — GNSS-Loss Navigation",
    description:
      "AI-based navigation solution using smartphone accelerometer, gyroscope, and magnetometer data for dead reckoning when GPS/GNSS signals are unavailable.",
    details:
      "Proposed ML-based sensor fusion for tunnels, parking structures, forests, and urban canyons. Developed as a Smart India Hackathon-oriented project concept combining IMU telemetry with intelligent dead reckoning.",
    tags: ["AI/ML", "Sensor Fusion", "IMU", "GNSS"],
    image: "/images/project-idr-nav.jpg",
    imageAlt: "Futuristic GNSS-loss navigation tunnel with glowing gyroscope rings and trajectory path for IDR-NAV",
    demoUrl: "https://idrnavigation.vercel.app/",
    repoUrl: "https://github.com/mrrahim1111/IDR-NAVIGATION",
    demoLabel: "Live Demo",
    repoLabel: "GitHub",
  },
  {
    id: "smart-classroom",
    category: "AI & IoT",
    title: "Smart Classroom",
    description:
      "Smart classroom prototype using AI and IoT concepts for real-time monitoring, attendance, environmental sensing, and intelligent classroom automation.",
    details:
      "Explored sensor-based solutions for automated attendance, environmental monitoring, and classroom management designed to improve efficiency through real-time data and intelligent automation.",
    tags: ["AI", "IoT", "Smart Campus"],
    image: "/images/project-smart-classroom.jpg",
    imageAlt: "Futuristic isometric AI and IoT smart classroom visualization with glowing sensor halos",
    demoUrl: "https://smart-classroom-theta-six.vercel.app/",
    repoUrl: "https://github.com/mrrahim1111/Smart-Classroom",
    demoLabel: "Live Demo",
    repoLabel: "GitHub",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-datai2i",
    role: "Business Development Executive",
    organization: "DATAi2i",
    period: "Dec 2026 — Feb 2027",
    description:
      "Focused on B2B lead generation, international client research, market analysis, and identifying business opportunities. Gained practical experience in client prospecting, professional outreach, and understanding business requirements in the IT services industry.",
    accent: "cyan",
  },
  {
    id: "edu-btech",
    role: "B.Tech — CSE (AI & Data Science)",
    organization: "KIET Group of Institutions, Andhra Pradesh",
    period: "2025 — Present",
    description:
      "Pursuing Computer Science with a specialization in Artificial Intelligence & Data Science, actively building AI/ML, IoT, and full-stack web projects.",
    accent: "cyan",
  },
  {
    id: "edu-inter",
    role: "Intermediate",
    organization: "Akshara Shree Junior College, Kurnool Dist, AP",
    period: "2025",
    description:
      "Completed intermediate education in Andhra Pradesh, building a strong foundation in mathematics and analytical problem-solving.",
    accent: "blue",
  },
  {
    id: "edu-school",
    role: "Schooling",
    organization: "Milton Grammar English Medium High School",
    period: "2023",
    description:
      "Completed secondary schooling with active participation in communication and leadership activities.",
    accent: "blue",
  },
];
