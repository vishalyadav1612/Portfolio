"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden transition-colors duration-300">
      {/* Decorative Blob */}
      <div className="absolute left-10 top-1/4 w-76 h-76 bg-primary/5 rounded-full blur-3xl opacity-20 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight"
          >
            Work <span className="text-gradient">Experience</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-foreground/10 dark:border-white/10 ml-4 md:ml-6 pl-8 md:pl-10 space-y-12">
          {portfolioData.experience.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: 'spring', stiffness: 85, damping: 15, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Timeline Connector Indicator (Glow Dot) */}
              <div className="absolute -left-[45px] md:-left-[53px] top-1.5 w-8 h-8 rounded-full bg-background border-2 border-accent flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.35)] dark:shadow-[0_0_15px_rgba(168,85,247,0.7)] text-accent">
                <FiBriefcase className="w-3.5 h-3.5" />
              </div>

              {/* Experience Card */}
              <div className="glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden transition-transform duration-300 hover:-translate-y-1">
                {/* Visual top border line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-accent-cyan" />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-accent/10 text-accent border border-accent/15 tracking-wide">
                    {exp.period}
                  </span>
                  <div className="flex items-center text-xs text-foreground/50 space-x-1.5">
                    <FiMapPin className="w-3 h-3 text-accent" />
                    <span>Remote / Hybrid</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight leading-snug">
                  {exp.role}
                </h3>
                
                <h4 className="text-base font-semibold text-primary dark:text-accent-cyan mt-1 mb-4">
                  {exp.company}
                </h4>

                {/* Accomplishments Bullet Points */}
                <ul className="space-y-3.5">
                  {exp.responsibilities.map((resp, respIdx) => (
                    <li key={respIdx} className="flex items-start space-x-3 text-sm text-foreground/75 leading-relaxed">
                      <FiCheckCircle className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
