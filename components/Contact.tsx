"use client";

import React, { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import Section from "./ui/Section";
import Card from "./ui/Card";
import Button from "./ui/Button";
import { Mail, Phone, MapPin } from "lucide-react";
import portfolioData from "@/data/portfolio.json";

export default function Contact() {
  const { contact } = portfolioData;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("subject", formData.subject);
    formDataToSend.append("message", formData.message);
    formDataToSend.append("_captcha", "false");

    try {
      const response = await fetch(contact.form.endpoint, {
        method: "POST",
        body: formDataToSend,
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: contact.phone,
      href: `tel:${contact.phone}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: contact.address,
    },
  ];

  return (
    <Section id="contact">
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
          Get In Touch
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-neon-cyan to-purple mx-auto"></div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact Info */}
        <div className="lg:col-span-1 space-y-4">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0, scale: [1, 1.02, 1] }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                  delay: index * 0.08,
                  scale: { duration: 4, repeat: Infinity, repeatType: "loop" },
                }}
              >
                <Card>
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-neon-cyan/20 to-electric-blue/20">
                      <Icon className="w-5 h-5 text-neon-cyan" />
                    </div>
                    <div>
                      <h3 className="text-gray-400 text-xs mb-1">
                        {info.label}
                      </h3>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-white hover:text-neon-cyan transition-colors text-sm break-all"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-white text-sm">{info.value}</p>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0, scale: [1, 1.02, 1] }}
          transition={{
            duration: 0.5,
            ease: "easeOut",
            delay: 0.2,
            scale: { duration: 4, repeat: Infinity, repeatType: "loop" },
          }}
          className="lg:col-span-2"
        >
          <Card>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-medium text-gray-300 mb-1"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg focus:outline-none focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 text-white transition-all text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-gray-300 mb-1"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg focus:outline-none focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 text-white transition-all text-sm"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-medium text-gray-300 mb-1"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg focus:outline-none focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 text-white transition-all text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium text-gray-300 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg focus:outline-none focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 text-white transition-all resize-none text-sm"
                />
              </div>
              {submitStatus === "success" && (
                <div className="p-3 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-sm">
                  Message sent successfully!
                </div>
              )}
              {submitStatus === "error" && (
                <div className="p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-sm">
                  Failed to send message. Please try again.
                </div>
              )}
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                className="w-full text-sm"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}
