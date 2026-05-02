'use client';

import React from 'react';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';

const experiences = [
  {
    date: "2024 — Present",
    role: "Full-Stack & Gen AI Developer",
    company: "Independent Projects",
    description: "Architecting intelligent web applications, custom AI workflows, and PWAs focused on automation and developer tooling."
  },
  {
    date: "Jan 2025 — May 2025",
    role: "Full Stack Development Intern",
    company: "Augmetic Infinite LLP",
    description: "Engineered and optimized RESTful APIs and executed seamless CMS integrations for production environments."
  },
  {
    date: "Mid 2024",
    role: "Java Development Intern",
    company: "Codesoft",
    description: "Developed robust backend applications and implemented interactive game logic utilizing Java."
  },
  {
    date: "May 2023 — June 2023",
    role: "Networking, Web Development & PHP Intern",
    company: "GSECL Ukai",
    description: "Learned Networking Fundamentals, PHP Development, Data Analysis, and Web Development. Developed and maintained websites using PHP, MySQL, and WordPress."
  },
  {
    date: "Jan 2022 — Feb 2022",
    role: "PHP Trainee",
    company: "Sankhala Infotech LLP",
    description: "Gained hands-on experience in PHP-based web development and built and maintained dynamic web applications."
  }
];

const education = [
  {
    date: "Aug 2022 — May 2025",
    degree: "B.Tech in Information Technology",
    institution: "CHARUSAT University",
    honors: "First Class",
    location: "Changa, Gujarat"
  },
  {
    date: "Aug 2018 — Feb 2022",
    degree: "Diploma in Information Technology",
    institution: "Government Polytechnic",
    honors: "First Class",
    location: "Ahmedabad, Gujarat"
  }
];

const Experience = () => {
  return (
    <section id="experience" className="w-full max-w-5xl mx-auto py-24 px-6">
      <div className="flex items-center justify-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white transition-colors duration-300">Background</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Experience Column */}
        <div>
          <div className="flex items-center space-x-3 mb-8">
            <Briefcase className="text-yellow-500" size={24} />
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white transition-colors duration-300">Experience</h3>
          </div>
          
          <div className="space-y-6 border-l border-zinc-200 dark:border-zinc-800 ml-3 pl-8 relative">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                <div className="absolute -left-9.75 top-2 w-3 h-3 bg-yellow-500 rounded-full border-4 border-white dark:border-[#0a0a0a] transition-colors duration-300"></div>
                <div className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 p-6 rounded-xl transition-colors duration-300">
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-500 mb-2 block">{exp.date}</span>
                  <h4 className="text-lg font-bold text-zinc-900 dark:text-white transition-colors duration-300">{exp.role}</h4>
                  <p className="text-sm text-yellow-600 dark:text-yellow-500 font-medium mb-3">{exp.company}</p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed transition-colors duration-300">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div>
          <div className="flex items-center space-x-3 mb-8">
            <GraduationCap className="text-yellow-500" size={24} />
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white transition-colors duration-300">Education</h3>
          </div>
          
          <div className="space-y-6 border-l border-zinc-200 dark:border-zinc-800 ml-3 pl-8 relative">
            {education.map((edu, index) => (
              <div key={index} className="relative">
                <div className="absolute -left-9.75 top-2 w-3 h-3 bg-yellow-500 rounded-full border-4 border-white dark:border-[#0a0a0a] transition-colors duration-300"></div>
                <div className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 p-6 rounded-xl transition-colors duration-300">
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-500 mb-2 block">{edu.date}</span>
                  <h4 className="text-lg font-bold text-zinc-900 dark:text-white transition-colors duration-300">{edu.degree}</h4>
                  <p className="text-sm text-yellow-600 dark:text-yellow-500 font-medium mb-4">{edu.institution}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm text-zinc-600 dark:text-zinc-400 transition-colors duration-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></div>
                      <span>{edu.honors}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-zinc-600 dark:text-zinc-400 transition-colors duration-300">
                      <MapPin size={14} className="shrink-0" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;