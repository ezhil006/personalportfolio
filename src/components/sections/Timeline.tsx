"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { experience, education, certificates } from "@/data/portfolio";
import {
  staggerContainer,
  timelineNodeVariant,
  textPopUpVariant,
  scrollViewport,
} from "@/lib/animations";
import { Briefcase, GraduationCap, Award, ExternalLink } from "lucide-react";

type TimelineEntry = {
  id: string;
  label: string;
  labelColor: string;
  dotColor: string;
  dotBg: string;
  dotGlow: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  subtitle: string;
  description: string;
  bullets?: string[];
  link?: string;
};

const timelineEntries: TimelineEntry[] = [
  {
    id: "role-1",
    label: "Current Role",
    labelColor: "text-[#A90E02]",
    dotColor: "text-[#A90E02]",
    dotBg: "rgba(169,14,2,0.15)",
    dotGlow: "0 0 15px rgba(169, 14, 2, 0.6), 0 0 30px rgba(169, 14, 2, 0.3)",
    icon: Briefcase,
    title: "Vice-President, IT Department",
    subtitle: "Karpagam Institute of Technology · 2026 – Present",
    description:
      "Leading student development initiatives, organizing hackathons, and fostering a culture of innovation among 500+ students.",
    bullets: [
      "Organized inter-collegiate hackathons",
      "Mentored 50+ junior students",
      "Led department-wide technical initiatives",
    ],
  },
  {
    id: "edu-1",
    label: "Education",
    labelColor: "text-[#FFFBD4]",
    dotColor: "text-[#FFFBD4]",
    dotBg: "rgba(255,251,212,0.15)",
    dotGlow: "0 0 15px rgba(255, 251, 212, 0.5), 0 0 30px rgba(255, 251, 212, 0.2)",
    icon: GraduationCap,
    title: "B.Tech in Information Technology",
    subtitle: "Karpagam Institute of Technology · 2025 – 2029",
    description:
      "Focusing on Advanced Algorithms, Machine Learning, and Enterprise System Architecture.",
    bullets: [
      "Specialization in Software Development",
      "AI/ML research track",
      "Published research at ICLTSET'26",
    ],
  },
  {
    id: "award-1",
    label: "Recognition",
    labelColor: "text-[#A90E02]",
    dotColor: "text-[#A90E02]",
    dotBg: "rgba(169,14,2,0.15)",
    dotGlow: "0 0 15px rgba(169, 14, 2, 0.6), 0 0 30px rgba(169, 14, 2, 0.3)",
    icon: Award,
    title: "Top Percentile Performer",
    subtitle: "Academic Excellence Award · 2026",
    description:
      "Recognized for outstanding technical contribution and academic standing within the department.",
  },
  {
    id: "research-1",
    label: "Research",
    labelColor: "text-primary",
    dotColor: "text-primary",
    dotBg: "rgba(77,142,255,0.08)",
    dotGlow: "0 0 12px rgba(173, 198, 255, 0.4)",
    icon: Award,
    title: "ICLTSET'26 Conference Presentation",
    subtitle: "International Conference on Latest Trends in Science, Engineering & Technology",
    description:
      "Presented research on Architectural Realities and Network Virtualization — exploring modern networking paradigms and cloud virtualization technologies.",
  },
];

/**
 * Timeline section — Journey & Growth.
 * Vertical timeline with glowing dot nodes, staggered scroll reveal,
 * and scroll-driven line animation.
 */
export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-[160px] max-w-[1280px] mx-auto px-5 md:px-16"
    >
      {/* Header */}
      <motion.div
        className="text-center mb-20"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        <motion.span
          variants={textPopUpVariant}
          className="font-mono-label text-mono-label text-primary uppercase tracking-widest text-[11px] block mb-3"
        >
          Career &amp; Education
        </motion.span>
        <motion.h2
          variants={textPopUpVariant}
          className="font-headline-lg text-headline-lg text-white mb-4"
        >
          Journey &amp; Growth
        </motion.h2>
        <motion.p
          variants={textPopUpVariant}
          className="section-subtitle text-on-surface-variant leading-relaxed mx-auto"
          style={{ maxWidth: "520px" }}
        >
          Every milestone, every line of code, every challenge solved — building toward something extraordinary.
        </motion.p>
      </motion.div>

      {/* Timeline */}
      <div className="max-w-2xl mx-auto relative">
        {/* Scroll-driven vertical line */}
        <div className="absolute left-4 top-0 bottom-0 w-px overflow-hidden"
          style={{ background: "rgba(255,255,255,0.05)" }}
        >
          <motion.div
            className="w-full"
            style={{
              height: lineHeight,
              background: "linear-gradient(to bottom, rgba(173,198,255,0.6), rgba(208,188,255,0.4), rgba(78,222,163,0.3), transparent)",
            }}
          />
        </div>

        <motion.div
          className="space-y-0"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          {timelineEntries.map((entry, index) => (
            <motion.div
              key={entry.id}
              variants={timelineNodeVariant}
              className={`relative pl-14 ${index < timelineEntries.length - 1 ? "pb-14" : ""}`}
            >
              {/* Glowing dot node */}
              <motion.div
                className="absolute left-0 top-0 w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  background: entry.dotBg,
                  border: `1px solid ${entry.dotBg.replace("0.12", "0.3")}`,
                }}
                whileInView={{
                  boxShadow: [
                    "0 0 0 rgba(0,0,0,0)",
                    entry.dotGlow,
                    "0 0 0 rgba(0,0,0,0)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: index * 0.3,
                }}
              >
                <entry.icon size={14} className={entry.dotColor} />
              </motion.div>

              {/* Content card */}
              <motion.div
                className="glass-card rounded-2xl p-6 transition-all duration-300 hover:border-white/20 group relative overflow-hidden"
                whileHover={{
                  x: 6,
                  transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
                }}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at top left, ${entry.dotBg.replace("0.12", "0.08")}, transparent 60%)` }}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-2">
                    <span className={`font-mono-label text-mono-label ${entry.labelColor} uppercase tracking-widest text-[10px] block`}>
                      {entry.label}
                    </span>
                    {entry.link && (
                      <a href={entry.link} target="_blank" rel="noopener noreferrer"
                        className="text-on-surface-variant hover:text-primary transition-colors">
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                  <h3 className="font-headline-md text-headline-md text-white mb-1">
                    {entry.title}
                  </h3>
                  <span className="text-on-surface-variant text-sm block mb-3">
                    {entry.subtitle}
                  </span>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    {entry.description}
                  </p>

                  {entry.bullets && (
                    <ul className="mt-4 space-y-2">
                      {entry.bullets.map((b, i) => (
                        <motion.li
                          key={i}
                          className="flex items-start gap-2 text-on-surface-variant text-sm"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.07 }}
                        >
                          <span className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${entry.labelColor.replace("text-", "bg-")} opacity-70`} />
                          {b}
                        </motion.li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
