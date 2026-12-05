"use client";

import { useRef, MouseEvent } from "react";
import dynamic from "next/dynamic";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Download, Mail, Sparkles } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { scrollViewport } from "@/lib/animations";
import Image from "next/image";

const PyramidLoader = dynamic(() => import("@/components/ui/PyramidLoader"), {
  loading: () => <div className="h-[56.25vh] w-[56.25vw]" aria-hidden="true" />,
});

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

/**
 * High-Impact Editorial Studio Portrait Hero Section
 * 
 * Palette & Tokens:
 * - Canvas: #0E0D0C (Warm Charcoal)
 * - Surface cards: #221B1B
 * - Crimson Accents: #A90E02 / #FF2D2D
 * - Typography: #FFFBD4 / #FFFFFF / #D4D0CD / #B0ACAA
 */
export default function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse-tracking 3D tilt spring physics (capped at ±6 degrees)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const slowPopUp = (delay = 0) => ({
    initial: { opacity: 0, y: 28, scale: 0.94 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: scrollViewport,
    transition: {
      duration: 1.15,
      delay,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#0E0D0C] pt-28 pb-0"
    >
      {/* Background Ambient Radial Orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -left-32 w-[650px] h-[650px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(169,14,2,0.4), transparent 70%)",
            filter: "blur(90px)",
          }}
        />
        <div
          className="absolute top-1/3 right-0 w-[550px] h-[550px] rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, rgba(255,45,45,0.25), transparent 70%)",
            filter: "blur(100px)",
          }}
        />
      </div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto max-w-[1280px] w-full px-6 md:px-16 flex-1 flex flex-col justify-center gap-10 py-8">

        {/* 3D Pyramid Feature at Top of Hero */}
        <motion.div
          {...slowPopUp(0)}
          className="flex w-full items-center justify-center"
        >
          <PyramidLoader />
        </motion.div>

        {/* Phase 1: Status Badge & Top HUD Bar */}
        <motion.div
          {...slowPopUp(0.1)}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6"
        >
          {/* Left Badge: Glassmorphism pill with pulsating emerald green dot */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#221B1B] border border-white/10 shadow-sm backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4edea3] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4edea3]" />
            </span>
            <span className="font-mono-label text-mono-label text-white uppercase tracking-widest text-[11px] font-bold">
              AVAILABLE FOR ENGINEERING ROLES
            </span>
          </div>

          {/* Right Tag: Monospace Label */}
          <div className="font-mono-label text-[#B0ACAA] text-xs uppercase tracking-wider">
            B.Tech IT • Karpagam Institute of Technology
          </div>
        </motion.div>

        {/* Hero Content Grid (Asymmetric Layout) */}
        <div className="grid md:grid-cols-12 gap-12 items-center">
          
          {/* Left Column — Editorial Typography Stack & Action HUD */}
          <div className="md:col-span-7 flex flex-col gap-6">
            
            {/* Layered Editorial Headline Stack */}
            <div className="flex flex-col relative select-none">
              <motion.h1
                {...slowPopUp(0.18)}
                className="font-display-heavy text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[0.95]"
              >
                BUILDING SCALABLE
              </motion.h1>
              <motion.span
                {...slowPopUp(0.3)}
                className="font-script-accent text-[#FF2D2D] text-6xl sm:text-7xl md:text-8xl lg:text-9xl -mt-4 sm:-mt-6 tracking-wide transform -rotate-1 drop-shadow-[0_0_35px_rgba(255,45,45,0.7)] font-bold"
              >
                Software &amp; Systems
              </motion.span>
            </div>

            {/* Bio Paragraph */}
            <motion.p
              {...slowPopUp(0.42)}
              className="text-[#D4D0CD] text-body-lg max-w-[600px] leading-[1.65] font-editorial-body"
            >
              Passionate Information Technology student and software developer specializing in high-performance web applications, clean API architectures, and digital solutions. Focused on writing clean, production-ready code with measurable impact.
            </motion.p>

            {/* Action HUD & Professional Dock */}
            <motion.div
              {...slowPopUp(0.52)}
              className="flex flex-wrap gap-4 items-center pt-2"
            >
              {/* Primary CTA: Solid Crimson Button */}
              <a
                href="/Ezhil_Suvinarasu_Resume.pdf"
                download="Ezhil_Suvinarasu_Resume.pdf"
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#A90E02] text-white font-bold text-base shadow-[0_0_30px_rgba(169,14,2,0.5)] hover:shadow-[0_0_45px_rgba(255,45,45,0.85)] hover:bg-[#FF2D2D] transition-all duration-300 active:scale-95 overflow-hidden"
              >
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
                <Download size={18} className="text-white group-hover:translate-y-0.5 transition-transform" />
                <span>Download Resume (PDF)</span>
              </a>

              {/* Secondary CTA: Glassmorphism Pill Button */}
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-white/35 bg-[#221B1B]/70 text-[#FFFBD4] font-medium text-sm hover:bg-white/10 transition-all duration-300 active:scale-95 shadow-sm"
              >
                <span>View Top Repositories ↘</span>
              </a>

              {/* Social Dock */}
              <div className="flex items-center gap-2 pl-2">
                <a
                  href={personalInfo.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-[#221B1B] border border-white/15 flex items-center justify-center text-white hover:text-[#FF2D2D] hover:border-[#FF2D2D]/60 transition-all duration-300"
                  title="GitHub Profile"
                >
                  <GithubIcon />
                </a>

                <a
                  href={personalInfo.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-[#221B1B] border border-white/15 flex items-center justify-center text-white hover:text-[#FF2D2D] hover:border-[#FF2D2D]/60 transition-all duration-300"
                  title="LinkedIn Profile"
                >
                  <LinkedInIcon />
                </a>

                <a
                  href={`mailto:${personalInfo.email}`}
                  className="w-11 h-11 rounded-full bg-[#221B1B] border border-white/15 flex items-center justify-center text-white hover:text-[#FF2D2D] hover:border-[#FF2D2D]/60 transition-all duration-300"
                  title="Send Email"
                >
                  <Mail size={16} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column — Phase 2: Studio Portrait Card with 3D Tilt */}
          <motion.div
            {...slowPopUp(0.28)}
            className="md:col-span-5 flex justify-center relative perspective-1000"
          >
            <motion.div
              ref={cardRef}
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="group relative w-full max-w-[380px] bg-[#221B1B] border border-white/15 rounded-[2px] p-2 shadow-2xl transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(169,14,2,0.35)]"
            >
              {/* SVG Diagonal Light-Sweep Overlay */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none z-20" />

              {/* Portrait Image Container with Hover Zoom */}
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded-[2px] bg-[#0E0D0C]">
                <Image
                  src="/textures/portrait.jpg"
                  alt="Ezhil Suvinarasu Studio Portrait"
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#221B1B] via-transparent to-transparent opacity-80 z-10" />
              </div>

              {/* Overlapping HUD Metadata Overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-30 bg-[#0E0D0C]/90 border border-white/15 rounded-[2px] p-4 backdrop-blur-md shadow-lg">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5 font-mono-label text-xs text-white font-bold uppercase tracking-wider">
                    <Sparkles size={14} className="text-[#FF2D2D] animate-pulse" />
                    <span>EZHIL SUVINARASU A</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Phase 3: Bottom Ticker / Tech Stack Bar */}
      <motion.div
        {...slowPopUp(0.2)}
        className="relative z-10 border-t border-white/10 bg-[#0E0D0C]/90 py-3.5 px-6"
      >
        <div className="mx-auto max-w-[1280px] w-full flex items-center justify-between text-xs font-mono-label text-[#B0ACAA] tracking-widest uppercase overflow-x-auto whitespace-nowrap scrollbar-none">
          <span className="hidden sm:inline text-white/30"></span>
          <span className="text-[#FF2D2D]">COIMBATORE, INDIA</span>
        </div>
      </motion.div>
    </section>
  );
}
