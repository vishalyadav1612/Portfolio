"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiCpu, FiAward, FiBookOpen } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

const stats = [
  { label: "Internships completed", value: "2", icon: FiCpu, color: "text-blue-500 bg-blue-500/10" },
  { label: "Core Skills & Tools", value: "20+", icon: FiTrendingUp, color: "text-cyan-500 bg-cyan-500/10" },
  { label: "Projects Developed", value: "5+", icon: FiBookOpen, color: "text-indigo-500 bg-indigo-500/10" },
  { label: "Certifications", value: "6", icon: FiAward, color: "text-purple-500 bg-purple-500/10" }
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 15 } }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden transition-colors duration-300">
      {/* Decorative Blur Background Element */}
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-accent-cyan/10 rounded-full blur-3xl opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-foreground/60 text-sm sm:text-base mt-4"
          >
            A dedicated Computer Science honors student specializing in AI, Machine Learning, and Data Science.
          </motion.p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Text Block */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 space-y-6"
          >
            <motion.div variants={itemVariants} className="glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden">
              {/* Card glowing bar */}
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-primary to-accent" />
              <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-foreground/95">My Journey & Philosophy</h3>
              <p className="text-foreground/75 leading-relaxed text-sm sm:text-base mb-4">
                I am currently pursuing a **Bachelor of Computer Science (Honours)** specializing in **Artificial Intelligence and Machine Learning** at Nagindas Khandwala College (Mumbai University).
              </p>
              <p className="text-foreground/75 leading-relaxed text-sm sm:text-base">
                My passion lies in bridging the gap between raw data analytics and machine intelligence. I specialize in building **RAG architectures**, deploying models, and engineering complex prompt setups. I believe in writing readable, performant code that solves tangible problems.
              </p>
            </motion.div>

            {/* Interest Tags */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/80">Areas of Interest</h4>
              <div className="flex flex-wrap gap-2.5">
                {portfolioData.interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 text-xs sm:text-sm font-medium rounded-full glassmorphism text-foreground/80 border-opacity-10 hover:text-primary hover:border-primary/30 transition-all duration-300 hover:scale-105"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Stats Block */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: 'spring', stiffness: 80, damping: 15 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="glass-card p-5 sm:p-6 rounded-2xl flex flex-col justify-between h-40 group relative overflow-hidden"
                >
                  {/* Subtle hover background ring */}
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-primary/5 group-hover:scale-150 transition-transform duration-500" />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
                      {stat.value}
                    </span>
                    <div className={`p-2.5 rounded-xl ${stat.color} transition-transform group-hover:rotate-12`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-foreground/60 leading-snug">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
