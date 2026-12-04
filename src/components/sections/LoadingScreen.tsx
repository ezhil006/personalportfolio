"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";

const PyramidLoader = dynamic(() => import("@/components/ui/PyramidLoader"), {
  loading: () => <div className="h-[300px] w-[300px]" aria-hidden="true" />,
});

const LOADING_MESSAGES = [
  "INITIALIZING CORE...",
  "LOADING 3D GEOMETRY...",
  "CALIBRATING INTERFACE...",
  "PREPARING PORTFOLIO...",
];

interface LoadingScreenProps {
  onComplete?: () => void;
  indeterminate?: boolean;
}

/**
 * Full-screen dynamic loading page featuring the 3D Uiverse pyramid loader,
 * dynamic status messages, particle field, and progress indicator.
 */
export default function LoadingScreen({
  onComplete,
  indeterminate = false,
}: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (indeterminate) {
      const msgInterval = setInterval(() => {
        setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 1400);
      return () => clearInterval(msgInterval);
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const increment = prev < 30 ? 2 : prev < 70 ? 3 : prev < 90 ? 2 : 1;
        return Math.min(prev + increment, 100);
      });
    }, 40);

    return () => clearInterval(interval);
  }, [indeterminate]);

  useEffect(() => {
    if (!indeterminate && progress >= 100 && onComplete) {
      const timer = setTimeout(onComplete, 700);
      return () => clearTimeout(timer);
    }
  }, [indeterminate, progress, onComplete]);

  const isComplete = !indeterminate && progress >= 100;

  const statusText = indeterminate
    ? LOADING_MESSAGES[messageIndex]
    : progress >= 100
      ? "READY"
      : progress >= 75
        ? `${LOADING_MESSAGES[3]} ${progress}%`
        : progress >= 50
          ? `${LOADING_MESSAGES[2]} ${progress}%`
          : progress >= 25
            ? `${LOADING_MESSAGES[1]} ${progress}%`
            : `${LOADING_MESSAGES[0]} ${progress}%`;

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center overflow-hidden bg-[#0e0e0f]"
          exit={{
            opacity: 0,
            scale: 1.06,
            filter: "blur(10px)",
          }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Ambient radial glow matching the pyramid crimson-coral palette */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20"
              style={{
                background:
                  "radial-gradient(circle, rgba(224,17,95,0.28) 0%, rgba(255,111,97,0.16) 45%, transparent 72%)",
              }}
              animate={{
                scale: [1, 1.25, 1],
                opacity: [0.14, 0.26, 0.14],
              }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {/* Subtle floating particles */}
          <div className="pointer-events-none absolute inset-0">
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-1 w-1 rounded-full bg-[#ff6f61]/45"
                style={{
                  left: `${(i * 17) % 100}%`,
                  top: `${(i * 29) % 100}%`,
                }}
                animate={{
                  y: [0, -28, 0],
                  opacity: [0, 0.65, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 2.2 + ((i * 7) % 3),
                  repeat: Infinity,
                  delay: (i * 3) % 2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* 3D Pyramid Loader Animation */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <PyramidLoader />
          </motion.div>

          {/* Dynamic Progress & Status Readout */}
          <div className="relative -mt-10 w-64">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              {indeterminate ? (
                <motion.div
                  className="h-full w-1/2 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #e0115f, #ff6f61, #FFFBD4)",
                  }}
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ) : (
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #e0115f, #ff6f61, #FFFBD4)",
                    width: `${progress}%`,
                  }}
                  transition={{ duration: 0.1 }}
                />
              )}
            </div>

            <motion.p
              key={indeterminate ? messageIndex : "progress"}
              className="mt-3 text-center font-mono text-xs tracking-widest text-text-secondary"
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {statusText}
            </motion.p>
          </div>

          {/* Footer label */}
          <motion.p
            className="absolute bottom-8 text-[10px] tracking-[0.3em] text-text-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            transition={{ delay: 0.4 }}
          >
            EZHIL SUVINARASU. A — PORTFOLIO
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
