"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { useLenis } from "lenis/react";
import { navItems } from "@/data/navigation";
import { cn } from "@/lib/utils";

/**
 * Floating glassmorphic navigation bar with:
 * - Active section highlighting (Stitch "Obsidian & Electric" brand colors)
 * - Scroll progress indicator (gradient)
 * - Animated hamburger for mobile
 * - Smooth scroll to sections via Lenis
 */
export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Determine active section by checking which section is visible
      const sectionIds = navItems.map((item) => item.href.slice(1));
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const id = href.slice(1);
    const element = document.getElementById(id);
    if (element) {
      if (lenis) {
        lenis.scrollTo(element, { duration: 1.4 });
      } else {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed left-0 top-0 z-[100] h-[2px] origin-left"
        style={{
          scaleX: scrollYProgress,
          background: "linear-gradient(90deg, #A90E02, #FFFBD4, #FF5533)",
        }}
      />

      {/* Desktop Navbar */}
      <motion.nav
        className={cn(
          "fixed left-1/2 top-4 z-[99] hidden -translate-x-1/2 md:flex",
          "items-center gap-0.5 rounded-full px-2 py-2 border border-white/10",
          "transition-all duration-500",
          isScrolled
            ? "bg-[#221B1B]/80 backdrop-blur-md shadow-2xl shadow-black/60"
            : "bg-[#0E0D0C]/60 backdrop-blur-sm"
        )}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Logo */}
        <motion.button
          onClick={() => scrollToSection("#home")}
          className="mr-2 flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-[#FFFBD4] bg-[#A90E02] border border-[#FFFBD4]/30 shadow-[0_0_15px_rgba(169,14,2,0.4)]"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.2 }}
        >
          EA
        </motion.button>

        {navItems.map((item) => {
          const isActive = activeSection === item.href.slice(1);
          return (
            <button
              key={item.href}
              onClick={() => scrollToSection(item.href)}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                isActive ? "text-[#FFFBD4] font-bold" : "text-[#B0ACAA] hover:text-white"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeSection"
                  className="absolute inset-0 rounded-full bg-[#A90E02] border border-[#FFFBD4]/40 shadow-[0_0_15px_rgba(169,14,2,0.4)]"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </motion.nav>

      {/* Mobile Hamburger */}
      <motion.button
        className={cn(
          "fixed right-4 top-4 z-[100] flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-full md:hidden",
          isScrolled || isMobileMenuOpen ? "glass" : "bg-transparent"
        )}
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        aria-label="Toggle menu"
      >
        <motion.span
          className="block h-0.5 w-5 bg-text-primary"
          animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 4 : 0 }}
          transition={{ duration: 0.3 }}
        />
        <motion.span
          className="block h-0.5 w-5 bg-text-primary"
          animate={{ opacity: isMobileMenuOpen ? 0 : 1, x: isMobileMenuOpen ? -10 : 0 }}
          transition={{ duration: 0.3 }}
        />
        <motion.span
          className="block h-0.5 w-5 bg-text-primary"
          animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -4 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </motion.button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[98] flex flex-col items-center justify-center gap-6 md:hidden"
            style={{ background: "rgba(14, 14, 15, 0.96)", backdropFilter: "blur(24px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Ambient orb */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(77,142,255,0.08), transparent 70%)", filter: "blur(40px)" }}
            />
            {navItems.map((item, i) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <motion.button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className={cn(
                    "text-2xl font-semibold transition-colors relative",
                    isActive ? "gradient-text" : "text-text-secondary hover:text-text-primary"
                  )}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                >
                  {item.label}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
