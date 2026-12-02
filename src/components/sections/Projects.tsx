"use client";

import { useState, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { ExternalLink, ChevronDown, Sparkles, ArrowUpRight, Filter } from "lucide-react";
import Lenis from "lenis";
import { projects } from "@/data/portfolio";

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const CATEGORIES = ["All", "Software Development", "Web App", "AI / Systems", "Research"];

/* Project-specific visual assets & editorial metadata */
const projectMeta: Record<
  string,
  {
    accent: string;
    image: string;
    category: string;
    filterCategory: string;
    problem: string;
    tradeoffs: string;
  }
> = {
  "Integrated AgriTech Platform": {
    accent: "#A90E02",
    image:
      "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=1200&auto=format&fit=crop",
    category: "ML • Agriculture",
    filterCategory: "Software Development",
    problem:
      "Bridging the gap between regional farmers and wholesale buyers by providing real-time price predictions and route-optimized logistics.",
    tradeoffs:
      "Implemented client-side predictive caching over server REST calls to reduce latency by 45% on low-bandwidth rural networks.",
  },
  "Habit Tracker": {
    accent: "#FFFBD4",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1200&auto=format&fit=crop",
    category: "Sustainability • AI",
    filterCategory: "Web App",
    problem:
      "Eliminating habit fragmentation with gamified streak tracking and intelligent routine recommendation engines.",
    tradeoffs:
      "Opted for LocalStorage persistence with background sync over database dependency to guarantee sub-50ms offline state updates.",
  },
  "EcoPulse Dashboard": {
    accent: "#A90E02",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1200&auto=format&fit=crop",
    category: "Security • Education",
    filterCategory: "AI / Systems",
    problem:
      "Transforming municipal waste logistics into a real-time data pipeline for route optimization and citizen engagement.",
    tradeoffs:
      "Utilized WebSockets for active truck GPS telemetry while batching municipal reports to minimize server load.",
  },
  "ICLTSET'26 Research Presentation": {
    accent: "#FFFBD4",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
    category: "Research • Networking",
    filterCategory: "Research",
    problem:
      "Analyzing modern cloud virtualization bottlenecks to propose low-latency network slicing architectures.",
    tradeoffs:
      "Compared software-defined networking (SDN) protocols against physical hardware switches to benchmark hypervisor overhead.",
  },
};

/* Glassmorphism Shimmer Skeleton Loading Card */
function SkeletonCard() {
  return (
    <div className="bg-[#221B1B] border border-white/5 p-8 sm:p-10 shadow-xl rounded-none relative overflow-hidden space-y-6 animate-pulse">
      {/* Shimmer sweep animation overlay */}
      <div 
        className="absolute inset-0 pointer-events-none -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" 
      />
      <div className="aspect-[16/10] bg-[#0E0D0C] border border-white/5 w-full rounded-none" />
      <div className="h-6 bg-white/10 w-3/4" />
      <div className="space-y-2">
        <div className="h-3.5 bg-white/5 w-full" />
        <div className="h-3.5 bg-white/5 w-5/6" />
      </div>
      <div className="flex gap-2 pt-4">
        <div className="h-6 w-16 bg-white/10" />
        <div className="h-6 w-20 bg-white/10" />
        <div className="h-6 w-14 bg-white/10" />
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: (typeof projects)[0];
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  /* 3D Tilt Values capped at max ±6° */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 280,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 280,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  const meta = projectMeta[project.title] || {
    accent: "#A90E02",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    category: "Engineering",
    filterCategory: "Software Development",
    problem: project.description,
    tradeoffs: "Optimized for modularity, low memory footprint, and rapid responsive rendering.",
  };

  return (
    <motion.div
      layout
      ref={cardRef}
      className={`group relative bg-[#221B1B] border transition-all duration-500 rounded-none overflow-hidden ${
        isHovered
          ? "border-[#A90E02]/60 shadow-[0_20px_50px_rgba(169,14,2,0.18)]"
          : "border-white/10 shadow-2xl"
      }`}
      style={{
        perspective: 1000,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        type: "spring",
        stiffness: 85,
        damping: 18,
        delay: index * 0.08,
      }}
    >
      {/* SVG Light-Sweep Hover Effect Mask */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute inset-0 pointer-events-none z-30 opacity-30 bg-gradient-to-r from-transparent via-[#FFFBD4]/30 to-transparent -skew-x-12"
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>

      {/* Image Container with Smooth Scale */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-none bg-[#0E0D0C]">
        <motion.img
          src={meta.image}
          alt={project.title}
          className="w-full h-full object-cover rounded-none"
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#221B1B] via-transparent to-black/40" />

        {/* Category Pill Tag */}
        <div className="absolute top-4 left-4 z-20">
          <span className="px-3.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-[#0E0D0C]/85 text-[#FFFBD4] border border-white/10 backdrop-blur-md">
            {meta.category}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-8 sm:p-10 relative z-20">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display-heavy group-hover:text-[#FFFBD4] transition-colors duration-300">
            {project.title}
          </h3>
          <span className="text-xs font-mono text-[#A90E02] font-bold">
            0{index + 1}
          </span>
        </div>

        <p className="text-[#D4D0CD] text-sm sm:text-base leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Action Toggle Button */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#FFFBD4] hover:text-[#A90E02] transition-colors py-1 group/btn cursor-pointer"
          >
            <span>{isExpanded ? "Collapse Specs ↖" : "Deep Dive ↘"}</span>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-3.5 h-3.5 text-[#A90E02]" />
            </motion.div>
          </button>

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#8C8C8C] hover:text-white transition-colors p-1"
                aria-label="GitHub Repository"
              >
                <GithubIcon size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#8C8C8C] hover:text-[#A90E02] transition-colors p-1"
                aria-label="Live Demo"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Expandable Accordion Deep-Dive Drawer */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden mt-6 pt-6 border-t border-white/10 space-y-6"
            >
              {/* Problem & Impact Statement */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#A90E02] mb-2 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" /> Problem &amp; Impact
                </h4>
                <p className="text-xs sm:text-sm text-[#D4D0CD] leading-relaxed bg-[#0E0D0C]/60 p-4 border-l-2 border-[#A90E02]">
                  {meta.problem}
                </p>
              </div>

              {/* Interactive Tech Stack Badges */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#FFFBD4] mb-3 font-bold">
                  Interactive Tech Stack Pills
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ scale: 1.08 }}
                      className="px-3 py-1 text-xs font-mono bg-[#0E0D0C] text-[#FFFBD4] border border-white/10 hover:border-[#A90E02] hover:bg-[#A90E02]/10 transition-all cursor-pointer"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Engineering Trade-offs & Architecture Note */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#A90E02] mb-2 font-bold">
                  Engineering Trade-offs &amp; Architecture
                </h4>
                <p className="text-xs sm:text-sm text-[#8C8C8C] leading-relaxed italic bg-[#0E0D0C]/40 p-4 border border-white/5">
                  &ldquo;{meta.tradeoffs}&rdquo;
                </p>
              </div>

              {/* Direct Action CTA Buttons */}
              <div className="flex items-center gap-4 pt-2">
                <a
                  href={project.liveUrl || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 bg-[#A90E02] text-[#FFFBD4] text-xs font-mono uppercase tracking-wider font-bold hover:bg-[#A90E02]/85 transition-colors flex items-center gap-2"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={project.githubUrl || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 bg-[#0E0D0C] text-white text-xs font-mono uppercase tracking-wider font-bold border border-white/20 hover:border-white transition-colors flex items-center gap-2"
                >
                  <GithubIcon size={14} />
                  <span>Source Code</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/**
 * Projects Section — Dynamic Asynchronously Loaded Projects Showcase Component
 */
export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isLoading, setIsLoading] = useState(false);

  /* Global Lenis Smooth Scroll Integration */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  /* Simulated Async Category Filtering with Skeleton Loading */
  const handleCategoryChange = (category: string) => {
    if (category === selectedCategory) return;
    setIsLoading(true);
    setSelectedCategory(category);

    // Simulate real-time fetch latency
    setTimeout(() => {
      setIsLoading(false);
    }, 450);
  };

  /* Scroll Parallax Hooks */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const col1Y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [0, 50]);

  /* Filtered Data Logic */
  const filteredProjects = projects.filter((p) => {
    if (selectedCategory === "All") return true;
    const meta = projectMeta[p.title];
    return meta?.filterCategory === selectedCategory;
  });

  const leftProjects = filteredProjects.filter((_, i) => i % 2 === 0);
  const rightProjects = filteredProjects.filter((_, i) => i % 2 === 1);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-28 md:py-40 bg-[#0E0D0C] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header Stack */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <span 
              className="block font-script-accent text-[#A90E02] text-5xl sm:text-6xl font-bold mb-2 select-none"
            >
              Key Pieces &amp;
            </span>
            <h2 
              className="font-display-heavy text-white leading-none tracking-tight uppercase"
              style={{ fontSize: "clamp(3.5rem, 8vw, 7.5rem)", textRendering: "geometricPrecision" }}
            >
              Selected Works
            </h2>
          </div>

          {/* Filter Bar (All, Software Development, Web App, AI / Systems, Research) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <Filter className="w-4 h-4 text-[#A90E02] mr-2 shrink-0 hidden sm:block" />
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer shrink-0 border ${
                    isActive
                      ? "bg-[#A90E02] text-[#FFFBD4] border-[#A90E02] shadow-[0_0_15px_rgba(169,14,2,0.4)] font-bold"
                      : "bg-[#221B1B] text-[#8C8C8C] border-white/10 hover:text-white hover:border-white/30"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Skeleton UI or Filtered Asymmetrical Parallax Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start"
          >
            <AnimatePresence mode="popLayout">
              {/* Left Column Stack (Upwards Parallax -50px) */}
              <motion.div 
                key={`left-col-${selectedCategory}`} 
                style={{ y: col1Y }} 
                className="space-y-8 lg:space-y-12 w-full"
              >
                {leftProjects.map((project, idx) => (
                  <ProjectCard key={project.id} project={project} index={idx * 2} />
                ))}
              </motion.div>

              {/* Right Column Stack (Downwards Parallax +50px) */}
              <motion.div 
                key={`right-col-${selectedCategory}`} 
                style={{ y: col2Y }} 
                className="space-y-8 lg:space-y-12 lg:mt-16 w-full"
              >
                {rightProjects.map((project, idx) => (
                  <ProjectCard key={project.id} project={project} index={idx * 2 + 1} />
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}

      </div>
    </section>
  );
}
