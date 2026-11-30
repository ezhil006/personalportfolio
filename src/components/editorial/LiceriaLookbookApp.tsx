"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Search } from 'lucide-react';

// Use appropriate variable fonts if possible, or fallback to standard ones
const fontSerif = "Playfair Display, Times New Roman, serif";
const fontSans = "Plus Jakarta Sans, Inter, system-ui, sans-serif";
const fontDisplay = "Syne, Cabinet Grotesk, system-ui, sans-serif"; // For bold headers

const EditorialPortfolio = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 90, damping: 20 } },
  };

  const textCardVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { delay: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-[#0E0D0C] text-[#D4D0CD]" style={{ fontFamily: fontSans }}>
      
      {/* ── HEADER & NAVBAR ── */}
      <header className="max-w-[1440px] mx-auto flex items-center justify-between py-6 px-6 md:px-12 border-b border-white/5 selection:bg-[#FF2D2D]/20">
        <div className="flex items-center gap-2">
          <span className="font-bold text-lg text-white" style={{ fontFamily: fontDisplay }}>Liceria &amp; Co.</span>
          <span className="text-[#B0ACAA] text-xs mt-0.5">• Digital Editorial System</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-10 text-sm tracking-wide">
          <a href="/" className="text-[#B0ACAA] hover:text-white transition-colors">Home</a>
          <a href="#" className="font-bold text-white relative">
            About
            <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-[#FF2D2D] rounded-full scale-x-75"></span>
          </a>
          <a href="#overview" className="text-[#B0ACAA] hover:text-white transition-colors">Overview</a>
          <a href="#contact" className="text-[#B0ACAA] hover:text-white transition-colors">Contact</a>
        </nav>

        {/* Search Pill Component */}
        <div className="flex items-center gap-3 border border-white/35 rounded-full px-5 py-2.5 text-sm group hover:bg-white/5 transition-colors cursor-pointer">
          <span className="text-white/90 italic tracking-tight" style={{ fontFamily: fontSerif }}>Autumn 2025 Lookbook</span>
          <Search className="w-4 h-4 text-white/70 group-hover:text-white group-hover:scale-110 transition-all" strokeWidth={2.5}/>
        </div>
      </header>

      {/* ── MAIN CONTENT ── */}
      <main className="max-w-[1440px] mx-auto pt-16 pb-24 px-6 md:px-12 selection:bg-[#FF2D2D]/30">
        
        {/* --- SECTION 1: HERO / TARGET AUDIENCE --- */}
        <motion.section 
          className="grid grid-cols-12 gap-8 items-start mb-40 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Left Column: Headline */}
          <motion.div className="col-span-12 lg:col-span-5 relative z-10 pt-10" variants={itemVariants}>
            <div className="relative">
              <h1 className="text-[14vw] lg:text-[140px] font-extrabold tracking-[-0.05em] leading-[0.85] text-white" style={{ fontFamily: fontDisplay }}>
                Target
              </h1>
              {/* Script Overlay with negative margin */}
              <span 
                className="block font-serif italic text-[12vw] lg:text-[120px] text-[#FF2D2D] -mt-6 ml-[10vw] lg:ml-12 leading-none font-normal"
                style={{ fontFamily: fontSerif }}
              >
                Audience
              </span>
            </div>
            
            <p className="mt-12 text-[#D4D0CD] text-sm lg:text-base leading-[1.65] max-w-md antialiased">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis rhoncus eget risus a pulvinar. 
              Praesent venenatis sed tellus a maximus. Nam sem sapien, eleifend nec commodo et, 
              consectetur vel enim.
            </p>
          </motion.div>

          {/* Right Column: Imagery & Overlap Card */}
          <motion.div className="col-span-12 lg:col-span-7 relative group" variants={itemVariants}>
            {/* Aspect ratio container for image to prevent layout shift */}
            <div className="aspect-[4/5] w-full overflow-hidden rounded-sm relative shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop" 
                alt="Editorial Portrait: High-Fashion Yellow Set" 
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>

            {/* Floating Dark Content Card: Asymmetric Overlap */}
            <motion.div 
              className="bg-[#221B1B] p-8 lg:p-12 lg:absolute -bottom-16 -left-20 max-w-lg shadow-2xl z-20 border border-white/5 antialiased"
              variants={textCardVariants}
            >
              <p className="text-[#D4D0CD] text-sm leading-[1.65]">
                Duis rhoncus eget risus a pulvinar. Praesent venenatis sed tellus a maximus. Nam sem sapien, eleifend nec commodo et, consectetur vel enim. Suspendisse potenti. Vivamus pellentesque augue ac massa pretium, ac vehicula leo semper.
              </p>
              <p className="text-[#B0ACAA] text-xs mt-6 tracking-wide uppercase" style={{ fontFamily: fontDisplay }}>EDITORIAL NOTE VOL. IV</p>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* --- SECTION 2: INSPIRATION & CONCEPT --- */}
        <motion.section 
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-40 relative pt-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Left Column: Asymmetric Title & Text Container */}
          <motion.div className="col-span-12 lg:col-span-6 relative z-10 lg:pr-16" variants={itemVariants}>
            <div className="relative">
              <h2 className="text-[10vw] lg:text-[100px] font-extrabold tracking-tighter leading-[0.9] text-white" style={{ fontFamily: fontDisplay }}>
                Inspiration
              </h2>
              {/* Script Overlay */}
              <span 
                className="block font-serif italic text-[8vw] lg:text-[80px] text-[#FF2D2D] -mt-4 ml-6 font-normal"
                style={{ fontFamily: fontSerif }}
              >
                &amp; Concept
              </span>
            </div>
            
            {/* Floating Dark Card: Horizontal Spanning */}
            <motion.div 
              className="bg-[#221B1B] p-10 mt-10 shadow-2xl z-20 border border-white/5 antialiased lg:w-[calc(100%+8rem)] lg:-mr-32 relative"
              variants={textCardVariants}
            >
              <p className="text-[#D4D0CD] text-sm lg:text-base leading-[1.65]">
                Duis rhoncus eget risus a pulvinar. Praesent venenatis sed tellus a maximus. Nam sem sapien, eleifend nec commodo et, consectetur vel enim. Suspendisse potenti. Vivamus pellentesque augue ac massa pretium, ac vehicula leo semper.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Close-up Imagery */}
          <motion.div className="col-span-12 lg:col-span-6 relative group" variants={itemVariants}>
            {/* Wider image for inspiration flow */}
            <div className="aspect-[16/10] w-full overflow-hidden rounded-sm shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1200&auto=format&fit=crop" 
                alt="Editorial Close-up: Textured Satin & Jewelry" 
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
          </motion.div>
        </motion.section>

        {/* --- SECTION 3: THEME & COLOR PALETTE MASONRY --- */}
        <motion.section 
          id="overview"
          className="grid grid-cols-12 gap-8 items-start mb-40 relative pt-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Vertical Title Stack */}
          <motion.div className="col-span-12 lg:col-span-4 self-center lg:pr-8" variants={itemVariants}>
            <h2 className="text-7xl font-extrabold tracking-tighter leading-[0.9] text-white" style={{ fontFamily: fontDisplay }}>Theme &amp;</h2>
            <span 
              className="block font-serif italic text-6xl text-[#FF2D2D] ml-4 font-normal"
              style={{ fontFamily: fontSerif }}
            >Color Palette</span>
          </motion.div>

          {/* Tall Left Portrait */}
          <motion.div className="col-span-12 lg:col-span-3 group relative z-10" variants={itemVariants}>
            <div className="aspect-[3/5] w-full overflow-hidden rounded-sm shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1539109136881-3be0616cbd4b?q=80&w=1200&auto=format&fit=crop" 
                alt="Editorial Portrait: Tall Black Suit" 
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
          </motion.div>
          
          {/* Right Column Stack */}
          <motion.div className="col-span-12 lg:col-span-5 relative" variants={itemVariants}>
            <div className="grid grid-cols-2 gap-8 mb-8">
              {/* Smaller Tiles */}
              <div className="aspect-square overflow-hidden rounded-sm group relative">
                <img 
                  src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=1200&auto=format&fit=crop" 
                  alt="Editorial Detail: Fabric & Color Swatch" 
                  className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="aspect-square overflow-hidden rounded-sm group relative">
                <img 
                  src="https://images.unsplash.com/photo-1549416878-b9ca95e26903?q=80&w=1200&auto=format&fit=crop" 
                  alt="Editorial Detail: Urban Texture" 
                  className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
            </div>

            {/* Overlapping Content Card: Bottom Right */}
            <motion.div 
              className="bg-[#221B1B] p-10 shadow-2xl border border-white/5 antialiased relative z-20"
              variants={textCardVariants}
            >
              <p className="text-[#D4D0CD] text-sm leading-[1.65]">
                Vivamus pellentesque augue ac massa pretium, ac vehicula leo semper. Aliquam nec ex dolor. Aenean vulputate ultrices elementum. Cras interdum risus in nisl scelerisque, nec rhoncus ex molestie.
              </p>
              <div className="flex gap-1.5 mt-8 items-center">
                {[ '#FF2D2D', '#D4D0CD', '#B0ACAA', '#0E0D0C', '#221B1B' ].map(color => (
                  <div key={color} className="w-8 h-8 rounded-full border-2 border-white/10" style={{ backgroundColor: color }} />
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* --- SECTION 4: FULLSCREEN EDITORIAL LOOKBOOK COVER --- */}
        <motion.section 
          className="relative min-h-[90vh] flex flex-col justify-center items-center overflow-hidden rounded-sm group mb-24"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Background Image: Grayscale Gate Portrait */}
          <img 
            src="https://images.unsplash.com/photo-1506161474136-1e0750e7a174?q=80&w=1920&auto=format&fit=crop" 
            alt="Editorial Fullscreen: Grayscale Gate & Portrait" 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out grayscale brightness-75"
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-700"></div>

          {/* Centered Giant Typography Stack */}
          <motion.div className="relative z-10 text-center flex flex-col items-center" variants={itemVariants}>
            <div className="relative">
              <h2 className="text-[12vw] lg:text-[140px] font-extrabold tracking-[-0.04em] leading-[0.85] text-white" style={{ fontFamily: fontDisplay }}>
                fashion
              </h2>
              {/* Giant Script Overlay */}
              <span 
                className="block font-serif italic text-[11vw] lg:text-[120px] text-[#FF2D2D] -mt-4 font-normal relative -left-8"
                style={{ fontFamily: fontSerif }}
              >
                Collection
              </span>
            </div>
          </motion.div>

          {/* Bottom Meta Footer Bar */}
          <motion.footer className="absolute bottom-10 left-12 right-12 flex justify-between items-end text-[#B0ACAA] text-xs lg:text-sm antialiased" variants={itemVariants}>
            <div className="flex flex-col gap-1">
              <p className="uppercase tracking-widest" style={{ fontFamily: fontDisplay }}>Liceria &amp; Co. Digital Lookbook</p>
              <p>Presented by <span className="font-semibold text-white">Marceline Anderson</span></p>
            </div>
            <a href="/" className="hover:text-white transition-colors">Visit our website <span className="font-medium text-white/90">reallygreatsite.com</span></a>
          </motion.footer>
        </motion.section>

        {/* --- SECTION 5: MASONRY GALLERY 'KEY PIECES' --- */}
        <motion.section 
          id="contact"
          className="grid grid-cols-12 gap-8 items-start relative pt-16 mb-24"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Left Column: Title & Overlapping Dark Block */}
          <motion.div className="col-span-12 lg:col-span-5 relative z-10 pt-16 lg:pr-12" variants={itemVariants}>
            <h2 className="text-8xl font-extrabold tracking-tighter leading-[0.9] text-white mb-10" style={{ fontFamily: fontDisplay }}>Key Pieces</h2>
            <motion.div 
              className="bg-[#221B1B] p-10 shadow-2xl border border-white/5 antialiased relative z-20 lg:-mr-16"
              variants={textCardVariants}
            >
              <p className="text-[#D4D0CD] text-sm lg:text-base leading-[1.65]">
                Duis rhoncus eget risus a pulvinar. Praesent venenatis sed tellus a maximus. Nam sem sapien, eleifend nec commodo et, consectetur vel enim. Suspendisse potenti. Vivamus pellentesque augue ac massa pretium, ac vehicula leo semper.
              </p>
              <p className="text-[#B0ACAA] text-xs mt-6 uppercase tracking-wider font-semibold" style={{ fontFamily: fontDisplay }}>Highlights | Fall 2025</p>
            </motion.div>
          </motion.div>

          {/* Right Column Masonry Grid */}
          <motion.div className="col-span-12 lg:col-span-7 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start relative" variants={itemVariants}>
            {/* Masonry Flow */}
            <div className="flex flex-col gap-8">
              <div className="aspect-[3/4] overflow-hidden rounded-sm group relative shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1549416878-b9ca95e26903?q=80&w=1200&auto=format&fit=crop" 
                  alt="Editorial Detail: Key Piece 01" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="aspect-[4/5] overflow-hidden rounded-sm group relative shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1539109136881-3be0616cbd4b?q=80&w=1200&auto=format&fit=crop" 
                  alt="Editorial Detail: Key Piece 03" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
            </div>
            
            <div className="flex flex-col gap-8 lg:mt-16">
              <div className="aspect-[3/4] overflow-hidden rounded-sm group relative shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1200&auto=format&fit=crop" 
                  alt="Editorial Detail: Key Piece 02" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="aspect-[3/4] overflow-hidden rounded-sm group relative shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=1200&auto=format&fit=crop" 
                  alt="Editorial Detail: Key Piece 04" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
            </div>
          </motion.div>
        </motion.section>

      </main>

      {/* ── FOOTER DOCK ── */}
      <footer className="max-w-[1440px] mx-auto py-12 px-6 md:px-12 border-t border-white/5 text-center text-[#B0ACAA] antialiased">
        <p className="text-sm">© 2025 Liceria &amp; Co. | All Rights Reserved.</p>
        <p className="text-xs mt-1.5 uppercase tracking-wider" style={{ fontFamily: fontDisplay }}>Curated by Digital Lookbook System</p>
      </footer>
    </div>
  );
};

export default EditorialPortfolio;
