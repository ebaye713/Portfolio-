import React, { useEffect, useRef, useState } from 'react';
import { experienceAchievements } from '../data/skills';
import { ArrowLeft, Award, ChevronDown, Maximize2, RefreshCw, ShieldCheck, X } from 'lucide-react';
import jeroffFrontendCertImg from '../assets/images/jeroff_frontend_certificate.svg';
import jeroffFullstackCertImg from '../assets/images/jeroff_fullstack_certificate.svg';

export const ExperienceSection: React.FC = () => {
  const certStageRef = useRef<HTMLDivElement | null>(null);
  const [scrollTransformed, setScrollTransformed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [manualCert, setManualCert] = useState<'frontend' | 'fullstack' | null>(null);
  const [certModalType, setCertModalType] = useState<'frontend' | 'fullstack' | null>(null);
  const [expandedMilestoneIdx, setExpandedMilestoneIdx] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = certStageRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setScrollTransformed(entry.isIntersecting);
        if (!entry.isIntersecting) {
          setManualCert(null);
        }
      },
      { rootMargin: '-18% 0px -18% 0px', threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Automatically transforms between Front-End and Full-Stack on scroll or hover, or via manual tabs
  const activeCert: 'frontend' | 'fullstack' =
    manualCert !== null ? manualCert : isHovered || scrollTransformed ? 'fullstack' : 'frontend';

  const isTransformed = activeCert === 'fullstack';

  const toggleTransform = () => {
    setManualCert(activeCert === 'frontend' ? 'fullstack' : 'frontend');
  };

  return (
    <section id="experience" className="py-24 border-t border-slate-900 bg-slate-950/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Headline-Only Section Header */}
        <div className="space-y-2 mb-14">
          <p className="text-xs uppercase font-mono tracking-widest text-amber-400">
            06. CREDENTIALS &amp; EXPERIENCE
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Certified Craft &amp;{' '}
            <span className="font-editorial italic font-semibold text-amber-300 text-[1.08em]">
              Relentless Milestones
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Dual Transforming Certificates (Front-End <-> Full-Stack Web Dev) */}
          <div className="lg:col-span-5 space-y-4">

            {/* Segmented Switcher for Direct Selection */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl">
                <button
                  type="button"
                  onClick={() => setManualCert('frontend')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    activeCert === 'frontend'
                      ? 'bg-amber-400 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Front-End Cert
                </button>
                <button
                  type="button"
                  onClick={() => setManualCert('fullstack')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    activeCert === 'fullstack'
                      ? 'bg-amber-400 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Full-Stack Cert
                </button>
              </div>

              <button
                type="button"
                onClick={toggleTransform}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-amber-300 hover:text-white bg-slate-900 border border-slate-800 hover:border-amber-400/50 rounded-xl transition-colors cursor-pointer"
                title="Transform between Front-End and Full-Stack Certificate"
              >
                <RefreshCw size={13} />
                <span>Transform</span>
              </button>
            </div>

            {/* 3D Dual-Axis Transforming Certificate Card */}
            <div
              ref={certStageRef}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="perspective-stage"
            >
              <div
                style={
                  reducedMotion
                    ? undefined
                    : {
                        transform: isTransformed
                          ? 'rotateY(180deg) scale(1.015)'
                          : 'rotateY(0deg) scale(1)',
                      }
                }
                className="relative min-h-[430px] w-full preserve-3d transform-morph-transition"
              >
                {/* Face 1: Frontend Web Development Certificate */}
                <div
                  className={`absolute inset-0 w-full h-full backface-hidden p-6 rounded-2xl bg-slate-900/85 border border-slate-800 shadow-2xl flex flex-col justify-between transition-opacity duration-500 ${
                    reducedMotion && isTransformed ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 font-mono font-semibold text-amber-400">
                        <Award size={15} />
                        <span>CERT 01 · FRONT-END</span>
                      </span>
                      <span className="font-mono text-slate-400">REF: FWD/C02500015</span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                        Frontend Web Development
                      </h3>
                      <p className="font-editorial italic text-base text-amber-300 mt-0.5">
                        Jeroff Tech · 17th October, 2025
                      </p>
                    </div>
                  </div>

                  <div
                    onClick={() => setCertModalType('frontend')}
                    className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950 cursor-zoom-in group my-3"
                  >
                    <img
                      src={jeroffFrontendCertImg}
                      alt="Certificate of Completion in Frontend Web Development - Ebaye PraiseGod Ese"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/90 text-amber-300 text-xs font-semibold border border-slate-700">
                      <Maximize2 size={12} />
                      <span>Expand</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setCertModalType('frontend')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Maximize2 size={13} />
                      <span>View Front-End</span>
                    </button>

                    <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-950 text-slate-300 text-xs font-mono border border-slate-800">
                      <ShieldCheck size={14} className="text-amber-400" />
                      <span>RC: 9013609</span>
                    </span>
                  </div>
                </div>

                {/* Face 2: Full Stack Web Development Certificate (Transformed State) */}
                <div
                  style={reducedMotion ? undefined : { transform: 'rotateY(180deg)' }}
                  className={`relative w-full h-full min-h-[430px] backface-hidden p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-emerald-950/25 border border-emerald-400/40 shadow-2xl flex flex-col justify-between transition-opacity duration-500 ${
                    reducedMotion && !isTransformed ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 font-mono font-semibold text-emerald-400">
                        <Award size={15} />
                        <span>CERT 02 · FULL-STACK</span>
                      </span>
                      <span className="font-mono text-slate-400">REF: FSW/C02500024</span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                        Full Stack Web Development
                      </h3>
                      <p className="font-editorial italic text-base text-emerald-300 mt-0.5">
                        Jeroff Tech · 2025 – 2026
                      </p>
                    </div>
                  </div>

                  <div
                    onClick={() => setCertModalType('fullstack')}
                    className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950 cursor-zoom-in group my-3"
                  >
                    <img
                      src={jeroffFullstackCertImg}
                      alt="Certificate of Completion in Full Stack Web Development - Ebaye PraiseGod Ese"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/90 text-emerald-300 text-xs font-semibold border border-slate-700">
                      <Maximize2 size={12} />
                      <span>Expand</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setCertModalType('fullstack')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Maximize2 size={13} />
                      <span>View Full-Stack</span>
                    </button>

                    <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-950 text-emerald-300 text-xs font-mono border border-slate-800">
                      <ShieldCheck size={14} />
                      <span>RC: 9013609</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Headline-First Milestone Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {experienceAchievements.map((item, index) => {
              const isOpen = expandedMilestoneIdx === index;
              return (
                <div
                  key={item.title}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'bg-slate-900 border-amber-400/40 shadow-lg'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedMilestoneIdx(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono font-semibold text-amber-400">{item.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.organization}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-amber-300">{item.metric}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-white">{item.title}</h3>
                    </div>

                    <ChevronDown
                      size={18}
                      className={`text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-amber-400' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/70">
                      <p className="pt-3">{item.description}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

        {/* Certificate Lightbox Modal (supports both Front-End and Full-Stack) */}
        {certModalType && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label="Certificate Preview"
            onClick={() => setCertModalType(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-slate-800 bg-slate-950/90">
                <button
                  type="button"
                  onClick={() => setCertModalType(null)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors cursor-pointer shrink-0"
                >
                  <ArrowLeft size={15} strokeWidth={2.5} />
                  <span>Back</span>
                </button>

                <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setCertModalType('frontend')}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      certModalType === 'frontend'
                        ? 'bg-amber-400 text-slate-950'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Front-End
                  </button>
                  <button
                    type="button"
                    onClick={() => setCertModalType('fullstack')}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      certModalType === 'fullstack'
                        ? 'bg-amber-400 text-slate-950'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Full-Stack
                  </button>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-amber-300 text-xs font-mono border border-slate-800">
                    {certModalType === 'frontend' ? 'REF: FWD/C02500015' : 'REF: FSW/C02500024'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCertModalType(null)}
                    aria-label="Close certificate preview"
                    className="p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
              <div className="p-4 bg-slate-950 flex justify-center">
                <img
                  src={certModalType === 'frontend' ? jeroffFrontendCertImg : jeroffFullstackCertImg}
                  alt={
                    certModalType === 'frontend'
                      ? 'Certificate of Completion in Frontend Web Development - Ebaye PraiseGod Ese'
                      : 'Certificate of Completion in Full Stack Web Development - Ebaye PraiseGod Ese'
                  }
                  className="max-h-[75vh] w-auto object-contain rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
