import React from 'react';
import { Quote, RotateCw } from 'lucide-react';
import { FlipCard } from './FlipCard';

export const PhilosophySection: React.FC = () => {
  return (
    <section id="philosophy" className="py-24 border-t border-slate-900 bg-slate-950 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">

        {/* Headline-Only Section Header */}
        <div className="space-y-2">
          <p className="text-xs uppercase font-mono tracking-widest text-amber-400">06. MY PHILOSOPHY</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            The Mindset Behind the{' '}
            <span className="font-editorial italic font-semibold text-amber-300 text-[1.1em]">
              Code &amp; Robotics
            </span>
          </h2>
        </div>

        {/* Scroll-to-Flip Editorial Quote */}
        <FlipCard
          flipDelayMs={180}
          minHeightClass="min-h-[260px]"
          ariaLabel="Flip philosophy card"
          front={
            <div className="h-full py-10 px-6 sm:px-14 rounded-3xl bg-slate-900/75 border border-slate-800/90 backdrop-blur-md shadow-2xl flex flex-col items-center justify-center space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-amber-400/10 text-amber-400 flex items-center justify-center border border-amber-400/20">
                <Quote size={22} />
              </div>
              <h3 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-snug text-balance">
                &ldquo;Your background is the foundation,{' '}
                <span className="italic text-amber-300">never the ceiling.</span>&rdquo;
              </h3>
              <p className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                <RotateCw size={12} className="text-amber-400" />
                <span>Scroll or tap to read</span>
              </p>
            </div>
          }
          back={
            <div className="h-full py-10 px-6 sm:px-14 rounded-3xl bg-slate-900 border border-amber-400/35 backdrop-blur-md shadow-2xl flex flex-col items-center justify-center space-y-5">
              <p className="font-editorial text-2xl sm:text-3xl md:text-4xl font-semibold text-white leading-snug text-balance">
                &ldquo;When others see constraints, I see raw materials for innovation. Give me an idea, and I will{' '}
                <span className="italic text-amber-300">engineer the reality.</span>&rdquo;
              </p>
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-center gap-3 text-xs text-slate-400">
                <span className="font-semibold text-white tracking-wide">Ebaye PraiseGod Ese</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>Developer &amp; Robotics Innovator</span>
              </div>
            </div>
          }
        />

      </div>
    </section>
  );
};
