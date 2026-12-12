import React, { useState } from 'react';
import { skillsData } from '../data/skills';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<
    'All' | 'Development' | 'Robotics & AI' | 'Strategy & Mindset'
  >('All');

  const filteredSkills =
    activeCategory === 'All'
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-24 border-t border-slate-900 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Headline-Only Section Header + Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <p className="text-xs uppercase font-mono tracking-widest text-amber-400">03. MY SKILLS</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
              Technical Stack &amp;{' '}
              <span className="font-editorial italic font-semibold text-amber-300 text-[1.08em]">
                Mindset Matrix
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto max-w-full">
            {(['All', 'Development', 'Robotics & AI', 'Strategy & Mindset'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveCategory(tab)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === tab
                    ? 'bg-amber-400 text-slate-950 font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Compact Editorial Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="group p-6 rounded-2xl bg-slate-900/55 border border-slate-800/90 hover:border-amber-400/40 hover:bg-slate-900 transition-all duration-200 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-2.5">
                  <span className="text-amber-400 font-medium">{skill.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{skill.level}</span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                  {skill.name}
                </h3>
              </div>

              <p className="pt-3 border-t border-slate-800/80 text-xs text-slate-400 leading-relaxed">
                {skill.highlights.join(' · ')}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
