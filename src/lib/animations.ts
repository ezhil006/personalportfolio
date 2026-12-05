/**
 * Shared Framer Motion animation variants.
 * Aligned with the Stitch "Obsidian & Electric" design spec.
 */

import type { Variants, Transition } from "framer-motion";

/* ─── Transitions ─────────────────────────────────────────── */

/** Spring physics: stiffness 100, damping 20 (Hero entrance spec) */
export const springTransition: Transition = {
  type: "spring",
  stiffness: 100,
  damping: 20,
};

/** Snappy spring for cards and buttons */
export const snapSpring: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
};

/** Smooth ease-out for section reveals */
export const smoothReveal: Transition = {
  duration: 1.05,
  ease: [0.16, 1, 0.3, 1],
};

/** Slow pop-up ease for typography & editorial headings */
export const slowTextReveal: Transition = {
  duration: 1.15,
  ease: [0.16, 1, 0.3, 1],
};

/* ─── Fade + Slide Variants ───────────────────────────────── */

/** Fade in from below with subtle scale — standard section reveal */
export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: smoothReveal,
  },
};

/** Slow pop-up reveal for headings, labels, and body copy */
export const textPopUpVariant: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: slowTextReveal,
  },
};

/** Fade in from left */
export const fadeLeftVariant: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: smoothReveal,
  },
};

/** Fade in from right */
export const fadeRightVariant: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: smoothReveal,
  },
};

/** Scale fade in (for cards/modals) */
export const scaleFadeVariant: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: snapSpring,
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    transition: { duration: 0.2 },
  },
};

/* ─── Stagger Container Variants ─────────────────────────── */

/** Wrap children to stagger their animations */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.12,
    },
  },
};

/** Hero stagger — slightly wider gaps */
export const heroStaggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.15,
    },
  },
};

/** Fast stagger for grids */
export const fastStaggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

/* ─── Hero Text Reveal ────────────────────────────────────── */

/** Mask reveal from bottom — text lines */
export const textRevealVariant: Variants = {
  hidden: { y: 32, opacity: 0, scale: 0.94 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: slowTextReveal,
  },
};

/* ─── Card Hover Variants ─────────────────────────────────── */

/** 3D tilt hover — apply perspective on parent */
export const cardHoverVariant: Variants = {
  rest: { scale: 1, boxShadow: "0 0 0 1px rgba(255,255,255,0.06)" },
  hover: {
    scale: 1.01,
    boxShadow:
      "0 0 0 1px rgba(99, 102, 241, 0.3), 0 20px 60px rgba(0,0,0,0.4)",
    transition: snapSpring,
  },
};

/* ─── Viewport Defaults ───────────────────────────────────── */

/** Consistent whileInView viewport settings */
export const scrollViewport = {
  once: true,
  amount: 0.15,
} as const;

/* ─── Modal Variants ──────────────────────────────────────── */

export const backdropVariant: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export const modalVariant: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: snapSpring,
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 20,
    transition: { duration: 0.2 },
  },
};

/* ─── Timeline ────────────────────────────────────────────── */

export const timelineNodeVariant: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: smoothReveal,
  },
};

export const timelineLineVariant: Variants = {
  hidden: { scaleY: 0, originY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
  },
};
