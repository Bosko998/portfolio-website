"use client";

import React from "react";
import { motion } from "framer-motion";
import Section from "./ui/Section";
import Card from "./ui/Card";
import { Mail, Phone, MapPin, Calendar } from "lucide-react";
import portfolioData from "@/data/portfolio.json";

export default function About() {
  const { personal } = portfolioData;
  const details = personal.details;

  const contactDetails = [
    {
      icon: Mail,
      label: "Email",
      value: details.email,
      href: `mailto:${details.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: details.phone,
      href: `tel:${details.phone}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: details.address,
    },
    {
      icon: Calendar,
      label: "Age",
      value: `${details.age} years`,
    },
  ];

  return (
    <Section id="about">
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
          About Me
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-neon-cyan to-purple mx-auto"></div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, scale: [1, 1.02, 1] }}
        transition={{
          duration: 0.5,
          ease: "easeOut",
          delay: 0.1,
          scale: { duration: 4, repeat: Infinity, repeatType: "loop" },
        }}
        className="mb-8"
      >
        <Card>
          <p className="text-base md:text-lg text-gray-300 leading-relaxed">
            {personal.about}
          </p>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {contactDetails.map((detail, index) => {
          const Icon = detail.icon;
          return (
            <motion.div
              key={detail.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, scale: [1, 1.02, 1] }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
                delay: 0.15 + index * 0.08,
                scale: { duration: 4, repeat: Infinity, repeatType: "loop" },
              }}
            >
              <Card>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-neon-cyan/20 to-electric-blue/20">
                    <Icon className="w-6 h-6 text-neon-cyan" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-400 text-sm mb-1">
                      {detail.label}
                    </h3>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="text-white hover:text-neon-cyan transition-colors text-sm"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-white text-sm">{detail.value}</p>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
