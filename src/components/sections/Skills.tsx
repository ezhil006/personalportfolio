"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ChevronDown, Cpu, Network, Layers, Terminal } from "lucide-react";
import Lenis from "lenis";
import { skills } from "@/data/portfolio";
import UnoSkillCard from "@/components/ui/UnoSkillCard";
import {
  staggerContainer,
  textPopUpVariant,
  scrollViewport,
} from "@/lib/animations";

const SKILL_DOMAINS = [
  "All",
  "Languages & Core",
  "Software Development",
  "Systems & Networks",
  "Architecture & DevOps",
];

/* Rich Architecture Meta Spec for Feature Cards */
const domainMeta: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    accent: string;
    protocols: string;
    optimizations: string;
    tools: string[];
  }
> = {
  "Languages & Core": {
    icon: Terminal,
    accent: "#A90E02",
    protocols: "POSIX standards, Memory allocation (malloc/free), Dynamic Pointer arithmetic",
    optimizations: "Zero-cost abstractions, Cache-aligned structs, Sub-millisecond execution loops",
    tools: ["C Programming", "TypeScript", "Java", "Python", "SQL"],
  },
  "Software Development": {
    icon: Layers,
    accent: "#FFFBD4",
    protocols: "HTTP/2, WebSockets, REST, GraphQL, Server-Sent Events (SSE)",
    optimizations: "Server-side streaming, Incremental Static Regeneration, Client bundle splitting",
    tools: ["React", "Next.js", "Node.js", "Tailwind CSS", "Vite", "Express"],
  },
  "Systems & Networks": {
    icon: Network,
    accent: "#A90E02",
    protocols: "TCP/IP, OSI 7-Layer Model, Network Slicing, SDN Virtualization",
    optimizations: "Socket multiplexing, Latency reduction via edge proxying, Packet inspection",
    tools: ["C Programming", "Python", "REST APIs", "Digital Logic", "Git/GitHub"],
  },
  "Architecture & DevOps": {
    icon: Cpu,
    accent: "#FFFBD4",
    protocols: "CI/CD Pipelines, Microservices, Event-Driven Architecture",
    optimizations: "Containerized deployments, Automated integration checks, Distributed state sync",
    tools: ["Git/GitHub", "VS Code", "Figma", "OpenAI API", "Machine Learning"],
  },
};

/* Skeleton Placeholder Card with Shimmer Sweep */
function SkillSkeletonCard() {
  return (
    <div className="bg-[#221B1B] border border-white/5 p-8 shadow-xl rounded-none relative overflow-hidden space-y-6 animate-pulse">
      <div className="absolute inset-0 pointer-events-none -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="h-6 bg-white/10 w-1/3" />
      <div className="h-4 bg-white/5 w-full" />
      <div className="space-y-4 pt-4">
        <div className="h-3.5 bg-white/5 w-5/6" />
        <div className="h-3.5 bg-white/5 w-4/6" />
        <div className="h-3.5 bg-white/5 w-3/4" />
      </div>
    </div>
  );
}

const DOMAIN_UNO_VARIANT: Record<string, "reverse" | "skip"> = {
  "Languages & Core": "reverse",
  "Software Development": "skip",
  "Systems & Networks": "reverse",
  "Architecture & DevOps": "skip",
};

interface SkillNodeCardProps {
  domain: string;
  domainSkills: typeof skills;
  index: number;
}

function SkillNodeCard({ domain, domainSkills, index }: SkillNodeCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const meta = domainMeta[domain] || {
    icon: Terminal,
    accent: "#A90E02",
    protocols: "Standard Enterprise Protocols & Design Patterns",
    optimizations: "High-throughput asynchronous workflows & low memory latency",
    tools: domainSkills.map((s) => s.name),
  };

  const IconComponent = meta.icon;
  const unoVariant = DOMAIN_UNO_VARIANT[domain] ?? (index % 2 === 0 ? "reverse" : "skip");

  return (
    <motion.div
      layout
      className="group relative flex flex-col sm:flex-row items-center sm:items-start gap-7 bg-[#221B1B]/70 border border-white/10 hover:border-[#A90E02]/50 p-6 sm:p-8 transition-colors duration-500 shadow-2xl overflow-visible"
      initial={{ opacity: 0, y: 32, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 1.05,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.1,
      }}
    >
      {/* Uiverse Skip / NOU Reverse UNO Card */}
      <div className="shrink-0 pb-6 sm:pb-0">
        <UnoSkillCard variant={unoVariant} label={domain} />
      </div>

      {/* Preserved Domain Skills Data */}
      <div className="relative z-20 flex-1 w-full min-w-0">
        
        {/* Card Header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#0E0D0C] border border-white/10 text-[#A90E02]">
              <IconComponent className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-display-heavy group-hover:text-[#FFFBD4] transition-colors duration-300">
                {domain}
              </h3>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#8C8C8C]">
                {domainSkills.length} Core Competencies
              </span>
            </div>
          </div>
          <span className="text-xs font-mono text-[#A90E02] font-bold">
            0{index + 1}
          </span>
        </div>

        {/* Skill Proficiency Meters */}
        <div className="space-y-4 my-6">
          {domainSkills.map((skill) => (
            <div key={skill.name} className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#D4D0CD] font-medium flex items-center gap-2">
                  <span>{skill.icon}</span> {skill.name}
                </span>
                <span className="text-[#FFFBD4] font-bold">{skill.level}%</span>
              </div>
              <div className="h-1.5 w-full bg-[#0E0D0C] overflow-hidden border border-white/5">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#A90E02] to-[#FF5533]"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Action Toggle Button */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#FFFBD4] hover:text-[#A90E02] transition-colors py-1 group/btn cursor-pointer"
          >
            <span>{isExpanded ? "Collapse Spec ↖" : "System Spec ↘"}</span>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-3.5 h-3.5 text-[#A90E02]" />
            </motion.div>
          </button>
        </div>

        {/* Expandable System Architecture Spec Drawer */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden mt-6 pt-6 border-t border-white/10 space-y-5"
            >
              {/* Protocols & Architecture */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#A90E02] mb-1.5 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" /> Architecture &amp; Protocols
                </h4>
                <p className="text-xs sm:text-sm text-[#D4D0CD] leading-relaxed bg-[#0E0D0C]/60 p-3.5 border-l-2 border-[#A90E02]">
                  {meta.protocols}
                </p>
              </div>

              {/* Performance & Memory Notes */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#FFFBD4] mb-1.5 font-bold">
                  Performance &amp; Memory Optimizations
                </h4>
                <p className="text-xs sm:text-sm text-[#8C8C8C] leading-relaxed italic bg-[#0E0D0C]/40 p-3.5 border border-white/5">
                  &ldquo;{meta.optimizations}&rdquo;
                </p>
              </div>

              {/* Key Frameworks & Tooling Chips */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#8C8C8C] mb-2 font-bold">
                  Key Frameworks &amp; Tooling
                </h4>
                <div className="flex flex-wrap gap-2">
                  {meta.tools.map((tool) => (
                    <motion.span
                      key={tool}
                      whileHover={{ scale: 1.08 }}
                      className="px-3 py-1 text-xs font-mono bg-[#0E0D0C] text-[#FFFBD4] border border-white/10 hover:border-[#A90E02] hover:bg-[#A90E02]/10 transition-all cursor-pointer"
                    >
                      {tool}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}

/**
 * Skills Section — Technical Skills, Architecture & Core Competencies Component
 */
export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedDomain, setSelectedDomain] = useState("All");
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

  /* Simulated Async Tab Switching */
  const handleDomainChange = (domain: string) => {
    if (domain === selectedDomain) return;
    setIsLoading(true);
    setSelectedDomain(domain);

    setTimeout(() => {
      setIsLoading(false);
    }, 400);
  };

  /* Group skills into domains */
  const domainGroups: Record<string, typeof skills> = {
    "Languages & Core": skills.filter((s) => s.category === "Programming" || s.category === "Core CS"),
    "Software Development": skills.filter((s) => s.category === "Frontend" || s.category === "Backend"),
    "Systems & Networks": skills.filter((s) => s.category === "Core CS" || s.category === "Backend"),
    "Architecture & DevOps": skills.filter((s) => s.category === "Tools" || s.category === "AI/ML"),
  };

  const displayedDomains =
    selectedDomain === "All"
      ? Object.keys(domainGroups)
      : [selectedDomain];

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="py-28 md:py-40 bg-[#0E0D0C] relative overflow-hidden border-t border-white/5"
    >
      {/* Background Ambient Orbs */}
      <div className="absolute top-1/3 left-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(169,14,2,0.4), transparent 70%)", filter: "blur(80px)" }}
      />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(255,251,212,0.2), transparent 70%)", filter: "blur(80px)" }}
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header Stack */}
        <motion.div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          <div>
            <motion.span
              variants={textPopUpVariant}
              className="block font-script-accent text-[#A90E02] text-5xl sm:text-6xl font-bold mb-2 select-none"
            >
              Technical Core &amp;
            </motion.span>
            <motion.h2
              variants={textPopUpVariant}
              className="font-display-heavy text-white leading-none tracking-tight uppercase"
              style={{ fontSize: "clamp(3.5rem, 8vw, 7.5rem)", textRendering: "geometricPrecision" }}
            >
              Architecture Specs
            </motion.h2>
          </div>

          {/* Domain Tab Navigation Bar */}
          <motion.div
            variants={textPopUpVariant}
            className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none"
          >
            {SKILL_DOMAINS.map((domain) => {
              const isActive = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  onClick={() => handleDomainChange(domain)}
                  className={`relative px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer shrink-0 border ${
                    isActive
                      ? "text-[#FFFBD4] font-bold border-[#A90E02] bg-[#A90E02]/90 shadow-[0_0_15px_rgba(169,14,2,0.4)]"
                      : "text-[#8C8C8C] border-white/10 hover:text-white hover:border-white/30 bg-[#221B1B]"
                  }`}
                >
                  {domain}
                  {isActive && (
                    <motion.div
                      layoutId="activeSkillTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF2D2D]"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Dynamic Skeleton UI or Filtered Skill Architecture Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
            <SkillSkeletonCard />
            <SkillSkeletonCard />
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 xl:grid-cols-2 gap-10 items-start"
          >
            <AnimatePresence mode="popLayout">
              {displayedDomains.map((domain, idx) => (
                <SkillNodeCard
                  key={`domain-${domain}`}
                  domain={domain}
                  domainSkills={domainGroups[domain] || skills.slice(0, 4)}
                  index={idx}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

      </div>
    </section>
  );
}
