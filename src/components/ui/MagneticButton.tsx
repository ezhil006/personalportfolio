"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "ghost";
  href?: string;
  onClick?: () => void;
  strength?: number;
  id?: string;
}

/**
 * Button that magnetically follows the cursor on hover.
 * Gives a satisfying, premium interactive feel.
 * Includes hover glow and scale effects per Stitch spec.
 */
export default function MagneticButton({
  children,
  className,
  variant = "primary",
  href,
  onClick,
  strength = 0.25,
  id,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0px, 0px)";
    ref.current.style.boxShadow = "";
  };

  const handleMouseEnter = () => {
    if (!ref.current) return;
    if (variant === "primary") {
      ref.current.style.boxShadow = "0 0 24px rgba(173, 198, 255, 0.5), 0 0 60px rgba(77, 142, 255, 0.2)";
    }
  };

  const buttonClasses = cn(
    "magnetic-btn",
    variant === "primary" ? "magnetic-btn-primary" : "magnetic-btn-ghost",
    className
  );

  const inner = (
    <motion.div
      ref={ref}
      id={id}
      className={buttonClasses}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      whileTap={{ scale: 0.95 }}
      style={{ transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease" }}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} className="inline-block" onClick={onClick}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" className="inline-block" onClick={onClick}>
      {inner}
    </button>
  );
}
