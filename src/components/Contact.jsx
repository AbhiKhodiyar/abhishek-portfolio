'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target);
    
    // Web3Forms API endpoint
    formData.append("access_key", "f2789fcc-16cb-43eb-af36-315ae873eb0e");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
        e.target.reset(); 
        setTimeout(() => setIsSubmitted(false), 5000);
      }
    } catch (error) {
      console.error("Error submitting form", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full max-w-3xl mx-auto py-24 px-6">
      <div className="mb-12 flex items-center justify-center space-x-4">
        <MessageSquare className="text-yellow-500" size={28} />
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white tracking-tight transition-colors duration-300">Get In Touch</h2>
        <div className="h-px bg-zinc-200 dark:bg-zinc-800 grow max-w-25 ml-4 hidden md:block transition-colors duration-300"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/50 rounded-2xl p-8 shadow-xl relative overflow-hidden transition-colors duration-300"
      >
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-yellow-500/10 blur-3xl rounded-full pointer-events-none"></div>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-6 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-zinc-700 dark:text-zinc-400 transition-colors duration-300">Name</label>
              <input 
                type="text" 
                name="name" 
                id="name" 
                required
                className="bg-white dark:bg-[#0a0a0a] border border-zinc-300 dark:border-zinc-800 rounded-lg px-4 py-3 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all duration-300"
                placeholder="John Doe"
              />
            </div>
            <div className="flex flex-col space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-zinc-700 dark:text-zinc-400 transition-colors duration-300">Email</label>
              <input 
                type="email" 
                name="email" 
                id="email" 
                required
                className="bg-white dark:bg-[#0a0a0a] border border-zinc-300 dark:border-zinc-800 rounded-lg px-4 py-3 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all duration-300"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="flex flex-col space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-zinc-700 dark:text-zinc-400 transition-colors duration-300">Message</label>
            <textarea 
              name="message" 
              id="message" 
              required
              rows="5"
              className="bg-white dark:bg-[#0a0a0a] border border-zinc-300 dark:border-zinc-800 rounded-lg px-4 py-3 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all duration-300 resize-none"
              placeholder="How can I help you?"
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting || isSubmitted}
            className={`flex items-center justify-center py-4 rounded-lg font-bold transition-all duration-300 ${
              isSubmitted 
                ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/50' 
                : 'bg-yellow-500 text-zinc-950 hover:bg-yellow-400 hover:scale-[1.02]'
            }`}
          >
            {isSubmitting ? (
              <span className="animate-pulse">Sending...</span>
            ) : isSubmitted ? (
              <>
                <CheckCircle className="mr-2" size={20} />
                Message Sent!
              </>
            ) : (
              <>
                <Send className="mr-2" size={20} />
                Send Message
              </>
            )}
          </button>
        </form>
      </motion.div>
    </section>
  );
};

export default Contact;