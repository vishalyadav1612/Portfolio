"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';

const titles = ["AI Engineer", "Data Analyst", "Machine Learning Enthusiast", "GenAI Developer"];

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [subText, setSubText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  // Custom typing effect loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentTitle = titles[titleIdx];

    if (isDeleting) {
      // Deleting speed
      setTypingSpeed(50);
      timer = setTimeout(() => {
        setSubText(currentTitle.substring(0, subText.length - 1));
      }, typingSpeed);
    } else {
      // Typing speed
      setTypingSpeed(100);
      timer = setTimeout(() => {
        setSubText(currentTitle.substring(0, subText.length + 1));
      }, typingSpeed);
    }

    // Switch states
    if (!isDeleting && subText === currentTitle) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && subText === '') {
      setIsDeleting(false);
      setTitleIdx((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timer);
  }, [subText, isDeleting, titleIdx, typingSpeed]);

  // Confetti explosion handler
  const handleResumeDownload = () => {
    // Fire confetti from the bottom left and bottom right corners
    const duration = 2 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ['#3b82f6', '#06b6d4', '#a855f7']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ['#3b82f6', '#06b6d4', '#a855f7']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Trigger printing/downloading
    const printElement = document.getElementById('printable-resume');
    if (printElement) {
      window.print();
    }
  };

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden transition-colors duration-300"
    >
      {/* Decorative Radial Lighting Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/20 rounded-full blur-3xl opacity-60 dark:opacity-40 animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-accent/15 rounded-full blur-3xl opacity-50 dark:opacity-30 animate-float" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        {/* Left Side Content */}
        <div className="lg:col-span-7 text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full glassmorphism text-xs font-semibold tracking-wider text-primary border-opacity-15"
          >
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-cyan"></span>
            </span>
            <span>OPEN TO WORK & COLLABORATION</span>
          </motion.div>

          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight"
            >
              Hi, I&apos;m <span className="text-gradient font-extrabold">{portfolioData.personalInfo.name}</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl sm:text-2xl md:text-3xl font-medium text-foreground/80 min-h-[40px] flex items-center"
            >
              <span>I&apos;m a&nbsp;</span>
              <span className="text-gradient-purple font-semibold border-r-2 border-primary animate-pulse pr-1">
                {subText}
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-base sm:text-lg text-foreground/70 max-w-xl leading-relaxed"
          >
            {portfolioData.personalInfo.summary}
          </motion.p>

          {/* Call to actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <button
              onClick={() => handleScrollTo('contact')}
              className="flex items-center space-x-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-medium shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <span>Get In Touch</span>
              <FiArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={handleResumeDownload}
              className="flex items-center space-x-2 px-6 py-3 rounded-full glassmorphism hover:bg-foreground/5 text-foreground/90 hover:text-primary font-medium shadow-md hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <FiDownload className="w-4 h-4" />
              <span>Resume PDF</span>
            </button>
          </motion.div>

          {/* Social connections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center space-x-4 pt-6 text-foreground/50 text-sm"
          >
            <span>CONNECT WITH ME:</span>
            <div className="flex space-x-3">
              <a
                href={portfolioData.personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full glassmorphism text-foreground/70 hover:text-primary hover:scale-110 transition-all"
                aria-label="GitHub"
              >
                <FiGithub className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full glassmorphism text-foreground/70 hover:text-primary hover:scale-110 transition-all"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${portfolioData.personalInfo.email}`}
                className="p-2 rounded-full glassmorphism text-foreground/70 hover:text-primary hover:scale-110 transition-all"
                aria-label="Email"
              >
                <FiMail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Side Visual representation (AI Theme Grid/Avatar) */}
        <div className="lg:col-span-5 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 15, delay: 0.3 }}
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center"
          >
            {/* Outer Orbit 1 */}
            <div className="absolute inset-0 rounded-full border border-dashed border-primary/20 animate-[spin_40s_linear_infinite]" />

            {/* Outer Orbit 2 */}
            <div className="absolute inset-4 rounded-full border border-primary/10 animate-[spin_20s_linear_infinite_reverse]" />

            {/* Outer Orbit 3 with neon dots */}
            <div className="absolute inset-10 rounded-full border border-accent/20 animate-[spin_30s_linear_infinite]">
              <div className="absolute -top-1.5 left-1/2 w-3 h-3 bg-accent-cyan rounded-full shadow-[0_0_10px_#22d3ee] animate-pulse" />
              <div className="absolute -bottom-1.5 left-1/2 w-3 h-3 bg-accent rounded-full shadow-[0_0_10px_#a855f7] animate-pulse" />
            </div>

            {/* Core Glowing Graphic (Abstract Neural Center) */}
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-tr from-primary/10 to-accent/10 border border-primary/20 flex items-center justify-center glassmorphism shadow-2xl backdrop-blur-md overflow-hidden group">
              {/* Spinning background gradients */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse" />

              {/* Neural Net SVG Animation */}
              <svg className="w-28 h-28 sm:w-36 sm:h-36 text-primary dark:text-accent-cyan opacity-80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Node connections */}
                <motion.path
                  d="M50 20 L25 50 M50 20 L75 50 M25 50 L50 80 M75 50 L50 80 M25 50 L75 50 M50 20 L50 80"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  animate={{ strokeDashoffset: [0, -20] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                />
                {/* Central nodes */}
                <circle cx="50" cy="20" r="4" fill="#a855f7" />
                <circle cx="25" cy="50" r="4" fill="#3b82f6" />
                <circle cx="75" cy="50" r="4" fill="#3b82f6" />
                <circle cx="50" cy="80" r="4" fill="#a855f7" />
                <circle cx="50" cy="50" r="6" fill="#22d3ee" className="animate-ping" />
                <circle cx="50" cy="50" r="5" fill="#22d3ee" />
              </svg>

              {/* Tech Label inside core */}
              <div className="absolute bottom-6 text-[10px] sm:text-xs font-mono font-bold tracking-widest text-primary/80">
                &lt; AI_ENGINE /&gt;
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
