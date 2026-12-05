"use client";

import { ReactLenis } from "lenis/react";
import { type ReactNode } from "react";

/**
 * Lenis smooth scroll wrapper.
 * Tuned for ultra-smooth inertia on wheel, touch, and anchor navigation.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.065,
        duration: 1.45,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.8,
        anchors: {
          duration: 1.4,
        },
        infinite: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
