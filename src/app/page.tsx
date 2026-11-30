/**
 * page.tsx — Root page orchestrator.
 *
 * Design: "Obsidian & Electric" — extracted from Stitch MCP project 7861620439971031596
 * See DESIGN.md for complete design system documentation.
 *
 * Sections:
 *   Hero → About → Skills → Projects → Timeline → Contact → Footer
 *
 * Animation engine: Framer Motion (spring physics, scroll triggers)
 * Smooth scroll: Lenis (lerp: 0.08, duration: 1.2)
 */

"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import ProjectsGallery from "@/components/sections/ProjectsGallery";
import Timeline from "@/components/sections/Timeline";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import LoadingScreen from "@/components/sections/LoadingScreen";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <AnimatePresence mode="wait">
        {!loaded && <LoadingScreen key="loading" onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <ProjectsGallery />
        <Timeline />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
