"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, X, ExternalLink, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import MagicBento, { BentoCardData } from "@/components/ui/MagicBento";

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const CATEGORIES = ["All", "Software Development", "Web App", "AI / Systems", "Research"];

export interface FullProjectDetail {
  id: string;
  title: string;
  description: string;
  label: string;
  category: string;
  image: string;
  technologies: string[];
  features: string[];
  problem: string;
  tradeoffs: string;
  githubUrl?: string;
  liveUrl?: string;
  status: "COMPLETED" | "IN_PROGRESS";
}

const detailedProjectsData: FullProjectDetail[] = [
  {
    id: "agritech",
    title: "Integrated AgriTech Platform",
    description: "An AI-powered MVP architecture connecting farmers and consumers with real-time price predictions, logistics optimization, and direct marketplace capabilities.",
    label: "Software Development • ML",
    category: "Software Development",
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=1200&auto=format&fit=crop",
    technologies: ["React", "TypeScript", "Node.js", "Python", "Machine Learning", "REST APIs"],
    features: [
      "AI-powered crop price prediction engine",
      "Direct farmer-consumer zero-middleman marketplace",
      "Supply chain and logistics route optimization",
      "Real-time regional market analytics dashboard",
      "Multi-role RBAC authentication system",
    ],
    problem: "Bridging the information asymmetry between regional agricultural producers and wholesale buyers with low-latency predictive insights.",
    tradeoffs: "Implemented client-side predictive caching over server REST calls to reduce latency by 45% on low-bandwidth rural networks.",
    githubUrl: "https://github.com/ezhilsuvinarasu",
    liveUrl: "https://github.com/ezhilsuvinarasu",
    status: "COMPLETED",
  },
  {
    id: "habittracker",
    title: "Habit Tracker Engine",
    description: "A software web application for building and tracking daily routines with streak analytics, gamified progress, and a ultra-minimal dark UI.",
    label: "Web App • Productivity",
    category: "Web App",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1200&auto=format&fit=crop",
    technologies: ["React", "Vite", "TypeScript", "Tailwind CSS", "LocalStorage Sync"],
    features: [
      "Daily habit tracking with streak counters",
      "Visual analytics and completion rate charts",
      "Category-based habit organization & tags",
      "Sub-50ms offline state updates",
      "Lightweight local storage persistence",
    ],
    problem: "Eliminating habit fragmentation by delivering sub-50ms offline streak updates and intelligent routine recommendation triggers.",
    tradeoffs: "Opted for LocalStorage persistence with background sync over database dependency to guarantee sub-50ms offline state updates.",
    githubUrl: "https://github.com/ezhilsuvinarasu",
    liveUrl: "https://github.com/ezhilsuvinarasu",
    status: "COMPLETED",
  },
  {
    id: "ecopulse",
    title: "EcoPulse Waste Management",
    description: "An intelligent waste management platform featuring real-time truck GPS telemetry, municipal analytics, citizen complaint tracking, and worker dispatching.",
    label: "AI / Systems • Sustainability",
    category: "AI / Systems",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1200&auto=format&fit=crop",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "WebSockets"],
    features: [
      "Multi-role dashboard (Municipal Admin, Citizen, Worker)",
      "Real-time waste collection vehicle tracking via WebSockets",
      "Citizen complaint resolution management pipeline",
      "Automated worker dispatch & route optimization",
      "Environmental impact analytics engine",
    ],
    problem: "Transforming municipal waste logistics into a real-time data pipeline for route optimization and citizen engagement.",
    tradeoffs: "Utilized WebSockets for active truck GPS telemetry while batching municipal reports to minimize server load.",
    githubUrl: "https://github.com/ezhilsuvinarasu",
    liveUrl: "https://github.com/ezhilsuvinarasu",
    status: "IN_PROGRESS",
  },
  {
    id: "icltset",
    title: "Network Core Virtualization Research",
    description: "ICLTSET'26 Research presentation on Architectural Realities and Network Virtualization, exploring low-latency network slicing and hypervisor performance.",
    label: "Cloud • SDN Research",
    category: "Research",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
    technologies: ["Research", "Network Virtualization", "Cloud Architecture", "SDN"],
    features: [
      "Architectural realities analysis in cloud virtualization",
      "Network virtualization deep dive & SDN benchmarking",
      "Cloud infrastructure paradigms comparison",
      "Low-latency hypervisor overhead metrics",
    ],
    problem: "Analyzing modern cloud virtualization bottlenecks to propose low-latency network slicing architectures.",
    tradeoffs: "Compared software-defined networking (SDN) protocols against physical hardware switches to benchmark hypervisor overhead.",
    githubUrl: "https://github.com/ezhilsuvinarasu",
    liveUrl: "https://github.com/ezhilsuvinarasu",
    status: "COMPLETED",
  },
  {
    id: "apis",
    title: "High-Performance API Architectures",
    description: "Clean RESTful & WebSocket API architectures built for high concurrency, microsecond query caching, and fault-tolerant microservice communication.",
    label: "Systems Architecture",
    category: "Software Development",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
    technologies: ["Node.js", "TypeScript", "Express", "PostgreSQL", "Redis", "Docker"],
    features: [
      "Fault-tolerant microservice API gateway",
      "Microsecond Redis query caching layer",
      "Automated OpenAPI/Swagger documentation",
      "JWT & Rate-limiting middleware security",
    ],
    problem: "Delivering robust, low-latency API infrastructure capable of serving concurrent real-time client applications.",
    tradeoffs: "Prioritized Redis in-memory caching for frequently requested telemetry endpoints to lower database I/O.",
    githubUrl: "https://github.com/ezhilsuvinarasu",
    liveUrl: "https://github.com/ezhilsuvinarasu",
    status: "COMPLETED",
  },
  {
    id: "opensource",
    title: "Selected Open Source Repositories",
    description: "Production-ready open source software tools, utility packages, algorithms, and developer tools published for the community.",
    label: "Open Source",
    category: "Web App",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    technologies: ["TypeScript", "React", "NPM Package", "Jest", "CI/CD GitHub Actions"],
    features: [
      "Modular TypeScript utility libraries",
      "Automated CI/CD testing and linting workflow",
      "Clean zero-dependency components",
      "Comprehensive API documentation and examples",
    ],
    problem: "Creating reusable, high-reliability software packages to accelerate front-end and software development workflows.",
    tradeoffs: "Kept external dependencies to zero to minimize bundle footprint and avoid supply-chain vulnerability risks.",
    githubUrl: "https://github.com/ezhilsuvinarasu",
    liveUrl: "https://github.com/ezhilsuvinarasu",
    status: "COMPLETED",
  },
];

/**
 * Projects Section — Dynamic MagicBento Showcase Component with Interactive Detail Modal
 */
export default function ProjectsGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState<FullProjectDetail | null>(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredProjects = detailedProjectsData.filter((proj) => {
    if (selectedCategory === "All") return true;
    return proj.category === selectedCategory;
  });

  // Map to BentoCardData preserving all MagicBento animations and effects
  const bentoCards: BentoCardData[] = filteredProjects.map((proj) => ({
    color: "#1A1817",
    title: proj.title,
    description: proj.description,
    label: proj.label,
    image: proj.image,
    onClick: () => setActiveProject(proj),
  }));

  return (
    <section id="projects" className="py-24 md:py-36 bg-[#0E0D0C] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12"
          initial={{ opacity: 0, y: 28, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight font-display-heavy uppercase"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Selected{" "}
              <span
                className="italic text-[#FF2D2D] font-script-accent normal-case"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Works
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.15, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#D4D0CD] text-body-md max-w-xl mt-3 font-editorial-body"
            >
              Interactive Engineering Showcase &amp; Architectural Systems
            </motion.p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <Filter className="w-4 h-4 text-[#FF2D2D] mr-2 shrink-0 hidden sm:block" />
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer shrink-0 border ${
                    isActive
                      ? "bg-[#A90E02] text-[#FFFBD4] border-[#FF2D2D] shadow-[0_0_15px_rgba(255,45,45,0.4)] font-bold"
                      : "bg-[#1A1817] text-[#8C8C8C] border-white/10 hover:text-white hover:border-white/30"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* MagicBento Grid Component with ALL Original Effects & Animations Preserved */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <MagicBento
            textAutoHide={true}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            spotlightRadius={300}
            particleCount={12}
            glowColor="255, 45, 45"
            cards={bentoCards}
          />
        </motion.div>
      </div>

      {/* Interactive Dynamic Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-xl cursor-pointer"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#1A1817] border border-white/15 rounded-[4px] shadow-[0_25px_70px_rgba(0,0,0,0.9)] z-10 scrollbar-thin"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 z-30 p-2.5 bg-[#0E0D0C]/80 text-[#8C8C8C] hover:text-[#FF2D2D] hover:bg-[#0E0D0C] border border-white/10 transition-all rounded-full cursor-pointer"
                aria-label="Close Project Specs"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Hero Banner Image */}
              <div className="relative aspect-[21/9] w-full overflow-hidden bg-[#0E0D0C]">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1817] via-[#1A1817]/40 to-transparent" />

                {/* Category & Status Pill */}
                <div className="absolute top-6 left-6 flex items-center gap-3 z-20">
                  <span className="px-3.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-[#0E0D0C]/90 text-[#FF2D2D] border border-[#FF2D2D]/40 font-bold backdrop-blur-md">
                    {activeProject.label}
                  </span>
                  <span className="px-3.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-[#0E0D0C]/80 text-[#FFFBD4] border border-white/10 backdrop-blur-md hidden sm:inline-block">
                    ● {activeProject.status}
                  </span>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-10 space-y-8">
                {/* Title & Description */}
                <div>
                  <h3
                    className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight uppercase mb-3"
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {activeProject.title}
                  </h3>
                  <p className="text-[#D4D0CD] text-base sm:text-lg leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                {/* Problem & Impact Statement */}
                <div className="bg-[#0E0D0C]/70 border-l-2 border-[#FF2D2D] p-5">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#FF2D2D] mb-2 font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> Core Problem &amp; Business Objective
                  </h4>
                  <p className="text-sm text-[#D4D0CD] leading-relaxed">
                    {activeProject.problem}
                  </p>
                </div>

                {/* Key Features List */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#FFFBD4] mb-4 font-bold">
                    Key Features &amp; Capabilities
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeProject.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-3 bg-[#0E0D0C]/40 p-3 border border-white/5">
                        <CheckCircle2 className="w-4 h-4 text-[#FF2D2D] shrink-0 mt-0.5" />
                        <span className="text-xs text-[#D4D0CD] leading-normal">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Tech Stack */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#FFFBD4] mb-3 font-bold">
                    Technologies &amp; Architecture
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.08 }}
                        className="px-3.5 py-1.5 text-xs font-mono bg-[#0E0D0C] text-[#FFFBD4] border border-white/10 hover:border-[#FF2D2D] hover:bg-[#FF2D2D]/10 transition-all cursor-default"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Engineering Trade-offs */}
                <div className="bg-[#0E0D0C]/40 p-5 border border-white/5">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#FF2D2D] mb-2 font-bold">
                    Engineering Trade-offs &amp; Rationale
                  </h4>
                  <p className="text-sm text-[#8C8C8C] leading-relaxed italic">
                    &ldquo;{activeProject.tradeoffs}&rdquo;
                  </p>
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-3 bg-[#A90E02] text-[#FFFBD4] text-xs font-mono uppercase tracking-widest font-bold hover:bg-[#FF2D2D] transition-colors flex items-center gap-2 shadow-lg"
                    >
                      <span>Explore Live Demo</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-3 bg-[#0E0D0C] text-white text-xs font-mono uppercase tracking-widest font-bold border border-white/30 hover:border-white transition-colors flex items-center gap-2 shadow-lg"
                    >
                      <GithubIcon size={16} />
                      <span>Source Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
