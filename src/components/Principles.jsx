'use client';

import React from 'react';
import { BrainCircuit, Server, Smartphone, Zap } from 'lucide-react';

const principles = [
  {
    title: "AI-Driven Logic",
    description: "Integrating Generative AI to automate workflows, elevate developer tools, and solve complex data problems.",
    icon: BrainCircuit
  },
  {
    title: "Scalable Architecture",
    description: "Building robust, production-ready backends leveraging Node.js, .NET, and serverless databases like Supabase.",
    icon: Server
  },
  {
    title: "Responsiveness",
    description: "Pixel-perfect, fluid layouts that ensure a seamless and intuitive user experience across all devices.",
    icon: Smartphone
  },
  {
    title: "Performance",
    description: "Optimized for speed and efficiency, delivering lightning-fast progressive web apps with zero layout shift.",
    icon: Zap
  }
];

const Principles = () => {
  return (
    <section id="principles" className="w-full max-w-5xl mx-auto py-24 px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white tracking-tight mb-4 transition-colors duration-300">
          Core Principles
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 transition-colors duration-300">
          The foundational philosophies that drive my development process and architectural decisions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {principles.map((item, index) => (
          <div 
            key={index} 
            className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 flex flex-col items-center text-center hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-full bg-zinc-200 dark:bg-black flex items-center justify-center mb-6 border border-zinc-300 dark:border-zinc-800 transition-colors duration-300">
              <item.icon className="text-yellow-500" size={24} />
            </div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-3 transition-colors duration-300">
              {item.title}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed transition-colors duration-300">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Principles;