import React, { useEffect, useRef, useState } from 'react';
import { Quote, Sparkles } from 'lucide-react';

export const PhilosophySection: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [scrollTransformed, setScrollTransformed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [manualToggle, setManualToggle] = useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setScrollTransformed(entry.isIntersecting);
        if (!entry.isIntersecting) {
          setManualToggle(null);
        }
      },
      { rootMargin: '-22% 0px -22% 0px', threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isTransformed =
    manualToggle !== null ? manualToggle : isHovered || scrollTransformed;

  const handleToggle = () => {
    setManualToggle((prev) => (prev !== null ? !prev : !isTransformed));
  };

  return (
    <section id="philosophy" className="py-24 border-t border-slate-900 bg-slate-950 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">

        {/* Headline-Only Section Header */}
        <div className="space-y-2">
          <p className="text-xs uppercase font-mono tracking-widest text-amber-400">07. MY PHILOSOPHY</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            The Mindset Behind the{' '}
            <span className="font-editorial italic font-semibold text-amber-300 text-[1.1em]">
              Code &amp; Robotics
            </span>
          </h2>
        </div>

        {/* Kinetic Dual-Axis 3D Morphing Transformation Card */}
        <div
          ref={stageRef}
          role="button"
          tabIndex={0}
          aria-pressed={isTransformed}
          aria-label="Transform philosophy perspective"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={handleToggle}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleToggle();
            }
          }}
          className="perspective-stage cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-3xl"
        >
          <div
            style={
              reducedMotion
                ? undefined
                : {
                    transform: isTransformed
                      ? 'rotateY(180deg) rotateX(4deg) scale(1.02)'
                      : 'rotateY(0deg) rotateX(0deg) scale(1)',
                  }
            }
            className="relative min-h-[290px] w-full preserve-3d transform-morph-transition"
          >
            {/* Front State: Foundation Quote */}
            <div
              className={`absolute inset-0 w-full h-full backface-hidden rounded-3xl bg-slate-900/80 border border-slate-800/90 backdrop-blur-md shadow-2xl px-6 sm:px-14 py-10 flex flex-col items-center justify-center space-y-5 transition-opacity duration-500 ${
                reducedMotion && isTransformed ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-400/10 text-amber-400 flex items-center justify-center border border-amber-400/20">
                <Quote size={22} />
              </div>

              <h3 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-snug text-balance">
                &ldquo;Your background is the foundation you stand upon,{' '}
                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-white">
                  never the ceiling that defines how high you can build.
                </span>&rdquo;
              </h3>

              <p className="text-xs font-mono text-slate-400">
                Hover, scroll, or tap to transform perspective
              </p>
            </div>

            {/* Transformed State: Execution & Innovation Manifesto */}
            <div
              style={reducedMotion ? undefined : { transform: 'rotateY(180deg)' }}
              className={`relative w-full min-h-[290px] backface-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 border border-amber-400/45 backdrop-blur-md shadow-2xl shadow-amber-500/10 px-6 sm:px-14 py-10 flex flex-col items-center justify-center space-y-5 overflow-hidden transition-opacity duration-500 ${
                reducedMotion && !isTransformed ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              {/* Luminous Ambient Sheen */}
              <div
                aria-hidden="true"
                className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-amber-400/10 blur-3xl rounded-full pointer-events-none"
              />

              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg shadow-amber-400/25">
                <Sparkles size={22} />
              </div>

              <h3 className="font-editorial text-2xl sm:text-4xl md:text-5xl font-semibold text-white leading-snug text-balance relative z-10">
                &ldquo;When others see constraints, I see raw materials for innovation. Give me an idea, and I will{' '}
                <span className="italic text-amber-300">engineer the reality.</span>&rdquo;
              </h3>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-center gap-3 text-xs text-slate-300 relative z-10">
                <span className="font-semibold text-white tracking-wide">Ebaye PraiseGod Ese</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>Developer, Innovator &amp; Entrepreneur</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
