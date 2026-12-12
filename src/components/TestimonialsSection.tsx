import React, { useState, useEffect } from 'react';
import { testimonialsData } from '../data/testimonials';
import { Quote, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = testimonialsData.length;

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const current = testimonialsData[activeIndex];

  return (
    <section id="testimonials" className="py-24 border-t border-slate-900 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Headline-Only Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <p className="text-xs uppercase font-mono tracking-widest text-amber-400">ENDORSEMENTS</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
              Trusted by Businesses,{' '}
              <span className="font-editorial italic font-semibold text-amber-300 text-[1.08em]">
                Mentors &amp; Teams
              </span>
            </h2>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused(!isPaused)}
              aria-label={isPaused ? 'Play auto-slide' : 'Pause auto-slide'}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title={isPaused ? 'Resume auto-slide' : 'Pause auto-slide'}
            >
              {isPaused ? <Play size={16} /> : <Pause size={16} />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-amber-400 transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-amber-400 transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Single Featured Testimonial Card (Zero Repeated Marquee Below) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative max-w-4xl mx-auto rounded-3xl bg-slate-900/80 border border-slate-800 p-8 sm:p-12 shadow-2xl backdrop-blur-md overflow-hidden"
        >
          <div className="relative z-10 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div className="p-3 rounded-2xl bg-amber-400/10 text-amber-400 border border-amber-400/20">
                <Quote size={22} />
              </div>
              <span className="text-xs font-mono text-amber-400 font-semibold">
                {current.projectRelation}
              </span>
            </div>

            <div className="min-h-[110px] flex items-center">
              <p className="font-editorial text-xl sm:text-3xl text-slate-100 font-medium leading-relaxed italic">
                &ldquo;{current.quote}&rdquo;
              </p>
            </div>

            <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-base font-bold text-white">{current.author}</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  <span className="text-amber-400 font-medium">{current.role}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{current.company}</span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                {testimonialsData.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeIndex === idx
                        ? 'w-8 bg-amber-400'
                        : 'w-2 bg-slate-700 hover:bg-slate-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
