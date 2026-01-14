"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Section from "./ui/Section";
import Card from "./ui/Card";
import portfolioData from "@/data/portfolio.json";

interface Skill {
  name: string;
  level: number;
}

export default function Skills() {
  const { skills } = portfolioData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const SkillBar = ({ skill, delay }: { skill: Skill; delay: number }) => {
    return (
      <motion.div
        initial={{ opacity: 0, x: -15 }}
        animate={{ opacity: 1, x: 0, scale: [1, 1.02, 1] }}
        transition={{
          duration: 0.5,
          ease: "easeOut",
          delay,
          scale: { duration: 4, repeat: Infinity, repeatType: "loop" },
        }}
        className="mb-6"
      >
        <div className="flex justify-between items-center mb-2">
          <span className="text-white font-medium">{skill.name}</span>
          <span className="text-neon-cyan font-semibold">{skill.level}%</span>
        </div>
        <div className="h-3 bg-dark-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${skill.level}%` }}
            transition={{
              duration: 0.8,
              delay: delay + 0.15,
              ease: "easeOut",
            }}
            className="h-full bg-gradient-to-r from-neon-cyan to-electric-blue rounded-full"
          />
        </div>
      </motion.div>
    );
  };

  return (
    <Section id="skills">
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
          Skills
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-neon-cyan to-purple mx-auto"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Primary Skills */}
        <Card>
          <h3 className="text-lg md:text-xl font-bold mb-4 gradient-text-purple">
            Primary Skills
          </h3>
          {skills.primary.map((skill, index) => (
            <SkillBar key={skill.name} skill={skill} delay={index * 0.05} />
          ))}
        </Card>

        {/* Secondary Skills */}
        <Card>
          <h3 className="text-lg md:text-xl font-bold mb-4 gradient-text-purple">
            Secondary Skills
          </h3>
          {skills.secondary.map((skill, index) => (
            <SkillBar
              key={skill.name}
              skill={skill}
              delay={index * 0.05 + 0.1}
            />
          ))}
        </Card>
      </div>
    </Section>
  );
}
