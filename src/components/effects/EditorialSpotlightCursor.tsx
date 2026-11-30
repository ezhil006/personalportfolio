"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { useMediaQuery } from "@/hooks";

/**
 * Editorial Spotlight & Action Disc Cursor
 * Premium cursor featuring magnetic spring tracking, dynamic hover badges ("VIEW", "EXPLORE"),
 * glowing crimson ring, and precision crosshairs.
 */
export default function EditorialSpotlightCursor() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [cursorState, setCursorState] = useState<"default" | "hover" | "click">("default");
  const [hoverLabel, setHoverLabel] = useState<string>("");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth physics spring physics
  const springX = useSpring(mouseX, { stiffness: 450, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 28 });

  const trailingX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const trailingY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseDown = () => setCursorState("click");
    const handleMouseUp = () => setCursorState("default");

    const handleMouseEnterInteractive = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      setCursorState("hover");

      const customText = target.getAttribute("data-cursor-text");
      if (customText) {
        setHoverLabel(customText);
      } else if (target.tagName === "A" || target.getAttribute("role") === "button") {
        setHoverLabel("VIEW");
      } else if (target.tagName === "BUTTON") {
        setHoverLabel("OPEN");
      } else {
        setHoverLabel("EXPLORE");
      }
    };

    const handleMouseLeaveInteractive = () => {
      setCursorState("default");
      setHoverLabel("");
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Attach listeners to interactive elements
    const attachListeners = () => {
      const elements = document.querySelectorAll(
        "a, button, [role='button'], input, textarea, select, [data-cursor-hover]"
      );
      elements.forEach((el) => {
        el.addEventListener("mouseenter", handleMouseEnterInteractive);
        el.addEventListener("mouseleave", handleMouseLeaveInteractive);
      });
    };

    attachListeners();

    // Re-attach listeners when DOM updates
    const observer = new MutationObserver(attachListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      observer.disconnect();
    };
  }, [isMobile, mouseX, mouseY]);

  if (isMobile) return null;

  return (
    <>
      {/* 1. Trailing Ambient Spotlight Glow Disc */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9990] rounded-full mix-blend-screen"
        style={{
          x: trailingX,
          y: trailingY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: cursorState === "hover" ? 110 : 44,
          height: cursorState === "hover" ? 110 : 44,
          background:
            cursorState === "hover"
              ? "radial-gradient(circle, rgba(255, 45, 45, 0.35) 0%, rgba(255, 45, 45, 0.12) 50%, transparent 80%)"
              : "radial-gradient(circle, rgba(255, 45, 45, 0.2) 0%, transparent 70%)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />

      {/* 2. Primary Magnetic Ring & Label Badge */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] flex items-center justify-center rounded-full border border-[#FF2D2D]/60 backdrop-blur-[2px] backdrop-filter"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: cursorState === "hover" ? 72 : 36,
          height: cursorState === "hover" ? 72 : 36,
          backgroundColor:
            cursorState === "hover"
              ? "rgba(14, 13, 12, 0.85)"
              : cursorState === "click"
              ? "rgba(255, 45, 45, 0.3)"
              : "rgba(14, 13, 12, 0.2)",
          borderColor: cursorState === "hover" ? "#FF2D2D" : "rgba(255, 45, 45, 0.4)",
          boxShadow:
            cursorState === "hover"
              ? "0 0 25px rgba(255, 45, 45, 0.5), inset 0 0 15px rgba(255, 45, 45, 0.2)"
              : "0 0 12px rgba(255, 45, 45, 0.2)",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 24 }}
      >
        {/* Animated Action Label Text when Hovering */}
        {cursorState === "hover" && hoverLabel && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#FFFBD4]"
          >
            {hoverLabel}
          </motion.span>
        )}
      </motion.div>

      {/* 3. Center Precision Core Dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full bg-[#FF2D2D] shadow-[0_0_8px_#FF2D2D]"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: cursorState === "hover" ? 0 : cursorState === "click" ? 10 : 5,
          height: cursorState === "hover" ? 0 : cursorState === "click" ? 10 : 5,
          opacity: cursorState === "hover" ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
