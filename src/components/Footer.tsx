"use client";

import React, { useEffect, useState } from 'react';
import { FiArrowUp, FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.pageYOffset > 400) {
        setShowScroll(true);
      } else if (showScroll && window.pageYOffset <= 400) {
        setShowScroll(false);
      }
    };

    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showScroll]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-background border-t border-border mt-20 pt-16 pb-8 transition-colors duration-300">
      {/* Decorative top blur */}
      <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Profile Summary */}
        <div className="space-y-4">
          <h4 className="text-xl font-bold tracking-wider">
            <span className="text-gradient">Vishal Yadav</span>
          </h4>
          <p className="text-foreground/70 text-sm leading-relaxed max-w-sm">
            AI Engineer & Data Analyst specializing in building intelligent systems, optimizing neural networks, and developing RAG workflows.
          </p>
          <div className="flex space-x-3 pt-2">
            <a
              href={portfolioData.personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full glassmorphism text-foreground/75 hover:text-primary transition-all hover:scale-105"
              aria-label="GitHub"
            >
              <FiGithub className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full glassmorphism text-foreground/75 hover:text-primary transition-all hover:scale-105"
              aria-label="LinkedIn"
            >
              <FiLinkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${portfolioData.personalInfo.email}`}
              className="p-2 rounded-full glassmorphism text-foreground/75 hover:text-primary transition-all hover:scale-105"
              aria-label="Email"
            >
              <FiMail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-base font-semibold uppercase tracking-wider text-foreground/90">Navigation</h4>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            <li>
              <a href="#home" className="text-foreground/60 hover:text-primary transition-colors">Home</a>
            </li>
            <li>
              <a href="#about" className="text-foreground/60 hover:text-primary transition-colors">About</a>
            </li>
            <li>
              <a href="#skills" className="text-foreground/60 hover:text-primary transition-colors">Skills</a>
            </li>
            <li>
              <a href="#experience" className="text-foreground/60 hover:text-primary transition-colors">Experience</a>
            </li>
            <li>
              <a href="#projects" className="text-foreground/60 hover:text-primary transition-colors">Projects</a>
            </li>
            <li>
              <a href="#certifications" className="text-foreground/60 hover:text-primary transition-colors">Certifications</a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h4 className="text-base font-semibold uppercase tracking-wider text-foreground/90">Contact Info</h4>
          <ul className="space-y-3 text-sm text-foreground/70">
            <li className="flex items-center space-x-3">
              <FiMapPin className="text-primary w-4 h-4 shrink-0" />
              <span>{portfolioData.personalInfo.location}</span>
            </li>
            <li className="flex items-center space-x-3">
              <FiMail className="text-primary w-4 h-4 shrink-0" />
              <a href={`mailto:${portfolioData.personalInfo.email}`} className="hover:text-primary transition-colors">
                {portfolioData.personalInfo.email}
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <FiPhone className="text-primary w-4 h-4 shrink-0" />
              <a href={`tel:${portfolioData.personalInfo.phone.replace(/\s+/g, '')}`} className="hover:text-primary transition-colors">
                {portfolioData.personalInfo.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between text-xs text-foreground/50 space-y-4 sm:space-y-0">
        <p>&copy; {new Date().getFullYear()} Vishal Yadav. All rights reserved.</p>
        <p>Built with Next.js 15 & Framer Motion</p>
      </div>

      {/* Floating Scroll-to-Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-40 p-3 rounded-full bg-gradient-to-r from-primary to-accent text-white shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer ${
          showScroll ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <FiArrowUp className="w-5 h-5 animate-pulse" />
      </button>
    </footer>
  );
}
