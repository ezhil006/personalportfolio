"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Cinematic loading screen with animated ESA monogram,
 * AI waveform visualization, particle bursts, and progress bar.
 */
export default function LoadingScreen({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"logo" | "waveform" | "complete">("logo");

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Accelerating progress curve
        const increment = prev < 30 ? 2 : prev < 70 ? 3 : prev < 90 ? 2 : 1;
        return Math.min(prev + increment, 100);
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress > 30) setPhase("waveform");
    if (progress >= 100) {
      setPhase("complete");
      const timer = setTimeout(onComplete, 800);
      return () => clearTimeout(timer);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {phase !== "complete" && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "#050510" }}
          exit={{
            opacity: 0,
            scale: 1.1,
            filter: "blur(10px)",
          }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Background glow */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,240,255,0.3) 0%, rgba(124,58,237,0.2) 40%, transparent 70%)",
              }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.15, 0.25, 0.15],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {/* Floating particles */}
          <div className="absolute inset-0">
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-1 w-1 rounded-full bg-cyan/40"
                style={{
                  left: `${(i * 13) % 100}%`,
                  top: `${(i * 29) % 100}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0, 0.6, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 2 + ((i * 7) % 3),
                  repeat: Infinity,
                  delay: (i * 3) % 2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* ESA Monogram Logo */}
          <motion.div
            className="relative mb-12"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_0_30px_rgba(0,240,255,0.4)]"
            >
              {/* Hexagonal border */}
              <motion.path
                d="M60 5 L110 30 L110 90 L60 115 L10 90 L10 30 Z"
                stroke="url(#logoGradient)"
                strokeWidth="1.5"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              {/* E */}
              <motion.text
                x="22"
                y="72"
                fontFamily="var(--font-space-grotesk), system-ui"
                fontSize="28"
                fontWeight="700"
                fill="url(#logoGradient)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                E
              </motion.text>
              {/* S */}
              <motion.text
                x="47"
                y="72"
                fontFamily="var(--font-space-grotesk), system-ui"
                fontSize="28"
                fontWeight="700"
                fill="url(#logoGradient)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
              >
                S
              </motion.text>
              {/* A */}
              <motion.text
                x="72"
                y="72"
                fontFamily="var(--font-space-grotesk), system-ui"
                fontSize="28"
                fontWeight="700"
                fill="url(#logoGradient)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                A
              </motion.text>
              <defs>
                <linearGradient id="logoGradient" x1="0" y1="0" x2="120" y2="120">
                  <stop offset="0%" stopColor="#00f0ff" />
                  <stop offset="50%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#ff006e" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* AI Waveform */}
          <motion.div
            className="mb-10 flex items-end gap-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === "waveform" ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-1 rounded-full bg-gradient-to-t from-cyan to-violet"
                animate={{
                  height: [4, 12 + ((i * 11) % 20), 4],
                }}
                transition={{
                  duration: 0.6 + (((i * 7) % 5) * 0.1),
                  repeat: Infinity,
                  delay: i * 0.05,
                  ease: "easeInOut",
                }}
                style={{ height: 4 }}
              />
            ))}
          </motion.div>

          {/* Progress bar */}
          <div className="relative w-64">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/5">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: "linear-gradient(90deg, #00f0ff, #7c3aed, #ff006e)",
                  width: `${progress}%`,
                }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <motion.p
              className="mt-3 text-center font-mono text-xs tracking-widest text-text-secondary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {progress < 100 ? `INITIALIZING... ${progress}%` : "READY"}
            </motion.p>
          </div>

          {/* Decorative text */}
          <motion.p
            className="absolute bottom-8 text-[10px] tracking-[0.3em] text-text-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 1.5 }}
          >
            EZHIL SUVINARASU. A — PORTFOLIO v1.0
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
