/**
 * Static portfolio data — serves as fallback when database is unavailable.
 * This data is also used to seed the database in Phase 3.
 */

export const personalInfo = {
  name: "Ezhil Suvinarasu. A",
  shortName: "ESA",
  title: "Information Technology Student & Software Developer",
  subtitles: [
    "Information Technology Student",
    "Software Developer",
    "AI Enthusiast",
    "Problem Solver",
  ],
  email: "ezhilsuvinarasu006@gmail.com",
  location: "Coimbatore, Tamil Nadu, India",
  university: "Karpagam Institute of Technology",
  degree: "B.Tech Information Technology",
  bio: `I'm a passionate Information Technology student at Karpagam Institute of Technology, Coimbatore, with a deep interest in building intelligent software solutions. I specialize in software development using React, TypeScript, and Node.js, and I'm enthusiastic about AI/ML applications that solve real-world problems. From hackathon MVPs to comprehensive web applications, I love turning ideas into polished digital experiences.`,
  available: true,
  socialLinks: {
    github: "https://github.com/ezhil006",
    linkedin: "https://linkedin.com/in/ezhilsuvinarasu",
    twitter: "https://twitter.com/ezhilsuvinarasu",
    email: "mailto:ezhilsuvinarasu006@gmail.com",
  },
};

export const voiceIntroText = `Hello...
I am Ezhil Suvinarasu. A.

Welcome to my digital universe.

I'm an Information Technology Student,
Software Developer,
AI Enthusiast,
and Problem Solver.

I build intelligent software,
beautiful digital experiences,
and real-world solutions.

Thank you for visiting my portfolio.
Let's build something extraordinary together.`;

export const skills = [
  // Frontend
  { name: "React", category: "Frontend", level: 90, years: 2, icon: "⚛️" },
  { name: "TypeScript", category: "Frontend", level: 85, years: 2, icon: "🔷" },
  { name: "Next.js", category: "Frontend", level: 80, years: 1.5, icon: "▲" },
  { name: "Tailwind CSS", category: "Frontend", level: 92, years: 2, icon: "🎨" },
  { name: "HTML/CSS", category: "Frontend", level: 95, years: 3, icon: "🌐" },
  { name: "JavaScript", category: "Frontend", level: 90, years: 3, icon: "💛" },
  { name: "Vite", category: "Frontend", level: 85, years: 1.5, icon: "⚡" },

  // Backend
  { name: "Node.js", category: "Backend", level: 80, years: 2, icon: "🟢" },
  { name: "Express.js", category: "Backend", level: 75, years: 1.5, icon: "🚂" },
  { name: "Python", category: "Backend", level: 70, years: 2, icon: "🐍" },
  { name: "REST APIs", category: "Backend", level: 85, years: 2, icon: "🔌" },

  // Programming
  { name: "C Programming", category: "Programming", level: 80, years: 3, icon: "🔧" },
  { name: "Java", category: "Programming", level: 65, years: 1, icon: "☕" },
  { name: "SQL", category: "Programming", level: 75, years: 2, icon: "🗄️" },

  // Tools & Other
  { name: "Git/GitHub", category: "Tools", level: 85, years: 2, icon: "🔀" },
  { name: "VS Code", category: "Tools", level: 90, years: 3, icon: "💻" },
  { name: "Figma", category: "Tools", level: 70, years: 1, icon: "🎯" },
  { name: "Digital Logic Design", category: "Core CS", level: 75, years: 1, icon: "🔲" },

  // AI/ML
  { name: "Machine Learning", category: "AI/ML", level: 60, years: 1, icon: "🤖" },
  { name: "OpenAI API", category: "AI/ML", level: 70, years: 1, icon: "🧠" },
];

export const projects = [
  {
    id: "1",
    title: "Integrated AgriTech Platform",
    slug: "agritech-platform",
    description:
      "A comprehensive MVP architecture connecting farmers and consumers with AI-powered price prediction, logistics optimization, and real-time market analytics.",
    technologies: ["React", "TypeScript", "Node.js", "Python", "Machine Learning", "REST APIs"],
    images: [],
    githubUrl: "#",
    liveUrl: "#",
    status: "COMPLETED" as const,
    category: "Software Development",
    features: [
      "AI-powered crop price prediction",
      "Direct farmer-consumer marketplace",
      "Logistics and supply chain optimization",
      "Real-time market analytics dashboard",
      "Multi-role authentication system",
    ],
    featured: true,
  },
  {
    id: "2",
    title: "Habit Tracker",
    slug: "habit-tracker",
    description:
      "A software web application for building and tracking daily habits with streak tracking, analytics, and a beautiful minimal UI.",
    technologies: ["React", "Vite", "TypeScript", "Tailwind CSS"],
    images: [],
    githubUrl: "#",
    liveUrl: "#",
    status: "COMPLETED" as const,
    category: "Web App",
    features: [
      "Daily habit tracking with streaks",
      "Visual analytics and progress charts",
      "Category-based habit organization",
      "Responsive design with dark mode",
      "Local data persistence",
    ],
    featured: true,
  },
  {
    id: "3",
    title: "EcoPulse Dashboard",
    slug: "ecopulse-dashboard",
    description:
      "An intelligent waste management dashboard with real-time monitoring, municipal analytics, citizen complaint tracking, and worker dispatch system.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Python", "FastAPI"],
    images: [],
    githubUrl: "#",
    liveUrl: "#",
    status: "IN_PROGRESS" as const,
    category: "Software Development",
    features: [
      "Multi-role dashboard (Municipal, Citizen, Worker)",
      "Real-time waste collection tracking",
      "Citizen complaint management system",
      "Worker dispatch and route optimization",
      "Environmental impact analytics",
    ],
    featured: true,
  },
  {
    id: "4",
    title: "ICLTSET'26 Research Presentation",
    slug: "icltset-research",
    description:
      "Research presentation on Architectural Realities and Network Virtualization, exploring modern networking paradigms and virtualization technologies.",
    technologies: ["Research", "Network Virtualization", "Cloud Architecture"],
    images: [],
    githubUrl: "#",
    liveUrl: "#",
    status: "COMPLETED" as const,
    category: "Research",
    features: [
      "Architectural realities analysis",
      "Network virtualization deep dive",
      "Cloud infrastructure paradigms",
      "Performance benchmarking",
    ],
    featured: false,
  },
];

export const experience = [
  {
    id: "1",
    company: "Karpagam Institute of Technology",
    role: "B.Tech Information Technology Student",
    description:
      "Pursuing Bachelor of Technology in Information Technology with focus on software development, AI/ML, and system architecture.",
    achievements: [
      "Built multiple software and web applications",
      "Participated in hackathons with award-winning MVPs",
      "Published research on Network Virtualization at ICLTSET'26",
      "Developed AI-integrated solutions for real-world problems",
    ],
    startDate: "2023-08-01",
    endDate: null,
    current: true,
  },
];

export const education = [
  {
    id: "1",
    institution: "Karpagam Institute of Technology",
    degree: "Bachelor of Technology",
    field: "Information Technology",
    description:
      "Comprehensive IT curriculum covering software engineering, data structures, algorithms, networking, AI/ML, and web technologies.",
    startDate: "2023-08-01",
    endDate: null,
    current: true,
    location: "Coimbatore, Tamil Nadu",
  },
];

export const certificates = [
  {
    id: "1",
    title: "ICLTSET'26 Conference Presentation",
    issuer: "International Conference on Latest Trends in Science, Engineering & Technology",
    issueDate: "2026-01-01",
    description: "Research presentation on Architectural Realities and Network Virtualization",
  },
];

export const stats = [
  { label: "Projects Built", value: 10, suffix: "+" },
  { label: "Technologies", value: 20, suffix: "+" },
  { label: "Lines of Code", value: 50, suffix: "K+" },
  { label: "Cups of Coffee", value: 500, suffix: "+" },
];
