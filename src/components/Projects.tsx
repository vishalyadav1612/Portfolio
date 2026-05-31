"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiFolder, FiCheck } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

type FilterCategory = 'All' | 'GenAI' | 'ML' | 'DataAnalytics';

export default function Projects() {
  const [filter, setFilter] = useState<FilterCategory>('All');

  const filteredProjects = portfolioData.projects.filter(project => {
    if (filter === 'All') return true;
    return project.category === filter;
  });

  const categories: { label: string; value: FilterCategory }[] = [
    { label: 'All Projects', value: 'All' },
    { label: 'Generative AI', value: 'GenAI' },
    { label: 'Machine Learning', value: 'ML' },
    { label: 'Data Analytics', value: 'DataAnalytics' }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden transition-colors duration-300">
      {/* Decorative background light blobs */}
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl opacity-20 pointer-events-none" />
      <div className="absolute left-0 bottom-1/3 w-80 h-80 bg-primary/5 rounded-full blur-3xl opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight"
          >
            Featured <span className="text-gradient">Projects</span>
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
            A compilation of machine intelligence applications, large language models integrations, and data querying tools.
          </motion.p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setFilter(cat.value)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide border transition-all duration-300 cursor-pointer ${
                filter === cat.value
                  ? 'bg-gradient-to-r from-primary to-accent text-white border-transparent shadow-lg scale-105'
                  : 'glassmorphism text-foreground/80 hover:text-primary hover:border-primary/30 border-opacity-10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid Container */}
        <motion.div
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, type: 'spring', stiffness: 90 }}
                key={project.title}
                className="glass-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden h-full group"
              >
                {/* Glowing Background Glow on Card Hover */}
                <div
                  className="absolute -inset-px bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                />

                <div className="space-y-6 relative z-10">
                  {/* Card Header Icons */}
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-foreground/5 text-primary dark:text-accent-cyan">
                      <FiFolder className="w-6 h-6" />
                    </div>
                    <div className="flex items-center space-x-3.5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-full glassmorphism text-foreground/70 hover:text-primary hover:scale-110 transition-all border-opacity-15"
                          title="GitHub Source Code"
                        >
                          <FiGithub className="w-5 h-5" />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-full glassmorphism text-foreground/70 hover:text-primary hover:scale-110 transition-all border-opacity-15"
                          title="Live Demo"
                        >
                          <FiExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-foreground tracking-tight leading-snug group-hover:text-primary dark:group-hover:text-accent-cyan transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2.5 pt-2 border-t border-foreground/5 dark:border-white/5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-foreground/50">Key Achievements</h4>
                    <ul className="space-y-2">
                      {project.keyFeatures.map((feat, featIdx) => (
                        <li key={featIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-foreground/75 leading-relaxed">
                          <FiCheck className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech Badges Footer */}
                <div className="flex flex-wrap gap-2 pt-6 mt-6 border-t border-foreground/5 dark:border-white/5 relative z-10">
                  {project.techStack.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="px-3 py-1 text-xs font-mono font-medium rounded-md bg-foreground/5 text-foreground/75 border border-foreground/5 hover:border-primary/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty fallback state */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-1 lg:col-span-2 text-center py-12 glass-card rounded-3xl border-dashed border-2 border-opacity-20"
            >
              <p className="text-foreground/60 font-medium">No projects in this category yet. Coming soon!</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
