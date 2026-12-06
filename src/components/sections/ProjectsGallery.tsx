"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Code2,
  MonitorSmartphone,
  Database,
  GitBranch,
  Brain,
  Maximize2,
  X,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  staggerContainer,
  textPopUpVariant,
  scrollViewport,
} from "@/lib/animations";
import styles from "./ProjectsGallery.module.css";

interface StackTag {
  label: string;
  highlighted?: boolean;
}

interface StackCard {
  id: string;
  indexLabel: string;
  eyebrow: string;
  eyebrowColor: "coral" | "emerald";
  title: string;
  description: string;
  expandedSummary: string;
  highlights: string[];
  variant: "elevated" | "filled";
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  iconColorClass: string;
  tags: StackTag[];
  footerLeft: string;
  footerRight: string;
}

const STACK_CARDS: StackCard[] = [
  {
    id: "programming-languages",
    indexLabel: "01",
    eyebrow: "Foundations",
    eyebrowColor: "coral",
    title: "Programming Languages",
    description:
      "Systems-level memory control, object-oriented design patterns, and rapid algorithmic scripting across compiled and interpreted runtimes.",
    expandedSummary:
      "Strong multi-paradigm foundation spanning low-level procedural memory management in C/C++, strongly typed object-oriented architecture in Java, and rapid backend/AI prototyping in Python.",
    highlights: [
      "Manual memory & pointer semantics, data structures, and performance-conscious code in C & C++",
      "Object-oriented modeling, inheritance hierarchies, and type-safe application logic in Java",
      "Fast API prototyping, automation, and machine learning workflows in Python",
      "Competitive problem solving and algorithmic complexity optimization",
    ],
    variant: "elevated",
    icon: Code2,
    iconColorClass: "text-[#FF2D2D]",
    tags: [
      { label: "C" },
      { label: "C++" },
      { label: "Java" },
      { label: "Python" },
    ],
    footerLeft: "4 Core Languages",
    footerRight: "Systems & Scripting",
  },
  {
    id: "web-mobile-dev",
    indexLabel: "02",
    eyebrow: "Software & Cross-Platform",
    eyebrowColor: "emerald",
    title: "Web & Mobile Development",
    description:
      "End-to-end product engineering—from semantic markup, responsive interfaces, and server-rendered React/Next.js apps to native-compiled Flutter mobile experiences.",
    expandedSummary:
      "Production-focused engineering across modern browser and mobile platforms: accessible HTML/CSS, strongly typed TypeScript, full React & Next.js App Router architectures, Node.js APIs, and cross-platform Flutter apps in Dart.",
    highlights: [
      "Modern React.js & Next.js App Router architectures with SSR, SSG, and interactive motion",
      "Type-safe client and server codebases with TypeScript and Node.js",
      "Cross-platform mobile development using Flutter and Dart (e.g., VALID8 AI)",
      "Responsive, hardware-accelerated UI systems built with Tailwind CSS",
    ],
    variant: "filled",
    icon: MonitorSmartphone,
    iconColorClass: "text-[#FFFBD4]",
    tags: [
      { label: "HTML" },
      { label: "CSS" },
      { label: "JavaScript" },
      { label: "TypeScript" },
      { label: "Node.js" },
      { label: "React.js", highlighted: true },
      { label: "Next.js", highlighted: true },
      { label: "Flutter" },
      { label: "Dart" },
    ],
    footerLeft: "9 Frameworks & Runtimes",
    footerRight: "Web · API · Mobile",
  },
  {
    id: "database",
    indexLabel: "03",
    eyebrow: "Persistence",
    eyebrowColor: "coral",
    title: "Database",
    description:
      "Relational schema normalization, indexing, and ACID-compliant query optimization.",
    expandedSummary:
      "Structured relational database modeling and query design focused on data integrity, normalized table relationships, index-backed lookups, and reliable backend persistence.",
    highlights: [
      "Normalized schema design (1NF–3NF) and foreign-key relationship modeling",
      "Complex joins, aggregations, and query tuning in SQL & MySQL",
      "ACID transaction safety for reliable application state",
    ],
    variant: "elevated",
    icon: Database,
    iconColorClass: "text-[#FF2D2D]",
    tags: [{ label: "SQL" }, { label: "MySQL" }],
    footerLeft: "Relational Engines",
    footerRight: "Schema & Queries",
  },
  {
    id: "tools-platforms",
    indexLabel: "04",
    eyebrow: "Workflow",
    eyebrowColor: "coral",
    title: "Tools & Platforms",
    description:
      "Distributed version control, branching strategies, pull-request reviews, and release automation.",
    expandedSummary:
      "Clean engineering workflows powered by Git history hygiene, collaborative GitHub branching/PR reviews, and automated CI/CD production deployments.",
    highlights: [
      "Feature branching, clean commit conventions, and merge conflict resolution in Git",
      "Collaborative repository management, issue tracking, and code reviews on GitHub",
      "Automated build and deployment pipelines connecting GitHub to Vercel",
    ],
    variant: "elevated",
    icon: GitBranch,
    iconColorClass: "text-[#FF2D2D]",
    tags: [{ label: "Git" }, { label: "GitHub" }],
    footerLeft: "Version Control",
    footerRight: "CI/CD & Collaboration",
  },
  {
    id: "core-cs",
    indexLabel: "05",
    eyebrow: "Theory & Intelligence",
    eyebrowColor: "coral",
    title: "Core CS Concepts",
    description:
      "Algorithmic problem solving, systems architecture, and applied machine intelligence spanning vision and natural language.",
    expandedSummary:
      "Deep computer science fundamentals connecting theoretical algorithms and OS/network mechanics with applied AI, Computer Vision, and Natural Language Processing systems.",
    highlights: [
      "Data Structures & Algorithms (DSA) for time- and space-efficient software design",
      "Core systems pillars: OOP, DBMS, Computer Networks, and Operating Systems",
      "Applied Artificial Intelligence, Computer Vision, and NLP integration",
    ],
    variant: "filled",
    icon: Brain,
    iconColorClass: "text-[#FF2D2D]",
    tags: [
      { label: "Data Structures & Algorithms (DSA)", highlighted: true },
      { label: "OOP" },
      { label: "DBMS" },
      { label: "Computer Networks" },
      { label: "Operating Systems" },
      { label: "AI" },
      { label: "Computer Vision" },
      { label: "NLP" },
    ],
    footerLeft: "8 Core Pillars",
    footerRight: "Systems · AI · Vision",
  },
];

/**
 * Projects & Technical Stack Continuous Right-to-Left Carousel.
 * Smoothly loops all cards from right to left and pauses when hovered or expanded on tap.
 */
export default function ProjectsGallery() {
  const [expandedCardIndex, setExpandedCardIndex] = useState<number | null>(
    null
  );
  const prefersReducedMotion = useReducedMotion();

  const expandedCard =
    expandedCardIndex !== null ? STACK_CARDS[expandedCardIndex] : null;
  const isTrackPaused = expandedCard !== null;

  /* Keyboard Escape & Arrow navigation when a card is expanded */
  useEffect(() => {
    if (expandedCardIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpandedCardIndex(null);
      } else if (e.key === "ArrowRight") {
        setExpandedCardIndex((prev) =>
          prev === null ? 0 : (prev + 1) % STACK_CARDS.length
        );
      } else if (e.key === "ArrowLeft") {
        setExpandedCardIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + STACK_CARDS.length) % STACK_CARDS.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [expandedCardIndex]);

  const loopItems = prefersReducedMotion
    ? STACK_CARDS.map((card, idx) => ({ card, idx, duplicate: false }))
    : [
      ...STACK_CARDS.map((card, idx) => ({ card, idx, duplicate: false })),
      ...STACK_CARDS.map((card, idx) => ({ card, idx, duplicate: true })),
    ];

  return (
    <section
      id="projects"
      className="py-24 md:py-36 bg-[#0E0D0C] relative overflow-hidden border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-10">
        {/* Editorial Section Header */}
        <motion.div
          className="flex flex-col gap-2 border-b border-[#32302F] pb-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          <div className="flex flex-col gap-2 max-w-2xl">
            <motion.h2
              variants={textPopUpVariant}
              className="text-3xl md:text-5xl font-bold text-[#FFFBD4] tracking-tight"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Projects &amp; Technical Stack
            </motion.h2>

            <motion.p
              variants={textPopUpVariant}
              className="text-base text-[#D4D0CD] leading-relaxed font-editorial-body"
            >
              A continuous right-to-left engineering deck. Hover to pause or tap
              any card to expand full architecture details.
            </motion.p>
          </div>
        </motion.div>
      </div>

      {/* Full-Width Continuous Right-to-Left Looping Grid Track */}
      <div
        aria-label="Technical Stack Looping Carousel"
        aria-roledescription="carousel"
        className={`relative mt-10 w-full overflow-hidden ${styles.viewport}`}
      >
        {/* Subtle left/right edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-[#0E0D0C] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-[#0E0D0C] to-transparent" />

        <div
          className={`${styles.track} ${isTrackPaused ? styles.trackPaused : ""
            } ${prefersReducedMotion
              ? "max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "gap-6 px-3 py-2"
            }`}
        >
          {loopItems.map(({ card, idx, duplicate }) => {
            const Icon = card.icon;
            const isFilled = card.variant === "filled";
            const cardBg = isFilled ? "bg-[#221B1B]" : "bg-[#1A1817]";
            const tagBg = isFilled ? "bg-[#1A1817]" : "bg-[#221B1B]";
            const eyebrowColorClass =
              card.eyebrowColor === "emerald"
                ? "text-[#4edea3]"
                : "text-[#FF5533]";

            return (
              <motion.button
                key={`${card.id}-${duplicate ? "dup" : "orig"}`}
                type="button"
                aria-hidden={duplicate || undefined}
                tabIndex={duplicate ? -1 : 0}
                onClick={() => setExpandedCardIndex(idx)}
                whileHover={{ y: -6, scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className={`${prefersReducedMotion
                    ? "w-full"
                    : "w-[310px] sm:w-[370px] lg:w-[410px] shrink-0"
                  } text-left group flex flex-col justify-between gap-6 p-7 rounded-xl ${cardBg} border border-[#32302F] hover:border-[#FF2D2D] hover:shadow-[0_18px_45px_rgba(169,14,2,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFBD4] transition-colors duration-150 cursor-pointer`}
              >
                <div className="flex flex-col gap-5 w-full">
                  <header className="flex items-start justify-between gap-4 w-full">
                    <div className="flex flex-col gap-1">
                      <span
                        className={`font-mono text-xs ${eyebrowColorClass} uppercase tracking-wider font-medium`}
                      >
                        {card.indexLabel} · {card.eyebrow}
                      </span>
                      <h3
                        className="text-xl sm:text-2xl font-semibold text-[#FFFBD4] group-hover:text-white transition-colors"
                        style={{ fontFamily: "Playfair Display, serif" }}
                      >
                        {card.title}
                      </h3>
                    </div>
                    <Icon
                      className={`w-5 h-5 shrink-0 ${card.iconColorClass}`}
                      aria-hidden={true}
                    />
                  </header>

                  <p className="text-sm text-[#D4D0CD] leading-relaxed font-editorial-body line-clamp-3">
                    {card.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <span
                        key={tag.label}
                        className={`font-mono text-xs font-medium px-3 py-1.5 rounded border ${tag.highlighted
                            ? "bg-[#400100] text-[#FFDAD4] border-[#A90E02]"
                            : `${tagBg} text-[#FFFBD4] border-[#32302F]`
                          }`}
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>
                </div>

                <footer className="w-full pt-4 border-t border-[#32302F] flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#B0ACAA]">
                    {card.footerLeft}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#FF5533] group-hover:text-[#FFFBD4] transition-colors">
                    <span>Tap to expand</span>
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </footer>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Expanded Information Overlay on Card Tap */}
      <AnimatePresence>
        {expandedCard && expandedCardIndex !== null && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 md:p-10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="expanded-stack-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExpandedCardIndex(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Expanded Card Panel */}
            <motion.div
              key={expandedCard.id}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-2xl rounded-2xl bg-[#1A1817] border border-[#A90E02]/60 shadow-[0_25px_70px_rgba(0,0,0,0.75)] p-6 sm:p-10 text-[#E5E2E3] max-h-[88vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#32302F]">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <Sparkles
                      className="w-3.5 h-3.5 text-[#FF2D2D]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs uppercase tracking-wider text-[#4edea3]">
                      {expandedCard.indexLabel} / 0{STACK_CARDS.length} ·{" "}
                      {expandedCard.eyebrow}
                    </span>
                  </div>
                  <h3
                    id="expanded-stack-title"
                    className="text-2xl sm:text-3xl font-bold text-[#FFFBD4]"
                    style={{ fontFamily: "Playfair Display, serif" }}
                  >
                    {expandedCard.title}
                  </h3>
                </div>

                <button
                  type="button"
                  aria-label="Close expanded details"
                  onClick={() => setExpandedCardIndex(null)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#221B1B] text-[#FFFBD4] border border-[#32302F] hover:border-[#FF2D2D] hover:bg-[#A90E02] hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Expanded Body */}
              <div className="py-6 flex flex-col gap-6">
                <p className="text-base text-[#D4D0CD] leading-relaxed font-editorial-body">
                  {expandedCard.expandedSummary}
                </p>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-[#FF5533] mb-3 font-semibold">
                    Key Capabilities &amp; Architecture
                  </h4>
                  <ul className="space-y-2.5">
                    {expandedCard.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#E5E2E3] leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#4edea3] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-[#B0ACAA] mb-3 font-semibold">
                    Technologies &amp; Topics ({expandedCard.tags.length})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {expandedCard.tags.map((tag) => (
                      <span
                        key={tag.label}
                        className={`font-mono text-xs font-medium px-3.5 py-2 rounded border ${tag.highlighted
                            ? "bg-[#400100] text-[#FFDAD4] border-[#A90E02]"
                            : "bg-[#221B1B] text-[#FFFBD4] border-[#32302F]"
                          }`}
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Navigation Between Cards */}
              <div className="pt-5 border-t border-[#32302F] flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#B0ACAA]">
                  {expandedCard.footerLeft} · {expandedCard.footerRight}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous card"
                    onClick={() =>
                      setExpandedCardIndex(
                        (expandedCardIndex - 1 + STACK_CARDS.length) %
                        STACK_CARDS.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#221B1B] text-[#FFFBD4] border border-[#32302F] hover:border-[#FF2D2D] font-mono text-xs cursor-pointer transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Next card"
                    onClick={() =>
                      setExpandedCardIndex(
                        (expandedCardIndex + 1) % STACK_CARDS.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#221B1B] text-[#FFFBD4] border border-[#32302F] hover:border-[#FF2D2D] font-mono text-xs cursor-pointer transition-colors"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
