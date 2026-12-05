"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import {
  staggerContainer,
  fadeUpVariant,
  fadeRightVariant,
  textPopUpVariant,
  scrollViewport,
} from "@/lib/animations";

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
 * Animated form input with underline focus effect.
 */
function AnimatedInput({
  label,
  type = "text",
  placeholder,
  multiline = false,
}: {
  label: string;
  type?: string;
  placeholder: string;
  multiline?: boolean;
}) {
  const [focused, setFocused] = useState(false);

  const sharedClass =
    "w-full bg-transparent border-0 border-b px-0 py-4 focus:ring-0 text-white placeholder:text-white/20 text-body-md outline-none transition-colors duration-300 resize-none";

  return (
    <div className="group">
      <label className="font-mono-label text-mono-label text-on-surface-variant block mb-2 uppercase text-[11px] tracking-widest">
        {label}
      </label>
      <div className="relative">
        {multiline ? (
          <textarea
            className={`${sharedClass} ${focused ? "border-primary" : "border-white/15"}`}
            placeholder={placeholder}
            rows={4}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
        ) : (
          <input
            type={type}
            className={`${sharedClass} ${focused ? "border-primary" : "border-white/15"}`}
            placeholder={placeholder}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
        )}
        {/* Animated focus underline */}
        <motion.div
          className="absolute bottom-0 left-0 h-px bg-primary"
          initial={{ width: 0 }}
          animate={{ width: focused ? "100%" : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

/**
 * Contact section with glassmorphic card, ambient glow orb,
 * animated underline form inputs, and magnetic send button.
 */
export default function Contact() {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleMagneticLeave = () => {
    if (btnRef.current) btnRef.current.style.transform = "translate(0, 0)";
  };

  return (
    <section
      id="contact"
      className="py-[160px] max-w-[1280px] mx-auto px-5 md:px-16"
    >
      <motion.div
        className="glass-card rounded-[40px] p-10 md:p-20 relative overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={scrollViewport}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Ambient Milano Red & Lemon Chiffon Orbs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full -mr-48 -mt-48 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(169,14,2,0.18), transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full -ml-24 -mb-24 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(255,251,212,0.1), transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        <div className="relative z-10 grid md:grid-cols-2 gap-16">
          {/* Left — Info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
          >
            <motion.div variants={textPopUpVariant}>
              <span className="font-mono-label text-mono-label text-[#A90E02] uppercase tracking-widest text-[11px] block mb-4 font-bold">
                Get in Touch
              </span>
              <h2 className="font-display-hero-mobile text-display-hero-mobile text-white mb-6 leading-tight">
                Let&apos;s build{" "}
                <br />
                something{" "}
                <br />
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  great.
                </span>
              </h2>
            </motion.div>

            <motion.p
              variants={textPopUpVariant}
              className="text-on-surface-variant text-body-md leading-relaxed mb-10"
            >
              I&apos;m currently open to collaborative innovation, research opportunities,
              and high-impact engineering roles.
            </motion.p>

            <motion.div variants={staggerContainer} className="flex flex-col gap-5">
              <motion.a
                variants={fadeUpVariant}
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 text-on-surface hover:text-primary transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl glass-card flex items-center justify-center border-primary/20 group-hover:border-primary/50 transition-colors">
                  <Mail size={16} className="text-primary" />
                </div>
                <span>{personalInfo.email}</span>
              </motion.a>
              <motion.div
                variants={fadeUpVariant}
                className="flex items-center gap-4 text-on-surface"
              >
                <div className="w-10 h-10 rounded-xl glass-card flex items-center justify-center border-white/10">
                  <MapPin size={16} className="text-on-surface-variant" />
                </div>
                <span>{personalInfo.location}</span>
              </motion.div>
            </motion.div>

            {/* Social links */}
            <motion.div variants={fadeUpVariant} className="flex gap-4 mt-10">
              <a
                href={personalInfo.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 transition-all"
              >
                <LinkedInIcon />
              </a>
              <a
                href={personalInfo.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 transition-all"
              >
                <GithubIcon />
              </a>
            </motion.div>
          </motion.div>

          {/* Right — Form */}
          <motion.form
            className="flex flex-col gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            onSubmit={(e) => e.preventDefault()}
          >
            <motion.div variants={fadeRightVariant}>
              <AnimatedInput label="Full Name" placeholder="Your name" />
            </motion.div>
            <motion.div variants={fadeRightVariant}>
              <AnimatedInput label="Email Address" type="email" placeholder="yourname@example.com" />
            </motion.div>
            <motion.div variants={fadeRightVariant}>
              <AnimatedInput label="Subject" placeholder="What's this about?" />
            </motion.div>
            <motion.div variants={fadeRightVariant}>
              <AnimatedInput label="Message" placeholder="How can I help you?" multiline />
            </motion.div>

            {/* Magnetic Submit Button */}
            <motion.div variants={fadeRightVariant}>
              <button
                ref={btnRef}
                type="submit"
                className="magnetic-button w-full py-5 rounded-2xl bg-primary-container text-on-primary-container font-bold text-base flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(173,198,255,0.3)] transition-all duration-300 active:scale-[0.98]"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
              >
                Send Proposal
                <Send size={16} />
              </button>
            </motion.div>
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
}
