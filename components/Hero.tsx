"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Button from "./ui/Button";
import { scrollToSection } from "@/lib/utils";
import portfolioData from "@/data/portfolio.json";

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section id="hero" className="w-full">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0, scale: [1, 1.02, 1] }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
            scale: { duration: 4, repeat: Infinity, repeatType: "loop" },
          }}
          className="flex-1 text-center md:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0, scale: [1, 1.02, 1] }}
            transition={{
              delay: 0.1,
              duration: 0.5,
              ease: "easeOut",
              scale: { duration: 4, repeat: Infinity, repeatType: "loop" },
            }}
            className="text-neon-cyan text-lg md:text-xl mb-4 font-medium"
          >
            Hello, I&apos;m
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0, scale: [1, 1.02, 1] }}
            transition={{
              delay: 0.2,
              duration: 0.5,
              ease: "easeOut",
              scale: { duration: 4, repeat: Infinity, repeatType: "loop" },
            }}
            className="text-4xl md:text-6xl font-bold mb-4 gradient-text tracking-wide"
          >
            {personal.name}
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0, scale: [1, 1.02, 1] }}
            transition={{
              delay: 0.3,
              duration: 0.5,
              ease: "easeOut",
              scale: { duration: 4, repeat: Infinity, repeatType: "loop" },
            }}
            className="text-xl md:text-3xl text-gray-300 mb-6"
          >
            {personal.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0, scale: [1, 1.02, 1] }}
            transition={{
              delay: 0.4,
              duration: 0.5,
              ease: "easeOut",
              scale: { duration: 4, repeat: Infinity, repeatType: "loop" },
            }}
            className="text-gray-400 text-base md:text-lg mb-8"
          >
            {personal.about}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0, scale: [1, 1.02, 1] }}
            transition={{
              delay: 0.5,
              duration: 0.5,
              ease: "easeOut",
              scale: { duration: 4, repeat: Infinity, repeatType: "loop" },
            }}
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          >
            <a href={personal.resumeUrl} download>
              <Button variant="primary">Download Resume</Button>
            </a>
            <Button
              variant="outline"
              onClick={() => scrollToSection("contact")}
            >
              Get In Touch
            </Button>
          </motion.div>
        </motion.div>

        {/* Right Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
          transition={{
            delay: 0.3,
            duration: 0.6,
            ease: "easeOut",
            y: { duration: 4, repeat: Infinity, repeatType: "loop" },
          }}
          className="flex-1 flex justify-center"
        >
          <div className="relative w-48 h-48 md:w-64 md:h-64">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-cyan via-electric-blue to-purple blur-2xl opacity-30"
            />
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-neon-cyan/50 shadow-2xl">
              <Image
                src={personal.avatar}
                alt={personal.name}
                width={256}
                height={256}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
