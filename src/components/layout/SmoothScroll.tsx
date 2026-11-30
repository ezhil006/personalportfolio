"use client";

import { ReactLenis } from "lenis/react";
import { type ReactNode } from "react";

/**
 * Lenis smooth scroll wrapper.
 * Configuration per the Stitch design spec:
 *   lerp: 0.08 (ultra-smooth inertia)
 *   duration: 1.2
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
