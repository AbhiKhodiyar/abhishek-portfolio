'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';

const PromptsWidget = () => {
  return (
    <section className="w-full max-w-5xl mx-auto py-16 px-6">
      <div className="bg-zinc-50 dark:bg-[#0a0a0a] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-12 shadow-xl transition-colors duration-300">

        {/* Left Side: Hardcore Metrics */}
        <div className="flex-1 space-y-6">
          <div className="flex items-center space-x-2 text-yellow-500 font-bold tracking-wider text-sm">
            <Sparkles size={18} />
            <span>GEN AI FOCUS</span>
          </div>

          <div>
            {/* Upgraded Metric */}
            <h3 className="text-5xl md:text-7xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-3 transition-colors duration-300">
              1.5M<span className="text-yellow-500">+</span>
            </h3>
            <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 font-medium transition-colors duration-300">
              Tokens Processed via Custom RAG & Agent Workflows
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-4">
            <span className="px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full text-sm text-zinc-700 dark:text-zinc-300 font-mono transition-colors duration-300">LLM Integration</span>
            <span className="px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full text-sm text-zinc-700 dark:text-zinc-300 font-mono transition-colors duration-300">Autonomous Agents</span>
            <span className="px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full text-sm text-zinc-700 dark:text-zinc-300 font-mono transition-colors duration-300">RAG Pipelines</span>
          </div>
        </div>

        {/* Right Side: Realistic Terminal Execution */}
        <div className="flex-1 w-full max-w-lg bg-white dark:bg-[#0d0d0d] border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-lg transition-colors duration-300">
          
          {/* Terminal Header */}
          <div className="bg-zinc-100 dark:bg-zinc-900 px-4 py-3 flex items-center space-x-2 border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="ml-4 text-xs font-mono text-zinc-500 flex-1 text-center pr-8">&gt;_ agent-init.sh</span>
          </div>
          
          {/* Terminal Body */}
          <div className="p-6 font-mono text-xs md:text-sm space-y-4">
            
            {/* The loq-and-load command */}
            <p className="text-emerald-600 dark:text-emerald-400 transition-colors duration-300">
              <span className="text-zinc-400 dark:text-zinc-500">$</span> abhishek@loq-and-load ~/ai-core % node init-agent.js --engine=gemini-1.5-pro
            </p>
            
            {/* The realistic execution logs */}
            <div className="text-zinc-700 dark:text-zinc-300 space-y-2 transition-colors duration-300">
              <p>&gt; Initializing vector database connection... <span className="text-emerald-600 dark:text-emerald-400">[OK]</span></p>
              <p>&gt; Loading RAG knowledge base (4,028 embeddings)... <span className="text-emerald-600 dark:text-emerald-400">[OK]</span></p>
              <p>&gt; Booting autonomous reasoning loop...</p>
            </div>
            
            {/* The active status */}
            <p className="text-blue-600 dark:text-blue-400 font-bold mt-4 pt-2 transition-colors duration-300">
              [Status]: Agent active. Awaiting parameters.<span className="animate-pulse text-zinc-900 dark:text-zinc-100">_</span>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default PromptsWidget;