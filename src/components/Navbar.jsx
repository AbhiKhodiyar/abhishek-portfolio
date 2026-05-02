'use client';

import React, { useState, useEffect } from 'react';
import { Code2, Sun, Moon } from 'lucide-react';

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

useEffect(() => {
  // Wrapping in a small delay or simply ignoring the rule for 
  // hydration mounting is common.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  setMounted(true);
  
  const isDark = document.documentElement.classList.contains('dark');
  setIsDark(isDark);
}, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.remove('dark');
      setIsDark(false);
    } else {
      html.classList.add('dark');
      setIsDark(true);
    }
  };

  return (
    <nav className="w-full py-6 px-6 flex items-center justify-between max-w-5xl mx-auto transition-colors duration-300">
      
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <Code2 className="text-yellow-500" size={28} />
        <span className="text-xl font-bold text-zinc-900 dark:text-white transition-colors duration-300">
          Abhishek<span className="text-zinc-500 dark:text-zinc-400">.dev</span>
        </span>
      </div>
      
      {/* Desktop Links */}
      <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-zinc-600 dark:text-zinc-400">
        <a href="#projects" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Projects</a>
        <a href="#principles" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Principles</a>
        <a href="#experience" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Experience</a>
        <a href="#certifications" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Certifications</a>
      </div>

      {/* Right Side Controls */}
      <div className="flex items-center space-x-4">
        
        {/* The Theme Toggle Button */}
        <button 
          onClick={toggleTheme}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-all duration-300"
          aria-label="Toggle Theme"
        >
          {/* Only render the icon after mounting to prevent hydration mismatch */}
          {mounted ? (isDark ? <Sun size={18} /> : <Moon size={18} />) : <div className="w-4 h-4" />}
        </button>

        {/* Contact Anchor Link */}
        <a 
          href="#contact" 
          className="px-5 py-2.5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-bold rounded-full hover:scale-105 transition-transform duration-200"
        >
          Let&apos;s Talk
        </a>
      </div>
    </nav>
  );
};

export default Navbar;