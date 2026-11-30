"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  animate?: boolean;
  as?: "h1" | "h2" | "h3" | "span" | "p";
}

/**
 * Text with animated gradient color cycling.
 * Used for hero headings and section accents.
 */
export default function GradientText({
  children,
  className,
  animate = true,
  as: Component = "span",
}: GradientTextProps) {
  const MotionComponent = motion.create(Component);

  return (
    <MotionComponent
      className={cn(animate ? "gradient-text" : "gradient-text-static", className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionComponent>
  );
}
