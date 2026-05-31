"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiMapPin, FiAward } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden transition-colors duration-300">
      {/* Background Accent */}
      <div className="absolute right-10 bottom-10 w-82 h-82 bg-accent/5 rounded-full blur-3xl opacity-20 pointer-events-none" />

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
            Education <span className="text-gradient">Timeline</span>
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
          {portfolioData.education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: 'spring', stiffness: 85, damping: 15, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Timeline Connector Indicator (Glow Dot) */}
              <div className="absolute -left-[45px] md:-left-[53px] top-1.5 w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.35)] dark:shadow-[0_0_15px_rgba(59,130,246,0.7)] text-primary">
                <FiBookOpen className="w-3.5 h-3.5" />
              </div>

              {/* Course Card */}
              <div className="glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden transition-transform duration-300 hover:-translate-y-1">
                {/* Visual top border line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent-cyan" />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/15 tracking-wide">
                    {edu.period}
                  </span>
                  <div className="flex items-center text-xs text-foreground/50 space-x-1.5">
                    <FiMapPin className="w-3 h-3 text-primary" />
                    <span>Mumbai, India</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight leading-snug">
                  {edu.degree}
                </h3>
                
                <h4 className="text-sm sm:text-base font-semibold text-foreground/80 mt-1 mb-4 flex items-center space-x-1">
                  <span className="text-primary dark:text-accent-cyan">{edu.institution}</span>
                  <span className="text-foreground/40">|</span>
                  <span className="text-foreground/60">{edu.university}</span>
                </h4>

                {edu.details && (
                  <div className="pt-4 border-t border-foreground/5 dark:border-white/5 space-y-3">
                    <p className="text-sm text-foreground/70 leading-relaxed">
                      {edu.details}
                    </p>
                    {/* Bullet Highlights */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-foreground/5 text-xs text-foreground/75 font-mono">
                        <FiAward className="w-3 h-3 text-accent" />
                        <span>AI Specialization</span>
                      </span>
                      <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-foreground/5 text-xs text-foreground/75 font-mono">
                        <FiAward className="w-3 h-3 text-accent" />
                        <span>Data Pipelines</span>
                      </span>
                      <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-foreground/5 text-xs text-foreground/75 font-mono">
                        <FiAward className="w-3 h-3 text-accent" />
                        <span>Machine Intelligence</span>
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
