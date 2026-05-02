'use client';

import React from 'react';
import { motion } from 'framer-motion';

// Your fully updated skills array
const skills = [
  "PROMPT ENGINEERING", "DATABRICKS", "SQL", "ETL", "PYTHON", 
  "C#", ".NET", "SQL SERVER", "SUPABASE", "JAVASCRIPT", 
  "TYPESCRIPT", "TAILWIND CSS", "GIT", "DOCKER", "AWS", 
  "AZURE", "JAVA", "PHP", "REACT", "NODE.JS", "MONGODB"
];

const Marquee = () => {
  return (
    <div className="w-full py-4 bg-zinc-100 dark:bg-zinc-900/50 border-y border-zinc-300 dark:border-zinc-800 overflow-hidden flex items-center transition-colors duration-300">
      <motion.div
        className="flex whitespace-nowrap items-center space-x-8"
        // Increased the travel distance slightly to accommodate the longer list
        animate={{ x: [0, -2000] }} 
        transition={{
          repeat: Infinity,
          ease: "linear",
          // Slowed down the duration slightly so the longer list is still readable
          duration: 35 
        }}
      >
        {/* We map the array twice to create a seamless infinite scrolling loop */}
        {[...skills, ...skills, ...skills].map((skill, index) => (
          <div key={index} className="flex items-center space-x-8">
            <span className="text-sm md:text-base font-mono font-bold tracking-widest text-zinc-900 dark:text-zinc-400 transition-colors duration-300">
              {skill}
            </span>
            {/* The professional geometric dot separator */}
            <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0"></div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;