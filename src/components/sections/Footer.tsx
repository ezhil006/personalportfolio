"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { personalInfo } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";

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

const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/in/ezhilsuvinarasu", icon: LinkedInIcon },
  { label: "GitHub", href: "https://github.com/ezhil006", icon: GithubIcon },
  { label: "Twitter", href: "https://twitter.com/ezhilsuvinarasu", icon: TwitterIcon },
];

const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/**
 * Footer with gradient line, social links, nav, and copyright.
 */
export default function Footer() {
  return (
    <footer className="w-full relative overflow-hidden">
      {/* Top gradient divider */}
      <div className="h-px w-full"
        style={{ background: "linear-gradient(90deg, transparent, rgba(77,142,255,0.3), rgba(208,188,255,0.3), transparent)" }}
      />

      <div className="py-16 bg-surface-container-lowest">
        {/* Ambient glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(77,142,255,0.04), transparent 70%)", filter: "blur(40px)" }}
        />

        <div className="max-w-[1280px] mx-auto px-5 md:px-16 relative z-10">
          {/* Main footer row */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-12">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4d8eff] to-[#571bc1] flex items-center justify-center text-xs font-bold text-white">
                  EA
                </div>
                <div className="font-headline-md text-headline-md font-bold text-white">
                  Ezhil Suvinarasu
                </div>
              </div>
              <p className="text-on-surface-variant text-sm" style={{ maxWidth: "220px", textWrap: "balance" }}>
                Engineering intelligent software for real-world impact.
              </p>
            </motion.div>

            {/* Navigation */}
            <motion.div
              className="flex flex-wrap gap-x-6 gap-y-2"
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.15, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center gap-1 text-on-surface-variant text-sm hover:text-primary transition-colors duration-300"
                >
                  {link.label}
                  <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </motion.div>

            {/* Social */}
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.15, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 glass-card rounded-xl flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/30 transition-all duration-300"
                  whileHover={{ y: -4, boxShadow: "0 8px 20px rgba(77,142,255,0.2)", transition: { duration: 0.15 } }}
                  title={social.label}
                >
                  <social.icon />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Divider */}
          <div className="h-px bg-white/5 mb-8" />

          {/* Bottom row */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-on-surface-variant">
            <p>© 2026 Ezhil Suvinarasu. Crafted with precision.</p>
            <div className="flex items-center gap-2">
              <span className="font-mono-label text-mono-label text-[10px] uppercase tracking-widest">
                Built with
              </span>
              <div className="flex gap-2">
                {["Next.js", "Tailwind", "Framer Motion", "Three.js"].map((tech) => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
