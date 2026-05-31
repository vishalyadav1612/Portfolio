"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiCpu, FiTrendingUp, FiPieChart, FiDatabase, FiGrid } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

// Map categories to modern visual icons
const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Programming Languages": FiCode,
  "AI & Generative AI": FiCpu,
  "Data Analysis": FiTrendingUp,
  "Data Visualization": FiPieChart,
  "Libraries & Databases": FiDatabase,
  "Developer Tools": FiGrid
};

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 100, damping: 15 }
    }
  };

  return (
    <section id="skills" className="py-24 relative transition-colors duration-300">
      {/* Decorative Blob */}
      <div className="absolute left-0 bottom-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-30 pointer-events-none" />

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
            Skills & <span className="text-gradient">Technologies</span>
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
            My specialized stack for artificial intelligence, big data cleaning, machine learning pipelines, and dashboard insights.
          </motion.p>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {portfolioData.skillsData.map((category, catIdx) => {
            const IconComponent = categoryIcons[category.categoryName] || FiCode;
            return (
              <motion.div
                key={catIdx}
                variants={cardVariants}
                className="glass-card p-6 rounded-3xl relative overflow-hidden flex flex-col h-full group"
              >
                {/* Glowing border card element */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full group-hover:scale-110 transition-transform duration-500" />
                
                {/* Category Header */}
                <div className="flex items-center space-x-3.5 mb-6">
                  <div className="p-3 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/10 text-primary dark:text-accent-cyan group-hover:rotate-6 transition-all duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base sm:text-lg text-foreground/95 tracking-wide">
                    {category.categoryName}
                  </h3>
                </div>

                {/* Skills progress list */}
                <div className="space-y-4 flex-grow">
                  {category.skills.map((skill, skillIdx) => (
                    <div
                      key={skillIdx}
                      className="space-y-1.5"
                      onMouseEnter={() => setHoveredSkill(`${catIdx}-${skillIdx}`)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-medium text-foreground/80 group-hover:text-foreground transition-colors duration-200">
                          {skill.name}
                        </span>
                        <motion.span
                          animate={{
                            scale: hoveredSkill === `${catIdx}-${skillIdx}` ? 1.1 : 1,
                            color: hoveredSkill === `${catIdx}-${skillIdx}` ? '#3b82f6' : 'rgba(156,163,175,0.8)'
                          }}
                          className="font-mono text-xs font-semibold"
                        >
                          {skill.level}%
                        </motion.span>
                      </div>

                      {/* Animated Progress Bar */}
                      <div className="h-2 w-full bg-foreground/5 rounded-full overflow-hidden relative">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 * skillIdx }}
                          className="h-full bg-gradient-to-r from-primary to-accent-cyan rounded-full relative"
                        >
                          {/* Inner glowing pulse line */}
                          <div className="absolute inset-0 w-full h-full bg-white/20 animate-pulse" />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
