import React, { useEffect, useRef, useState } from 'react';
import { Globe, Cpu, TrendingUp, Lightbulb, Users, ArrowUpRight } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [spotlightPos, setSpotlightPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const services = [
    {
      num: '01',
      title: 'Web Development',
      icon: Globe,
      tag: 'Code & Web',
      description: 'Fast commercial websites built for clarity and client conversion.',
      spanClass: 'lg:col-span-7',
    },
    {
      num: '02',
      title: 'Technology & Innovation',
      icon: Cpu,
      tag: 'Hardware & AI',
      description: 'Embedded sensors, firmware, and smart AI workflows.',
      spanClass: 'lg:col-span-5',
    },
    {
      num: '03',
      title: 'Digital Entrepreneurship',
      icon: TrendingUp,
      tag: 'Business & Growth',
      description: 'Credible brand storefronts that drive real inquiries.',
      spanClass: 'lg:col-span-4',
    },
    {
      num: '04',
      title: 'Creative Thinking',
      icon: Lightbulb,
      tag: 'Strategy & Ideation',
      description: 'First-principles thinking that simplifies complex constraints.',
      spanClass: 'lg:col-span-4',
    },
    {
      num: '05',
      title: 'Collaboration & Leadership',
      icon: Users,
      tag: 'Team & Competition',
      description: 'Executing under pressure with multi-disciplinary teams.',
      spanClass: 'lg:col-span-4',
    },
  ];

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>, idx: number) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    setHoveredIdx(idx);
    setSpotlightPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section id="services" className="py-24 border-t border-slate-900 bg-slate-950/70 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>

        {/* Headline-Only Section Header */}
        <div className="space-y-2 mb-14">
          <p className="text-xs uppercase font-mono tracking-widest text-amber-400">02. WHAT I DO</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Interdisciplinary Capabilities.{' '}
            <span className="font-editorial italic font-semibold text-amber-300 text-[1.08em]">
              Real-World Execution.
            </span>
          </h2>
        </div>

        {/* Cursor-Spotlight Bento Grid with Staggered Scroll Entrance & Kinetic Micro-Visuals */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredIdx === index;

            return (
              <div
                key={service.title}
                onPointerMove={(e) => handleCardPointerMove(e, index)}
                onPointerLeave={() => setHoveredIdx(null)}
                style={{
                  transitionDelay: inView ? `${index * 85}ms` : '0ms',
                }}
                className={`${service.spanClass} group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/65 p-6 sm:p-7 flex flex-col justify-between transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-amber-400/50 hover:-translate-y-1 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {/* Cursor-Tracking Radial Spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: isHovered ? 1 : 0,
                    background: `radial-gradient(360px circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(251, 191, 36, 0.12), transparent 65%)`,
                  }}
                />

                {/* Top Kinetic Micro-Illustration Accent per Discipline */}
                <div className="relative z-10 flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 rounded-xl bg-slate-800/90 text-amber-400 border border-slate-700/70 group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-slate-950 transition-all duration-300">
                      <Icon size={18} />
                    </div>
                    <span className="font-mono text-xs text-amber-400 font-semibold">
                      {service.num} · {service.tag}
                    </span>
                  </div>

                  {/* Subtle Discipline-Specific Kinetic Graphic */}
                  <div aria-hidden="true" className="hidden sm:flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                    {index === 0 && (
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-6 rounded-full bg-amber-400/60 group-hover:w-9 transition-all duration-500" />
                        <span className="h-1.5 w-3 rounded-full bg-slate-600 group-hover:bg-amber-300 transition-colors" />
                      </div>
                    )}
                    {index === 1 && (
                      <svg width="26" height="26" viewBox="0 0 26 26" className="text-amber-400 group-hover:rotate-90 transition-transform duration-700">
                        <circle cx="13" cy="13" r="9" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
                        <circle cx="13" cy="13" r="3" fill="currentColor" />
                      </svg>
                    )}
                    {index === 2 && (
                      <svg width="34" height="20" viewBox="0 0 34 20" className="text-amber-400">
                        <path
                          d="M2 16 L11 10 L19 13 L31 3"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      </svg>
                    )}
                    {index === 3 && (
                      <svg width="24" height="24" viewBox="0 0 24 24" className="text-amber-400 group-hover:rotate-45 transition-transform duration-500">
                        <polygon points="12,3 21,12 12,21 3,12" stroke="currentColor" strokeWidth="1.5" fill="none" />
                      </svg>
                    )}
                    {index === 4 && (
                      <div className="flex -space-x-1.5">
                        <span className="w-3.5 h-3.5 rounded-full border border-amber-400/80 bg-slate-900 group-hover:translate-x-0.5 transition-transform" />
                        <span className="w-3.5 h-3.5 rounded-full border border-slate-500 bg-slate-800 group-hover:-translate-x-0.5 transition-transform" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Title & Concise Copy */}
                <div className="relative z-10 space-y-2 mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xl">
                    {service.description}
                  </p>
                </div>

                {/* Clean Footer Action */}
                <div className="relative z-10 pt-4 border-t border-slate-800/80 flex items-center justify-end text-xs">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-semibold whitespace-nowrap"
                  >
                    <span>Explore Work</span>
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
