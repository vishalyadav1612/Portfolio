"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiExternalLink } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 15 } }
  };

  return (
    <section id="certifications" className="py-24 relative overflow-hidden transition-colors duration-300">
      {/* Decorative Blob */}
      <div className="absolute right-0 bottom-1/3 w-80 h-80 bg-accent/5 rounded-full blur-3xl opacity-20 pointer-events-none" />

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
            Certifications & <span className="text-gradient">Credentials</span>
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
            Professional credentials verified by Stanford, DeepLearning.AI, Coursera, HackerRank, and other learning academies.
          </motion.p>
        </div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {portfolioData.certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="glass-card p-6 rounded-3xl flex flex-col justify-between h-48 group relative overflow-hidden transition-all duration-300"
            >
              {/* Highlight background accent on card hover */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-accent/5 rounded-bl-full group-hover:scale-125 transition-transform duration-500" />

              <div className="space-y-4">
                {/* Header Icon */}
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-accent/10 text-accent group-hover:rotate-6 transition-all duration-300">
                    <FiAward className="w-5 h-5 animate-pulse" />
                  </div>
                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full glassmorphism text-foreground/65 hover:text-primary hover:scale-105 transition-all border-opacity-10"
                      title="Verify Credentials"
                    >
                      <FiExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                {/* Body Content */}
                <div className="space-y-1.5">
                  <h3 className="font-bold text-sm sm:text-base text-foreground/90 group-hover:text-primary dark:group-hover:text-accent-cyan transition-colors duration-200 leading-snug line-clamp-2">
                    {cert.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-foreground/60">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex items-center justify-between border-t border-foreground/5 dark:border-white/5 pt-3.5 text-xs text-foreground/50">
                <span className="font-mono">CREDENTIAL ID: VERIFIED</span>
                {cert.date && <span>{cert.date}</span>}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
