import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function PrintableResume() {
  return (
    <div id="printable-resume" className="print-only hidden max-w-4xl mx-auto p-8 bg-white text-black font-sans leading-normal">
      {/* Title / Info Header */}
      <div className="text-center border-b border-black pb-4 mb-6">
        <h1 className="text-3xl font-extrabold tracking-wide uppercase">{portfolioData.personalInfo.name}</h1>
        <p className="text-sm font-semibold tracking-wider uppercase mt-1 text-gray-700">
          {portfolioData.personalInfo.title}
        </p>
        <div className="flex justify-center flex-wrap gap-4 mt-2 text-xs text-gray-600">
          <span>{portfolioData.personalInfo.location}</span>
          <span>&bull;</span>
          <span>{portfolioData.personalInfo.email}</span>
          <span>&bull;</span>
          <span>{portfolioData.personalInfo.phone}</span>
        </div>
      </div>

      {/* Profile Section */}
      <div className="mb-5">
        <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
          Professional Profile
        </h2>
        <p className="text-xs text-gray-800 leading-relaxed text-justify">
          {portfolioData.personalInfo.summary}
        </p>
      </div>

      {/* Core Technical Skills */}
      <div className="mb-5">
        <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
          Technical Skills
        </h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-gray-800">
          {portfolioData.skillsData.map((category, idx) => (
            <div key={idx}>
              <span className="font-bold">{category.categoryName}: </span>
              <span>{category.skills.map(s => s.name).join(', ')}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Internships & Work Experience */}
      <div className="mb-5">
        <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
          Internship Experience
        </h2>
        <div className="space-y-4">
          {portfolioData.experience.map((exp, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-sm">{exp.role}</span>
                <span>{exp.period}</span>
              </div>
              <div className="flex justify-between items-center text-xs italic text-gray-700">
                <span>{exp.company}</span>
                <span>Remote / Hybrid</span>
              </div>
              <ul className="list-disc pl-5 text-xs text-gray-800 space-y-1">
                {exp.responsibilities.map((resp, respIdx) => (
                  <li key={respIdx}>{resp}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Projects */}
      <div className="mb-5">
        <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
          Key Projects
        </h2>
        <div className="space-y-3">
          {portfolioData.projects.map((proj, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-sm">{proj.title}</span>
                <span className="font-mono text-xs font-normal">Tech: {proj.techStack.join(', ')}</span>
              </div>
              <p className="text-xs text-gray-850 leading-relaxed italic">{proj.description}</p>
              <ul className="list-disc pl-5 text-xs text-gray-800 space-y-0.5">
                {proj.keyFeatures.map((feat, featIdx) => (
                  <li key={featIdx}>{feat}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mb-5">
        <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
          Education
        </h2>
        {portfolioData.education.map((edu, idx) => (
          <div key={idx} className="space-y-1 text-xs text-gray-800">
            <div className="flex justify-between items-center font-bold">
              <span>{edu.degree}</span>
              <span>{edu.period}</span>
            </div>
            <div className="flex justify-between items-center text-gray-700">
              <span>{edu.institution} ({edu.university})</span>
              <span>Mumbai, India</span>
            </div>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
          Certifications
        </h2>
        <div className="text-xs text-gray-800 leading-relaxed">
          {portfolioData.certifications.map((c, idx) => (
            <span key={idx}>
              {c.name} ({c.issuer}){idx < portfolioData.certifications.length - 1 ? ' | ' : ''}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
