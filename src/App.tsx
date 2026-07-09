/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Linkedin, Github, ExternalLink, Terminal } from 'lucide-react';
import { WavyBackground } from '@/components/ui/wavy-background';
import { Torus3D } from './components/Torus3D';

const projects = [
  {
    title: 'Namma Socials',
    description: 'A social media agency platform targeting founders to scale their personal brand.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Tailwind'],
    link: 'https://nammasocials.in/',
  },
  {
    title: 'AI Theme Generator',
    description: 'Takes a photo and generates a full website theme with exportable JSON and code.',
    tech: ['Next.js', 'OpenAI API', 'Tailwind', 'Vite'],
    link: 'https://thematicai.netlify.app/',
  },
];

const articles = [
  {
    title: 'Why I build in public',
    description: 'Building in public creates a feedback loop that accelerates growth. It builds an audience, establishes credibility, and turns your journey into a resource for others.',
    link: '#',
  },
  {
    title: 'What shipping fast actually means',
    description: 'Shipping fast isn\'t about rushing; it\'s about ruthless prioritization. It means cutting scope, focusing on the core value proposition, and getting real user feedback immediately.',
    link: '#',
  },
  {
    title: 'The AI stack I use to move faster',
    description: 'Leveraging tools like Cursor, Claude, OpenAI APIs, and Vercel allows me to prototype and deploy complex AI features in days instead of months. The right stack is a force multiplier.',
    link: '#',
  },
];

const skills = {
  'AI and ML': [ 'PyTorch', 'OpenAI', 'LangChain', 'HuggingFace'],
  'Frontend': ['React', 'Next.js', 'Three.js', 'Tailwind CSS', 'Framer Motion'],
  'Backend': ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'Express'],
  'DevOps': ['Docker', 'AWS', 'Vercel', 'CI/CD', 'Linux'],
  'Content': ['Technical Writing', 'SEO', 'Copywriting', ],
};

export default function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["Developer.", "CEO.", "AIML Engineer.", "Content Writer."];

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [roles.length]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-brand-900 text-white min-h-screen font-sans selection:bg-brand-400/30 relative">
      {/* CUSTOM CURSOR */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-400 pointer-events-none z-50 hidden md:block"
        style={{ mixBlendMode: 'difference' }}
        animate={{ x: mousePosition.x - 16, y: mousePosition.y - 16 }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      />
      
      {/* GRID OVERLAY */}
      <div className="fixed inset-0 pointer-events-none z-0" style={{
        backgroundImage: `linear-gradient(to right, rgba(228,214,169,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(228,214,169,0.05) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />

      {/* HERO SECTION */}
      <WavyBackground 
        containerClassName="px-6 overflow-hidden"
        className="text-center max-w-4xl mx-auto"
        colors={["#995f2f", "#978f66", "#e4d6a9", "#995f2f"]}
        backgroundFill="#622b14"
      >
        <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="mb-4 relative inline-block"
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ duration: 2, delay: 1 }}
              className="absolute inset-0 bg-brand-400/30 blur-[50px] rounded-full"
            />
            <h1 
              className="relative text-6xl md:text-8xl font-serif font-bold tracking-tight flex justify-center gap-[0.3em]"
              style={{ perspective: "1000px" }}
            >
              {"Arun Gupta".split(" ").map((word, wordIdx) => (
                <span key={wordIdx} className="flex">
                  {word.split("").map((char, charIdx) => (
                    <motion.span
                      key={charIdx}
                      initial={{ opacity: 0, y: 50, rotateX: -90, filter: "blur(10px)" }}
                      animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.8,
                        ease: [0.2, 0.65, 0.3, 0.9],
                        delay: wordIdx * 0.3 + charIdx * 0.08,
                      }}
                      className="text-transparent bg-clip-text bg-gradient-to-br from-brand-400 via-brand-500 to-brand-800 inline-block pb-2"
                      style={{ transformOrigin: "bottom" }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              ))}
            </h1>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="text-3xl md:text-5xl font-serif font-semibold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400"
          >
            I build AI products, ship fast, and write about it.
          </motion.h2>
          <div className="h-8 flex items-center justify-center mb-10 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={roleIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="text-xl md:text-2xl text-brand-400 font-mono tracking-wide flex items-center gap-2"
              >
                <Terminal size={20} />
                {roles[roleIndex]}
                <motion.span 
                  animate={{ opacity: [1, 0] }} 
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="w-3 h-5 bg-brand-400 inline-block ml-1"
                />
              </motion.p>
            </AnimatePresence>
          </div>
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToProjects}
            className="px-8 py-4 rounded-full bg-brand-400 text-brand-900 font-semibold text-lg hover:bg-brand-500 transition-colors shadow-[0_0_30px_rgba(228,214,169,0.3)]"
          >
            See My Work
          </motion.button>
      </WavyBackground>

      {/* ABOUT SECTION */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10"
        >
          <div className="bg-brand-800/80 p-6 md:p-8 rounded-xl font-mono text-sm border border-white/10 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-400 to-transparent" />
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="space-y-4">
              <p className="text-gray-300"><span className="text-brand-400">const</span> <span className="text-white">developer</span> = {'{'}</p>
              <p className="text-gray-300 ml-4">name: <span className="text-yellow-200">"Arun Gupta"</span>,</p>
              <p className="text-gray-300 ml-4">passion: <span className="text-yellow-200">"Building AI products"</span>,</p>
              <p className="text-gray-300 ml-4">mission: <span className="text-yellow-200">"Ship fast and write about it"</span>,</p>
              <p className="text-gray-300 ml-4">bio: <span className="text-yellow-200">"I am a founder-minded builder who ships products across AI, mobile, and web. Turning complex problems into elegant, scalable solutions is what I do."</span></p>
              <p className="text-gray-300">{'}'};</p>
            </div>
          </div>
          <div className="space-y-8 relative z-10">
            {Object.entries(skills).map(([category, items], idx) => (
              <div key={category}>
                <h3 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-3">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map(skill => (
                    <motion.span 
                      key={skill} 
                      className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 cursor-pointer"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center"
        >
          Featured Projects
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex flex-col h-full group hover:border-brand-400/50 transition-colors"
            >
              <h3 className="text-2xl font-serif font-bold mb-3 group-hover:text-brand-400 transition-colors">{project.title}</h3>
              <p className="text-gray-400 mb-6 flex-grow font-light">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map(t => (
                  <span key={t} className="text-xs font-mono px-2.5 py-1 rounded-md bg-brand-800/50 text-brand-400">
                    {t}
                  </span>
                ))}
              </div>
              <a 
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-brand-400 transition-colors mt-auto"
              >
                View Project <ExternalLink size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECOND 3D MODULE */}
      <section className="py-12 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <Torus3D />
        </motion.div>
      </section>

      {/* WRITING SECTION */}
      <section className="py-24 px-6 max-w-7xl mx-auto overflow-hidden relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-serif font-bold mb-12"
        >
          Writing
        </motion.h2>
        <div className="flex overflow-x-auto pb-8 -mx-6 px-6 gap-6 snap-x scrollbar-hide">
          {articles.map((article, idx) => (
            <motion.div
              key={article.title}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="min-w-[300px] md:min-w-[400px] p-8 rounded-2xl bg-white/5 border border-white/10 snap-start hover:shadow-[0_0_20px_rgba(153,95,47,0.3)] hover:border-brand-400/50 transition-all cursor-pointer group flex flex-col"
            >
              <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-brand-400 transition-colors">{article.title}</h3>
              <p className="text-gray-400 flex-grow font-light">{article.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-24 px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Get in touch.</h2>
          <p className="text-xl text-gray-400 mb-10 font-light">
            Open to collaborations, consulting, and conversations.
          </p>
          <div className="flex justify-center gap-6">
            <a href="mailto:arunofficial2023@gmail.com" className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-brand-400/50 transition-all hover:text-brand-400">
              <Mail size={24} />
            </a>
            <a href="https://www.linkedin.com/in/arun-guptaa/" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-brand-400/50 transition-all hover:text-brand-400">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com/Arunzen" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-brand-400/50 transition-all hover:text-brand-400">
              <Github size={24} />
            </a>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center border-t border-white/10">
        <p className="text-gray-500 text-sm">
          Built by Arun Gupta. Shipped fast.
        </p>
      </footer>
    </div>
  );
}

