'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// --- 1. The Visitor Counter Component ---
const VisitorCounter = () => {
  const [visits, setVisits] = useState(null);

  useEffect(() => {
    fetch('https://api.counterapi.dev/v1/abhishek_portfolio/visits/up')
      .then((res) => res.json())
      .then((data) => setVisits(data.count))
      .catch(() => {
        // The "Silent Fail": If blocked by an ad-blocker or offline, 
        // it gracefully sets an error state instead of a fake number.
        setVisits('error');
      });
  }, []);

  // Hide the counter if it hasn't loaded, if it was blocked, or if visits < 100.
  if (typeof visits !== 'number' || visits < 100) return null; 

  return (
    <div className="flex justify-center mt-8 mb-2">
      <div className="flex items-center space-x-2 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full px-4 py-1.5 transition-colors duration-300 shadow-sm">
        <div className="relative flex h-2.5 w-2.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </div>
        <span className="text-xs font-mono font-medium text-zinc-600 dark:text-zinc-400">
          {visits} <span className="hidden sm:inline">Unique </span>Visits
        </span>
      </div>
    </div>
  );
};

// --- 2. The Main Footer Component ---
const Footer = () => {
  // Arrays to fill the marquee so it stretches across ultrawide monitors
  const row1Items = Array(10).fill("Thanks for visiting my portfolio!");
  const row2Items = Array(10).fill("Code & Crafted with 💛 by Abhishek Khodiyar");

  return (
    <footer className="w-full overflow-hidden bg-zinc-50 dark:bg-[#0a0a0a] border-t border-zinc-200 dark:border-zinc-800 pt-8 pb-4 transition-colors duration-300">
      <div className="flex flex-col space-y-3">
        
        {/* Top Row - Scrolls Left */}
        <div className="flex w-full overflow-hidden">
          <motion.div
            className="flex w-max items-center"
            animate={{ x: ["0%", "-50%"] }} 
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 40,
            }}
          >
            {[...row1Items, ...row1Items].map((text, index) => (
              <div key={`r1-${index}`} className="flex items-center whitespace-nowrap text-zinc-500 dark:text-zinc-400 text-sm md:text-base font-bold tracking-wide transition-colors duration-300">
                <span className="px-4 md:px-6">{text}</span>
                <span className="text-zinc-300 dark:text-zinc-700">|</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Row - Scrolls Right */}
        <div className="flex w-full overflow-hidden">
          <motion.div
            className="flex w-max items-center"
            animate={{ x: ["-50%", "0%"] }} 
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 45, // Slightly slower speed for visual depth
            }}
          >
            {[...row2Items, ...row2Items].map((text, index) => (
              <div key={`r2-${index}`} className="flex items-center whitespace-nowrap text-zinc-500 dark:text-zinc-400 text-sm md:text-base font-bold tracking-wide transition-colors duration-300">
                <span className="px-4 md:px-6">{text}</span>
                <span className="text-zinc-300 dark:text-zinc-700">|</span>
              </div>
            ))}
          </motion.div>
        </div>

      </div>

      {/* Renders the pulsing counter below the marquees */}
      <VisitorCounter />

    </footer>
  );
};

export default Footer;