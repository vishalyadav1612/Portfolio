import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Education from '../components/Education';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Certifications from '../components/Certifications';
import ResumeDownload from '../components/ResumeDownload';
import Contact from '../components/Contact';
import PrintableResume from '../components/PrintableResume';

export default function Home() {
  return (
    <main className="relative z-10 w-full">
      {/* Sections Container */}
      <div className="space-y-4 md:space-y-8 no-print">
        <Hero />
        
        {/* Visual spacer grid lines */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
        </div>
        
        <About />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
        </div>
        
        <Skills />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 max-w-7xl mx-auto items-start">
          <Education />
          <Experience />
        </div>
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
        </div>
        
        <Projects />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
        </div>
        
        <Certifications />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
        </div>
        
        <ResumeDownload />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
        </div>
        
        <Contact />
      </div>

      {/* Hidden Print-Only Resume for PDF Export */}
      <PrintableResume />
    </main>
  );
}
