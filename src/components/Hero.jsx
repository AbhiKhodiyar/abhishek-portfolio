'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Download } from 'lucide-react';

// Custom lightweight SVG for GitHub
const GithubIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

// Custom lightweight SVG for LinkedIn
const LinkedinIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect width="4" height="12" x="2" y="9"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Hero = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' ' + now.toLocaleDateString([], { month: 'short', day: 'numeric' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full max-w-5xl mx-auto py-20 px-6 min-h-[85vh] flex flex-col justify-center">
      
      {/* Greeting */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center space-x-2 text-sm font-mono text-zinc-500 dark:text-zinc-400 mb-8 transition-colors duration-300"
      >
        <span>👋</span>
        <span>Hello visitor ! {time}</span>
      </motion.div>

      {/* Main Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight mb-4 transition-colors duration-300">
          Hey,I&apos;m Abhishek Khodiyar,<br />
          coding and crafting<br />
          products and I&apos;m a...
        </h1>
        <h2 className="text-4xl md:text-6xl font-extrabold text-yellow-500 mb-6">
          Full-Stack Developer & Data Enthusiast,
        </h2>
      </motion.div>

      {/* Subheadline */}
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mb-10 transition-colors duration-300"
      >
        specialized in building scalable, intelligent web apps that prioritize <strong className="text-zinc-900 dark:text-white font-semibold">AI-driven automation</strong> · <strong className="text-zinc-900 dark:text-white font-semibold">performance</strong> · <strong className="text-zinc-900 dark:text-white font-semibold">developer productivity</strong>.
      </motion.p>

      {/* Action Row: Resume Button + Social Links */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-wrap items-center gap-6 mb-12"
      >
        {/* Primary CTA linked to your Google Drive */}
        <a 
          href="https://drive.google.com/file/d/1qwyghz0tRg_wQorv_aaiTcUbBPX0xjr5/view?usp=drive_link" 
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-2 bg-yellow-500 hover:bg-yellow-400 text-zinc-900 font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-yellow-500/20"
        >
          <Download size={20} />
          <span>View Resume</span>
        </a>

        {/* Social Links */}
        <div className="flex items-center space-x-6 pl-2">
          <a href="https://github.com/AbhiKhodiyar" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:-translate-y-1 transition-all duration-300">
            <GithubIcon size={28} />
          </a>
          <a href="https://www.linkedin.com/in/khodiyar1" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-[#0077B5] dark:text-zinc-400 dark:hover:text-[#0a66c2] hover:-translate-y-1 transition-all duration-300">
            <LinkedinIcon size={28} />
          </a>
          <a href="mailto:abhikhodiyar1@gmail.com" className="text-zinc-500 hover:text-yellow-500 dark:text-zinc-400 dark:hover:text-yellow-500 hover:-translate-y-1 transition-all duration-300">
            <Mail size={28} />
          </a>
        </div>
      </motion.div>

      {/* The Terminal */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="w-full max-w-lg bg-zinc-50 dark:bg-[#0d0d0d] border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-lg transition-colors duration-300"
      >
        <div className="bg-zinc-100 dark:bg-zinc-900 px-4 py-3 flex items-center space-x-2 border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
          <span className="ml-4 text-xs font-mono text-zinc-500 flex-1 text-center pr-8">&gt;_ Terminal</span>
        </div>
        
        <div className="p-6 font-mono text-xs md:text-sm space-y-4">
          <p className="text-zinc-600 dark:text-zinc-400 transition-colors duration-300">Last login: Sun May 3 12:58 AM on console</p>
          <p className="text-yellow-500 font-bold">
            abhishek@loq-and-load <span className="text-zinc-500 font-normal">~ % _</span>
          </p>
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;