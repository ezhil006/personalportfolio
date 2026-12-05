"use client";

import { motion } from "framer-motion";
import { Users, Brain, GraduationCap, Trophy, Code2, Zap, Sparkles } from "lucide-react";
import {
  staggerContainer,
  fadeUpVariant,
  textPopUpVariant,
  scrollViewport,
} from "@/lib/animations";

const bentoItems = [
  {
    icon: Users,
    iconColor: "text-[#A90E02]",
    borderAccent: "border-[#A90E02]/30 hover:border-[#A90E02]",
    glowColor: "rgba(169, 14, 2, 0.2)",
    glowHex: "#A90E02",
    label: "Leadership",
    labelColor: "text-[#A90E02]",
    title: "Vice-President",
    description:
      "Vice-President, IT Department at Karpagam Institute of Technology. Driving technical excellence and community growth among 500+ students.",
    tag: "IT Dept.",
    colSpan: "md:col-span-1",
    accent: "#A90E02",
  },
  {
    icon: Brain,
    iconColor: "text-[#FFFBD4]",
    borderAccent: "border-[#FFFBD4]/30 hover:border-[#FFFBD4]",
    glowColor: "rgba(255, 251, 212, 0.15)",
    glowHex: "#FFFBD4",
    label: "AI Enthusiast",
    labelColor: "text-[#FFFBD4]",
    title: "Machine Learning",
    description:
      "Specializing in Software Development with a focus on integrating ML for predictive analytics and real-world automation.",
    tag: "TensorFlow • PyTorch",
    colSpan: "md:col-span-1",
    accent: "#FFFBD4",
  },
  {
    icon: GraduationCap,
    iconColor: "text-[#A90E02]",
    borderAccent: "border-[#A90E02]/30 hover:border-[#A90E02]",
    glowColor: "rgba(169, 14, 2, 0.2)",
    glowHex: "#A90E02",
    label: "Education",
    labelColor: "text-[#A90E02]",
    title: "B.Tech IT",
    description:
      "Consistently ranking in the top percentile. Focused on R&D in algorithms, networking, and enterprise systems.",
    tag: "2025 — 2029",
    colSpan: "md:col-span-1",
    highlight: "2026",
    accent: "#A90E02",
  },
];

const stats = [
  { icon: Code2, value: "10+", label: "Projects built", color: "text-primary", glow: "rgba(77,142,255,0.2)" },
  { icon: Zap, value: "20+", label: "Technologies", color: "text-tertiary", glow: "rgba(78,222,163,0.2)" },
  { icon: Trophy, value: "Top 5%", label: "Academic rank", color: "text-secondary", glow: "rgba(208,188,255,0.2)" },
];

/**
 * About section — 3-column glassmorphic bento grid.
 * Scroll-triggered stagger reveal via whileInView.
 */
export default function About() {
  return (
    <section
      id="about"
      className="py-[160px] max-w-[1280px] mx-auto px-5 md:px-16"
    >
      {/* Section Header */}
      <motion.div
        className="mb-16 text-center"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        <motion.div
          variants={textPopUpVariant}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border-primary/20 mb-4"
        >
          <Sparkles size={12} className="text-primary" />
          <span className="font-mono-label text-mono-label text-primary uppercase tracking-widest text-[10px]">
            Who I Am
          </span>
        </motion.div>
        <motion.h2
          variants={textPopUpVariant}
          className="font-headline-lg text-headline-lg text-white mb-4"
        >
          Beyond the Code
        </motion.h2>
        <motion.p
          variants={textPopUpVariant}
          className="section-subtitle text-on-surface-variant text-body-md leading-relaxed mx-auto"
          style={{ maxWidth: "480px" }}
        >
          A developer, leader, and perpetual learner — building systems that matter.
        </motion.p>
      </motion.div>

      {/* Bento Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        {bentoItems.map((item) => (
          <motion.div
            key={item.title}
            variants={fadeUpVariant}
            className={`${item.colSpan} glass-card rounded-2xl p-8 flex flex-col justify-between group transition-all duration-500 ${item.borderAccent} cursor-default relative overflow-hidden`}
            whileHover={{
              y: -6,
              transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
            }}
          >
            {/* Background glow blob */}
            <div
              className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background: `radial-gradient(circle, ${item.glowColor}, transparent 70%)`,
                filter: "blur(20px)",
              }}
            />

            {/* Top */}
            <div className="mb-6 relative z-10">
              <div className="flex justify-between items-start mb-6">
                <motion.div
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: item.glowColor,
                    border: `1px solid ${item.glowColor}`,
                    boxShadow: `0 0 0 0 ${item.glowColor}`,
                  }}
                  whileHover={{ boxShadow: `0 0 20px ${item.glowColor}` }}
                >
                  <item.icon size={22} className={item.iconColor} />
                </motion.div>
                {item.highlight && (
                  <span className="text-3xl font-bold text-white font-display-hero opacity-20 group-hover:opacity-60 transition-opacity duration-300">
                    {item.highlight}
                  </span>
                )}
              </div>
              <span className={`font-mono-label text-mono-label ${item.labelColor} uppercase tracking-widest text-[10px] block mb-2`}>
                {item.label}
              </span>
              <h3 className="font-headline-md text-headline-md text-white mb-3">
                {item.title}
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Bottom tag */}
            <div className="pt-4 border-t border-white/5 relative z-10">
              <span className="tech-tag">{item.tag}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Stats Row */}
      <motion.div
        className="grid grid-cols-3 gap-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={fadeUpVariant}
            className="glass-card rounded-xl p-6 text-center group hover:border-white/20 transition-all duration-300 relative overflow-hidden"
            whileHover={{
              y: -4,
              boxShadow: `0 0 30px ${stat.glow}, 0 20px 40px rgba(0,0,0,0.3)`,
              transition: { duration: 0.2 }
            }}
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{ background: `radial-gradient(circle at 50% 0%, ${stat.glow}, transparent 70%)` }}
            />
            <stat.icon size={20} className={`${stat.color} mx-auto mb-3 relative z-10`} />
            <div className="text-2xl font-bold text-white mb-1 relative z-10">{stat.value}</div>
            <div className="font-mono-label text-mono-label text-on-surface-variant text-[11px] uppercase tracking-wider relative z-10">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
