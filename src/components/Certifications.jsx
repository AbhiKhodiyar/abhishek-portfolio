'use client';

import React from 'react';
import { Award, CheckCircle, ExternalLink } from 'lucide-react';

const certifications = [
  {
    title: "Claude Code in Action",
    issuer: "Anthropic",
    date: "2026",
    link: "https://drive.google.com/file/d/1hpcImpT-aqDP0G5eK-y9O6bwP9Umz1f4/view?usp=drive_link", 
  },
  {
    title: "Prompt Engineering",
    issuer: "IIT Bombay",
    date: "December 2025",
    link: "PASTE_IIT_BOMBAY_LINK_HERE", // Just drop your final link here when ready!
  },
  {
    title: "Generative AI Fundamentals",
    issuer: "Databricks Academy",
    date: "November 2025",
    link: "https://drive.google.com/file/d/10bwxgWGsycbmYuqhU3EzuWJ3Z15IQmM5/view?usp=drive_link", 
  },
  {
    title: "Get Started with Databricks for Data Engineering",
    issuer: "Databricks Academy",
    date: "November 2025",
    link: "https://drive.google.com/file/d/13Z7wq4SS-rynL0XSCjEHaILB8zDr0t5B/view?usp=drive_link", 
  },
  {
    title: "Introduction to Data Analytics",
    issuer: "SimpliLearn",
    date: "November 2025",
    link: "https://drive.google.com/file/d/1QR-rk_bgRDWmgSjzuvp55Ey1j974HVPd/view?usp=drive_link", 
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="w-full max-w-5xl mx-auto py-24 px-6">
      <div className="flex items-center space-x-3 mb-12">
        <Award className="text-yellow-500" size={32} />
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white tracking-tight transition-colors duration-300">
          Certifications
        </h2>
        <div className="h-px bg-zinc-200 dark:bg-zinc-800 grow ml-4 transition-colors duration-300"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, index) => (
          <a 
            key={index} 
            href={cert.link}
            target="_blank" 
            rel="noopener noreferrer"
            className="group bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col h-full relative overflow-hidden"
          >
            {/* Hover Icon */}
            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <ExternalLink className="text-zinc-400 dark:text-zinc-500" size={18} />
            </div>

            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-black flex items-center justify-center border border-zinc-300 dark:border-zinc-800 transition-colors duration-300">
                <CheckCircle className="text-emerald-500" size={20} />
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-200 dark:bg-zinc-800 px-3 py-1 rounded-full transition-colors duration-300">
                {cert.date}
              </span>
            </div>
            
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2 pr-6 transition-colors duration-300 leading-snug">
              {cert.title}
            </h3>
            
            <p className="text-sm text-yellow-600 dark:text-yellow-500 font-medium mt-auto transition-colors duration-300">
              {cert.issuer}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Certifications;