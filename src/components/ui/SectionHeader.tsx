"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

/**
 * Section title with gradient accent and scroll-triggered animation.
 */
export default function SectionHeader({
  title,
  subtitle,
  className,
  align = "center",
}: SectionHeaderProps) {
  return (
    <motion.div
      className={cn(
        "mb-16",
        align === "center" ? "text-center" : "text-left",
        className
      )}
      initial={{ opacity: 0, y: 28, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Accent line */}
      <div
        className={cn(
          "mb-4 flex items-center gap-3",
          align === "center" ? "justify-center" : "justify-start"
        )}
      >
        <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#A90E02]" />
        <span className="font-mono text-xs tracking-[0.3em] text-[#A90E02] uppercase font-bold">
          {subtitle || title}
        </span>
        <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#A90E02]" />
      </div>

      <h2 className="font-display-heavy text-3xl font-extrabold text-white sm:text-4xl md:text-5xl uppercase tracking-tight">
        {title}
      </h2>
    </motion.div>
  );
}
