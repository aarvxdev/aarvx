
import React from 'react';
import { SKILL_CATEGORIES } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Proficiency</h2>
          <p className="text-gray-400">Mastering the stack from backend logic to frontend aesthetics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div key={idx} className="p-8 bg-zinc-900/50 border border-white/5 rounded-3xl backdrop-blur-sm">
              <h3 className="text-lg font-bold mb-6 text-indigo-400 flex items-center">
                <span className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-xs font-medium transition-colors text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-zinc-900 border border-white/5 rounded-3xl text-left hover:border-indigo-500/30 transition-colors">
            <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center mb-6 text-indigo-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Architecture</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Designing scalable database schemas and system architectures for modern businesses.
            </p>
          </div>
          
          <div className="p-8 bg-zinc-900 border border-white/5 rounded-3xl text-left hover:border-purple-500/30 transition-colors">
            <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 text-purple-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Automation</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Automating workflows in Odoo to save hours of manual entry and operational friction.
            </p>
          </div>

          <div className="p-8 bg-zinc-900 border border-white/5 rounded-3xl text-left hover:border-emerald-500/30 transition-colors">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-6 text-emerald-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Optimization</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Enhancing performance and SEO for lightning-fast web experiences on GoDaddy and beyond.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
