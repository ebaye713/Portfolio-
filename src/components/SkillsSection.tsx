import React, { useState } from 'react';
import { skillsData } from '../data/skills';
import { CheckCircle2, RotateCw } from 'lucide-react';
import { FlipCard } from './FlipCard';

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

        {/* Scroll-Flip Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, idx) => (
            <FlipCard
              key={skill.name}
              flipDelayMs={(idx % 3) * 100}
              minHeightClass="min-h-[210px]"
              ariaLabel={`Flip ${skill.name} card`}
              front={
                <div className="h-full p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-amber-400/40 transition-colors flex flex-col justify-between">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="text-amber-400 font-medium">{skill.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{skill.level}</span>
                  </div>

                  <div className="space-y-2 pt-4">
                    <h3 className="text-xl font-bold text-white tracking-tight">{skill.name}</h3>
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                      <RotateCw size={11} className="text-amber-400/80" />
                      <span>Scroll or tap to flip</span>
                    </p>
                  </div>
                </div>
              }
              back={
                <div className="h-full p-6 rounded-2xl bg-slate-900 border border-amber-400/35 shadow-lg flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-amber-300 font-semibold mb-2">
                      <span>{skill.name}</span>
                      <RotateCw size={12} className="text-slate-500" />
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed mb-3">
                      {skill.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 space-y-1.5">
                    {skill.highlights.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-[11px] text-slate-300">
                        <CheckCircle2 size={12} className="text-amber-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              }
            />
          ))}
        </div>

      </div>
    </section>
  );
};
