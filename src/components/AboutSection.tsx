import React, { useEffect, useRef, useState } from 'react';
import { Compass, Cpu, Target, Sparkles } from 'lucide-react';
import soloOutdoorImg from '../assets/images/ebaye_solo_outdoor_1794352126353.webp';

export const AboutSection: React.FC = () => {
  const displacementRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement | null>(null);
  const animFrameRef = useRef<number>(0);
  const currentScaleRef = useRef<number>(0);
  const targetScaleRef = useRef<number>(0);
  const phaseRef = useRef<number>(0);
  const [isDistorting, setIsDistorting] = useState(false);

  const pillars = [
    {
      num: '01',
      title: 'The Builder Mindset',
      icon: Sparkles,
      detail: 'Turning bold concepts into durable products.',
    },
    {
      num: '02',
      title: 'Curiosity & Exploration',
      icon: Compass,
      detail: 'Rapid prototyping across unfamiliar domains.',
    },
    {
      num: '03',
      title: 'Technical Discipline',
      icon: Cpu,
      detail: 'Clean software paired with reliable hardware.',
    },
    {
      num: '04',
      title: 'Value & Impact',
      icon: Target,
      detail: 'Built to convert clients and perform under pressure.',
    },
  ];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tick = () => {
      const diff = targetScaleRef.current - currentScaleRef.current;
      currentScaleRef.current += diff * 0.12;
      phaseRef.current += 0.018;

      if (displacementRef.current) {
        displacementRef.current.setAttribute('scale', currentScaleRef.current.toFixed(2));
      }

      if (turbulenceRef.current && currentScaleRef.current > 0.4) {
        const bfX = 0.014 + Math.sin(phaseRef.current) * 0.004;
        const bfY = 0.022 + Math.cos(phaseRef.current * 0.8) * 0.004;
        turbulenceRef.current.setAttribute('baseFrequency', `${bfX.toFixed(4)} ${bfY.toFixed(4)}`);
      }

      if (Math.abs(diff) > 0.1 || targetScaleRef.current > 0.1) {
        animFrameRef.current = requestAnimationFrame(tick);
      } else {
        if (displacementRef.current) displacementRef.current.setAttribute('scale', '0');
        setIsDistorting(false);
      }
    };

    if (isDistorting) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = requestAnimationFrame(tick);
    }

    return () => cancelAnimationFrame(animFrameRef.current);
  }, [isDistorting]);

  const handleLiquidStart = () => {
    targetScaleRef.current = 24;
    setIsDistorting(true);
  };

  const handleLiquidEnd = () => {
    targetScaleRef.current = 0;
  };

  return (
    <section id="about" className="py-24 border-t border-slate-900 bg-slate-950 relative">
      {/* SVG Liquid Distortion Filter Definition */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="about-liquid-distortion" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.014 0.022"
              numOctaves="2"
              seed="5"
              result="noise"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">

          {/* Left Column: Portrait with Interactive Liquid Distortion */}
          <div className="lg:col-span-5 flex">
            <div
              onPointerEnter={handleLiquidStart}
              onPointerLeave={handleLiquidEnd}
              onClick={() => {
                handleLiquidStart();
                window.setTimeout(handleLiquidEnd, 650);
              }}
              className="relative group w-full flex flex-col rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-400/40 bg-slate-900 shadow-xl transition-colors"
            >
              <div className="aspect-[3/4] w-full overflow-hidden flex-1 relative">
                <img
                  src={soloOutdoorImg}
                  alt="Ebaye PraiseGod Ese - Developer, Innovator and Robotics Competitor"
                  loading="lazy"
                  decoding="async"
                  style={{
                    filter: isDistorting ? 'url(#about-liquid-distortion)' : 'none',
                  }}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Right Column: Clean Headline-First Pillars (No Flip) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group p-6 rounded-2xl bg-slate-900/65 border border-slate-800 hover:border-amber-400/40 hover:bg-slate-900 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs text-amber-400 font-semibold">
                      {pillar.num}
                    </span>
                    <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={18} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-amber-300 transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
