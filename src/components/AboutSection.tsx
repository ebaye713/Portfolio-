import React from 'react';
import { Compass, Cpu, Target, Sparkles, RotateCw } from 'lucide-react';
import soloOutdoorImg from '../assets/images/ebaye_solo_outdoor_1794352126353.webp';
import { FlipCard } from './FlipCard';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      num: '01',
      title: 'The Builder Mindset',
      icon: Sparkles,
      detail:
        'Combining full-stack web engineering, competitive robotics, and digital entrepreneurship into real-world value.',
    },
    {
      num: '02',
      title: 'Curiosity & Exploration',
      icon: Compass,
      detail:
        'Unfazed by unfamiliar domains—experimenting rapidly, asking deeper questions, and turning ideas into working systems.',
    },
    {
      num: '03',
      title: 'Technical Discipline',
      icon: Cpu,
      detail:
        'Bridging clean frontend architecture with physical robotics, embedded circuitry, and high-precision problem solving.',
    },
    {
      num: '04',
      title: 'Value & Impact',
      icon: Target,
      detail:
        'Focused on practical solutions that win commercial clients, perform under tournament pressure, and endure.',
    },
  ];

  return (
    <section id="about" className="py-24 border-t border-slate-900 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Headline-Only Section Header */}
        <div className="space-y-2 mb-14">
          <p className="text-xs uppercase font-mono tracking-widest text-amber-400">01. WHO I AM</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Curiosity, Discipline, and the{' '}
            <span className="font-editorial italic font-semibold text-amber-300 text-[1.08em]">
              Drive to Build.
            </span>
          </h2>
        </div>

        {/* 2-Column Story & Authentic Campus Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">

          {/* Left Column: Authentic Portrait */}
          <div className="lg:col-span-5 flex">
            <div className="relative group w-full flex flex-col">
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-xl flex-1 flex flex-col">
                <div className="aspect-[3/4] w-full overflow-hidden flex-1">
                  <img
                    src={soloOutdoorImg}
                    alt="Ebaye PraiseGod Ese - Developer, Innovator and Robotics Competitor"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-4 bg-slate-900/95 border-t border-slate-800 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-white">Ebaye PraiseGod Ese</p>
                    <p className="font-editorial italic text-xs text-amber-300">
                      Web Developer · Robotics Competitor · Entrepreneur
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Headline-First Scroll-Flip Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <FlipCard
                    key={pillar.title}
                    flipDelayMs={idx * 120}
                    minHeightClass="min-h-[210px]"
                    ariaLabel={`Flip ${pillar.title} card`}
                    front={
                      <div className="h-full p-6 rounded-2xl bg-slate-900/75 border border-slate-800 hover:border-amber-400/40 transition-colors flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-amber-400 font-semibold">
                            {pillar.num}
                          </span>
                          <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400">
                            <Icon size={18} />
                          </div>
                        </div>

                        <div className="space-y-2 pt-4">
                          <h3 className="text-xl font-bold text-white tracking-tight">
                            {pillar.title}
                          </h3>
                          <p className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                            <RotateCw size={11} className="text-amber-400/80" />
                            <span>Scroll or tap to flip</span>
                          </p>
                        </div>
                      </div>
                    }
                    back={
                      <div className="h-full p-6 rounded-2xl bg-slate-900 border border-amber-400/35 shadow-lg flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-amber-400 font-semibold">
                            {pillar.num} · {pillar.title}
                          </span>
                          <RotateCw size={13} className="text-slate-500" />
                        </div>
                        <p className="text-sm text-slate-200 leading-relaxed pt-3">
                          {pillar.detail}
                        </p>
                      </div>
                    }
                  />
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
