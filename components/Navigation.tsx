"use client";

import React, { useState, useEffect } from "react";
import { scrollToSection } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", id: "hero" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

interface NavigationProps {
  activeSection?: string;
  isInsideCard?: boolean;
}

export default function Navigation({
  activeSection: propActiveSection,
  isInsideCard = false,
}: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Use prop if provided, otherwise use local state
  const currentActive = propActiveSection || activeSection;

  useEffect(() => {
    // Only listen to scroll if not inside card
    if (isInsideCard) return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = navItems.map((item) => item.id);
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isInsideCard]);

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setIsMobileMenuOpen(false);
  };

  if (isInsideCard) {
    return (
      <div className="flex items-center justify-between w-full relative">
        {/* Hamburger menu for mobile */}
        <button
          className="md:hidden text-neon-cyan hover:text-electric-blue transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Desktop navigation */}
        <div className="hidden md:flex flex-wrap items-center justify-end gap-3 sm:gap-4 md:gap-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={cn(
                "px-2 sm:px-3 py-1 text-sm sm:text-base md:text-sm font-medium transition-all duration-300 hover:text-neon-cyan relative whitespace-nowrap",
                currentActive === item.id ? "text-neon-cyan" : "text-gray-300"
              )}
            >
              {item.label}
              {currentActive === item.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-neon-cyan to-electric-blue"></div>
              )}
            </button>
          ))}
        </div>

        {/* Mobile dropdown menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full right-0 mt-2 bg-dark-800/95 backdrop-blur-md rounded-lg border border-white/10 shadow-xl z-[9999]">
            <div className="flex flex-col py-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    "px-4 py-2 text-sm font-medium transition-all duration-300 hover:bg-dark-700 hover:text-neon-cyan text-left",
                    currentActive === item.id
                      ? "text-neon-cyan bg-dark-700"
                      : "text-gray-300"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-dark-800/80 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold gradient-text">BN</div>
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={cn(
                  "px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-neon-cyan",
                  currentActive === item.id
                    ? "text-neon-cyan border-b-2 border-neon-cyan"
                    : "text-gray-300"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
