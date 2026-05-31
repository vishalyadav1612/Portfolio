"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiPrinter, FiUser } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

export default function ResumeDownload() {
  const triggerPrint = () => {
    window.print();
  };

  return (
    <section id="resume-download" className="py-24 relative overflow-hidden transition-colors duration-300 no-print">
      {/* Decorative Blob */}
      <div className="absolute left-10 top-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl opacity-20 pointer-events-none" />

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
            My <span className="text-gradient">Resume</span>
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
            View and download a print-ready, ATS-friendly summary of my qualifications.
          </motion.p>
        </div>

        {/* Resume Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: 'spring', stiffness: 90, damping: 15 }}
          className="glass-card rounded-3xl overflow-hidden shadow-2xl relative"
        >
          {/* Card header banner */}
          <div className="h-2 bg-gradient-to-r from-primary via-accent-cyan to-accent" />

          {/* Action Toolbar */}
          <div className="p-4 bg-foreground/5 border-b border-border flex justify-between items-center">
            <span className="text-xs font-mono text-foreground/50 font-bold uppercase tracking-wider flex items-center space-x-1.5">
              <FiUser className="w-3.5 h-3.5 text-primary" />
              <span>ATS COMPLIANT PREVIEW</span>
            </span>
            <button
              onClick={triggerPrint}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white text-xs sm:text-sm font-semibold shadow hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <FiPrinter className="w-4 h-4 animate-pulse" />
              <span>Print / Save PDF</span>
            </button>
          </div>

          {/* Resume Body */}
          <div className="p-6 sm:p-10 space-y-8 bg-card text-card-foreground">
            {/* Header info */}
            <div className="text-center space-y-3.5 pb-6 border-b border-foreground/5 dark:border-white/5">
              <h3 className="text-3xl font-extrabold tracking-tight text-foreground">{portfolioData.personalInfo.name}</h3>
              <p className="text-sm sm:text-base font-bold text-primary dark:text-accent-cyan tracking-wider uppercase">
                {portfolioData.personalInfo.title}
              </p>
              <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-foreground/60">
                <span className="flex items-center space-x-1">
                  <FiMapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{portfolioData.personalInfo.location}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <FiMail className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{portfolioData.personalInfo.email}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <FiPhone className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{portfolioData.personalInfo.phone}</span>
                </span>
              </div>
            </div>

            {/* Profile summary */}
            <div className="space-y-2.5">
              <h4 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-1">
                Professional Summary
              </h4>
              <p className="text-sm text-foreground/75 leading-relaxed">
                {portfolioData.personalInfo.summary}
              </p>
            </div>

            {/* Core Skills Summary */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-1">
                Core Tech Stack & Skills
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs leading-relaxed">
                {portfolioData.skillsData.map((category, idx) => (
                  <div key={idx} className="space-y-1">
                    <h5 className="font-bold text-foreground/90">{category.categoryName}:</h5>
                    <p className="text-foreground/70">
                      {category.skills.map(s => s.name).join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Summary */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-1">
                Education
              </h4>
              {portfolioData.education.map((edu, idx) => (
                <div key={idx} className="space-y-1 text-xs sm:text-sm">
                  <div className="flex justify-between font-bold text-foreground">
                    <span>{edu.degree}</span>
                    <span className="font-mono text-xs">{edu.period}</span>
                  </div>
                  <div className="flex justify-between text-foreground/60 text-xs">
                    <span>{edu.institution} ({edu.university})</span>
                    <span>Mumbai, India</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Internships Summary */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-1">
                Internship Experience
              </h4>
              {portfolioData.experience.map((exp, idx) => (
                <div key={idx} className="space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between font-bold text-foreground">
                    <span>{exp.role}</span>
                    <span className="font-mono text-xs">{exp.period}</span>
                  </div>
                  <p className="text-xs text-primary font-semibold">{exp.company}</p>
                  <ul className="list-disc pl-5 text-xs text-foreground/70 space-y-1">
                    {exp.responsibilities.map((resp, respIdx) => (
                      <li key={respIdx}>{resp}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Certifications Summary */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-primary/20 pb-1">
                Certifications
              </h4>
              <p className="text-xs text-foreground/70 leading-relaxed">
                {portfolioData.certifications.map(c => c.name).join(' | ')}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
