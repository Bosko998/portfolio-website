"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "./Navigation";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Experience from "./Experience";
import Education from "./Education";
import Contact from "./Contact";

interface Section {
  id: string;
  label: string;
  component: React.ReactNode;
}

export default function PageContainer() {
  const [activeSection, setActiveSection] = useState("hero");

  const sections: Section[] = [
    {
      id: "hero",
      label: "Home",
      component: <Hero />,
    },
    {
      id: "about",
      label: "About",
      component: <About />,
    },
    {
      id: "skills",
      label: "Skills",
      component: <Skills />,
    },
    {
      id: "experience",
      label: "Experience",
      component: <Experience />,
    },
    {
      id: "education",
      label: "Education",
      component: <Education />,
    },
    {
      id: "contact",
      label: "Contact",
      component: <Contact />,
    },
  ];

  // Listen for hash changes and navigation events
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash === "" || hash === "hero") {
        setActiveSection("hero");
      } else if (sections.some((s) => s.id === hash)) {
        setActiveSection(hash);
      }
    };

    // Custom event for scroll-to-section navigation
    const handleNavigation = (e: Event) => {
      const customEvent = e as CustomEvent<{ sectionId: string }>;
      if (customEvent.detail && customEvent.detail.sectionId) {
        const sectionId = customEvent.detail.sectionId;
        setActiveSection(sectionId);
        // Use clean URL for hero/home, otherwise use section id hash
        if (sectionId === "hero") {
          window.history.pushState(null, "", "/");
        } else {
          window.location.hash = sectionId;
        }
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("navigate-section", handleNavigation);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("navigate-section", handleNavigation);
    };
  }, [sections]);

  const activeSectionData = sections.find((s) => s.id === activeSection);

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4 bg-gradient-to-br from-dark-950 via-purple/5 to-dark-900 relative overflow-hidden">
      {/* Animated background decorative elements */}

      {/* Top left gradient orb */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-electric-blue/20 to-purple/20 rounded-full blur-3xl pointer-events-none"
      />

      {/* Bottom right gradient orb */}
      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-tl from-neon-cyan/15 to-electric-blue/15 rounded-full blur-3xl pointer-events-none"
      />

      {/* Animated diagonal lines - Top right */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-20 right-40 w-96 h-96 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(45deg, transparent 48%, rgba(0, 255, 255, 0.1) 49%, rgba(0, 255, 255, 0.1) 51%, transparent 52%)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Animated diagonal lines - Bottom left */}
      <motion.div
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="absolute -bottom-20 -left-20 w-96 h-96 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(-45deg, transparent 48%, rgba(138, 43, 226, 0.1) 49%, rgba(138, 43, 226, 0.1) 51%, transparent 52%)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Center subtle grid */}
      <motion.div
        animate={{ opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 255, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "100px 100px",
        }}
      />

      {/* Animated top accent line */}
      <motion.div
        animate={{ scaleX: [0, 1, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-32 left-1/4 h-1 bg-gradient-to-r from-transparent via-electric-blue to-transparent pointer-events-none"
        style={{ width: "200px" }}
      />

      {/* Animated bottom accent line */}
      <motion.div
        animate={{ scaleX: [0, 1, 0] }}
        transition={{ duration: 7, repeat: Infinity, delay: 1 }}
        className="absolute bottom-32 right-1/4 h-1 bg-gradient-to-r from-transparent via-neon-cyan to-transparent pointer-events-none"
        style={{ width: "250px" }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className={`w-full max-w-5xl glass rounded-2xl border border-white/10 p-8 md:p-12 shadow-2xl h-[64vh] relative ${
            activeSection === "contact" ? "overflow-hidden" : "overflow-y-auto"
          }`}
        >
          {/* Navigation inside card - top right */}
          <div className="absolute top-0 right-0 pt-2 sm:pt-4 xl:pr-6">
            <Navigation activeSection={activeSection} isInsideCard={true} />
          </div>

          {/* Content with adequate top padding for navigation */}
          <div className="pt-24 md:pt-8">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {activeSectionData && activeSectionData.component}
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
