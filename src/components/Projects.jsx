'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderGit2, ExternalLink, GitBranch, ChevronDown, Lock } from 'lucide-react';

const projects = [
  {
    title: "Fuelio",
    description: "Engineered an automated mileage tracking solution using camera-based OCR to digitize physical receipts, eliminating manual entry errors. Architected a real-time data layer using Supabase for secure authentication and instant cross-device synchronization.",
    tech: ["TypeScript", "React", "Supabase", "OCR"],
    links: { github: "https://github.com/AbhiKhodiyar/fuelio-dashboard", live: null }
  },
  {
    title: "Student Management System API",
    description: "Architected a secure, high-performance .NET 8 Web API using Layered Architecture principles to ensure scalability and separation of concerns. Integrated JWT-based authentication and SQLite for robust data persistence and secure user management.",
    tech: ["C#", ".NET 8", "EF Core", "JWT"],
    links: { github: "https://github.com/AbhiKhodiyar/StudentManagementSystem", live: null }
  },
  {
    title: "CineScore Chrome Extension",
    description: "Optimized user streaming experiences by developing a browser extension that leverages MutationObservers to dynamically inject real-time IMDb metadata. Engineered high-efficiency DOM manipulation techniques to ensure zero performance lag across major platforms.",
    tech: ["JavaScript", "Chrome API", "OMDb API", "DOM"],
    links: { github: "https://github.com/AbhiKhodiyar/Cinescore", live: null }
  },
  {
    title: "Autonomous Gen AI Agent",
    description: "Designed a multi-agent generative AI framework capable of self-directed task execution and complex multi-step reasoning. Built custom LLM workflows to automate high-level decision-making processes, significantly reducing manual intervention.",
    tech: ["JavaScript", "Node.js", "LLMs", "Gen AI"],
    links: { github: null, live: null, isPrivate: true }
  },
  {
    title: "GitHub README Generator",
    description: "Developed an AI-driven developer productivity tool that automates the generation of professional markdown documentation. Leveraged OpenAI APIs to streamline profile creation, ensuring consistent and high-quality technical branding.",
    tech: ["Next.js", "Tailwind", "OpenAI API"],
    links: { github: "https://github.com/AbhiKhodiyar/readme-generator", live: null }
  },
  {
    title: "Java Interactive Logic Engine",
    description: "Engineered robust backend systems and interactive logic modules during a software engineering internship, prioritizing OOP principles and data structure efficiency. Developed scalable Java-based architectures to solve complex computational challenges.",
    tech: ["Java", "OOP", "Data Structures"],
    links: { github: "https://github.com/AbhiKhodiyar/CODESOFT", live: null }
  }
];

const Projects = () => {
  const [visibleCount, setVisibleCount] = useState(4);

  const handleShowMore = () => {
    setVisibleCount(projects.length);
  };

  return (
    <section id="projects" className="w-full max-w-5xl mx-auto py-24 px-6">
      <div className="mb-12 flex items-center space-x-4">
        <FolderGit2 className="text-yellow-500" size={32} />
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white tracking-tight transition-colors duration-300">Featured Work</h2>
        <div className="h-px bg-zinc-200 dark:bg-zinc-800 grow ml-4 transition-colors duration-300"></div>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence>
          {projects.slice(0, visibleCount).map((project, index) => (
            <motion.div 
              key={project.title}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group relative bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 hover:bg-white dark:hover:bg-zinc-800/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white transition-colors duration-300 pr-4">{project.title}</h3>
                
                {/* Dynamic Links Section */}
                <div className="flex items-center space-x-3 text-zinc-400 dark:text-zinc-500 shrink-0">
                  {project.links.isPrivate ? (
                    <span className="flex items-center space-x-1 px-2 py-1 rounded-md bg-zinc-200 dark:bg-zinc-800 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      <Lock size={12} />
                      <span>Private</span>
                    </span>
                  ) : project.links.github ? (
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors" title="View Source">
                      <GitBranch size={20} />
                    </a>
                  ) : null}

                  {project.links.live && (
                    <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors" title="Live Demo">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
              
              <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6 leading-relaxed min-h-15 transition-colors duration-300">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map(tech => (
                  <span key={tech} className="px-3 py-1 text-xs font-mono font-medium bg-zinc-200 dark:bg-black text-zinc-800 dark:text-zinc-300 rounded-full border border-zinc-300 dark:border-zinc-800 transition-colors duration-300">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Show More Button */}
      {visibleCount < projects.length && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-12 flex justify-center"
        >
          <button 
            onClick={handleShowMore}
            className="group flex items-center space-x-2 px-6 py-3 bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white font-medium rounded-full border border-zinc-200 dark:border-zinc-800 hover:border-yellow-500 dark:hover:border-yellow-500 transition-all duration-300"
          >
            <span>View all {projects.length} projects</span>
            <ChevronDown size={18} className="group-hover:translate-y-1 transition-transform duration-300" />
          </button>
        </motion.div>
      )}
    </section>
  );
};

export default Projects;