"use client";

import { useEffect, useRef } from "react";
import { useMousePosition, useMediaQuery } from "@/hooks";

/**
 * Interactive dual-ring cursor that scales on hover,
 * morphs shape on links, and hides on mobile.
 */
export default function CustomCursor() {
  const { x, y } = useMousePosition(true);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const isHovering = useRef(false);

  useEffect(() => {
    if (isMobile) return;

    const handleMouseEnter = () => {
      isHovering.current = true;
      if (outerRef.current) {
        outerRef.current.style.width = "60px";
        outerRef.current.style.height = "60px";
        outerRef.current.style.borderColor = "rgba(0, 240, 255, 0.5)";
        outerRef.current.style.backgroundColor = "rgba(0, 240, 255, 0.05)";
      }
      if (innerRef.current) {
        innerRef.current.style.transform = "translate(-50%, -50%) scale(0.5)";
        innerRef.current.style.backgroundColor = "#00f0ff";
      }
    };

    const handleMouseLeave = () => {
      isHovering.current = false;
      if (outerRef.current) {
        outerRef.current.style.width = "40px";
        outerRef.current.style.height = "40px";
        outerRef.current.style.borderColor = "rgba(255, 255, 255, 0.2)";
        outerRef.current.style.backgroundColor = "transparent";
      }
      if (innerRef.current) {
        innerRef.current.style.transform = "translate(-50%, -50%) scale(1)";
        innerRef.current.style.backgroundColor = "rgba(255, 255, 255, 0.8)";
      }
    };

    // Attach hover listeners to interactive elements
    const interactiveElements = document.querySelectorAll(
      "a, button, [role='button'], input, textarea, select, [data-cursor-hover]"
    );

    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Outer ring */}
      <div
        ref={outerRef}
        className="pointer-events-none fixed z-[9998] rounded-full border border-white/20 mix-blend-difference"
        style={{
          left: x,
          top: y,
          width: 40,
          height: 40,
          transform: "translate(-50%, -50%)",
          transition: "width 0.3s ease, height 0.3s ease, border-color 0.3s ease, background-color 0.3s ease",
          willChange: "left, top",
        }}
      />
      {/* Inner dot */}
      <div
        ref={innerRef}
        className="pointer-events-none fixed z-[9998] rounded-full bg-white/80 mix-blend-difference"
        style={{
          left: x,
          top: y,
          width: 6,
          height: 6,
          transform: "translate(-50%, -50%)",
          transition: "transform 0.2s ease, background-color 0.3s ease",
          willChange: "left, top",
        }}
      />
    </>
  );
}
