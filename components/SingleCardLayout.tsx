"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SingleCardLayoutProps {
  sections: {
    id: string;
    component: React.ReactNode;
  }[];
  activeSection: string;
}

export default function SingleCardLayout({
  sections,
  activeSection,
}: SingleCardLayoutProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    setIsVisible(true);
  }, [activeSection]);

  const activeSectionData = sections.find((s) => s.id === activeSection);

  return (
    <div className="min-h-screen flex items-center justify-center py-16 px-4">
      <motion.div
        key={activeSection}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="w-full max-w-3xl glass rounded-2xl border border-white/10 p-8 md:p-12 shadow-2xl"
      >
        <AnimatePresence mode="wait">
          {activeSectionData && (
            <motion.div
              key={activeSection}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeSectionData.component}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
