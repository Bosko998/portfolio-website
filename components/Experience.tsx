"use client";

import React from "react";
import { motion } from "framer-motion";
import Section from "./ui/Section";
import Card from "./ui/Card";
import { formatDate } from "@/lib/utils";
import portfolioData from "@/data/portfolio.json";

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <Section id="experience">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, scale: [1, 1.02, 1] }}
        transition={{
          duration: 0.5,
          ease: "easeOut",
          scale: { duration: 4, repeat: Infinity, repeatType: "loop" },
        }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
          Experience
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-neon-cyan to-purple mx-auto"></div>
      </motion.div>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-cyan via-electric-blue to-purple hidden md:block"></div>

        <div className="space-y-6">
          {experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0, scale: [1, 1.02, 1] }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
                delay: index * 0.1,
                scale: { duration: 4, repeat: Infinity, repeatType: "loop" },
              }}
              className="relative"
            >
              {/* Timeline Dot */}
              <div className="absolute left-6 w-4 h-4 bg-neon-cyan rounded-full border-4 border-dark-800 hidden md:block z-10"></div>

              <Card className="md:ml-16">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-electric-blue text-sm md:text-base font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <div className="text-gray-400 text-xs md:text-sm mt-2 md:mt-0">
                    {formatDate(exp.startDate)} - {exp.endDate}
                  </div>
                </div>
                <ul className="space-y-1">
                  {exp.description.map((desc, i) => (
                    <li
                      key={i}
                      className="text-gray-300 flex items-start gap-2 text-sm"
                    >
                      <span className="text-neon-cyan mt-1">▹</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
