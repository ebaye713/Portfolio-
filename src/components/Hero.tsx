import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import facePortraitImg from '../assets/images/ebaye_face_portrait_1794352146331.webp';
import { BrandLogo } from './BrandLogo';

const HERO_PHRASES = [
  'Full-Stack Web Developer',
  'Robotics Competitor & Innovator',
  'Digital Problem Solver',
  'Tech Entrepreneur',
  'Embedded Systems Builder',
  'FIRST / Team Galaxy Alum',
];

export const Hero: React.FC = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // 3D Parallax state for Hero Portrait stage
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [scrollParallaxY, setScrollParallaxY] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const onScroll = () => {
      const clamped = Math.min(window.scrollY, 500);
      setScrollParallaxY(clamped * 0.06);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion]);

  useEffect(() => {
    const currentPhrase = HERO_PHRASES[phraseIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentPhrase.substring(0, displayText.length + 1));
        setTypingSpeed(75 + Math.random() * 30);

        if (displayText.length + 1 === currentPhrase.length) {
          setIsDeleting(true);
          setTypingSpeed(2200);
        }
      } else {
        setDisplayText(currentPhrase.substring(0, displayText.length - 1));
        setTypingSpeed(38);

        if (displayText.length === 0) {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % HERO_PHRASES.length);
          setTypingSpeed(450);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex, typingSpeed]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === 'touch' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 11,
      rotateY: (px - 0.5) * 13,
      glareX: px * 100,
      glareY: py * 100,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Split Screen 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 space-y-6">

            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium tracking-wider uppercase text-amber-400">
              <span>Developer</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Innovator</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Creative Thinker</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Entrepreneur</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.08] text-balance">
              Building Ideas. <br className="hidden sm:inline" />
              <span className="font-editorial italic font-semibold tracking-normal text-[1.12em] text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-white pr-1">
                Creating Solutions.
              </span> <br className="hidden sm:inline" />
              Shaping Tomorrow.
            </h1>

            <div className="inline-flex items-center gap-2 py-2 px-3 rounded-lg bg-slate-900/80 border border-slate-800 text-sm sm:text-base font-mono">
              <span className="text-slate-400">Role:</span>
              <span className="text-amber-400 font-semibold">{displayText}</span>
              <span className="w-2 h-5 bg-amber-400 animate-pulse inline-block" />
            </div>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              <span className="font-semibold text-white">Ebaye PraiseGod Ese</span> — engineering modern websites, competitive robotics, and scalable digital ventures.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-all shadow-md shadow-amber-400/20 active:scale-[0.98]"
              >
                <span>Explore Projects</span>
                <ArrowRight size={16} />
              </a>

              <a
                href="#gallery"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-xl transition-colors active:scale-[0.98]"
              >
                <span>View Gallery</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-amber-300 hover:text-slate-950 bg-amber-400/10 hover:bg-amber-400 border border-amber-400/30 hover:border-amber-400 rounded-xl transition-all active:scale-[0.98]"
              >
                <span>Connect</span>
                <ArrowDown size={15} />
              </a>
            </div>
          </div>

          {/* Right Column: 3D Parallax Portrait Stage */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="relative w-full max-w-md perspective-stage"
              style={{ transform: `translate3d(0, ${scrollParallaxY}px, 0)` }}
            >
              {/* Back-plane Depth Frame (Parallax Layer 1) */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-3xl border border-amber-400/20 bg-amber-500/5 transition-transform duration-300 ease-out pointer-events-none"
                style={{
                  transform: `rotateX(${tilt.rotateX * 0.6}deg) rotateY(${tilt.rotateY * 0.6}deg) translate3d(${
                    -tilt.rotateY * 0.8
                  }px, ${tilt.rotateX * 0.8}px, -28px)`,
                }}
              />

              {/* Mid-plane Main Portrait Card (Parallax Layer 2) */}
              <div
                className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl preserve-3d transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                }}
              >
                <div className="aspect-[4/5] w-full overflow-hidden relative">
                  <img
                    src={facePortraitImg}
                    alt="Ebaye PraiseGod Ese face portrait"
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center transition-transform duration-300 ease-out"
                    style={{
                      transform: `scale(1.06) translate3d(${tilt.rotateY * 0.7}px, ${-tilt.rotateX * 0.7}px, 0)`,
                    }}
                    referrerPolicy="no-referrer"
                  />

                  {/* Dynamic Optical Specular Highlight */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none opacity-45 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(251, 191, 36, 0.16), transparent 55%)`,
                    }}
                  />

                  {/* Bottom Contrast Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                  {/* Foreground Elevated Identity Card (Parallax Layer 3) */}
                  <div
                    className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-900/92 backdrop-blur-md border border-slate-800 text-left shadow-xl transition-transform duration-200 ease-out"
                    style={{
                      transform: `translate3d(${tilt.rotateY * 1.1}px, ${-tilt.rotateX * 1.1}px, 34px)`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-base font-bold text-white">Ebaye PraiseGod Ese</p>
                        <p className="text-xs text-amber-300 font-mono">
                          Nigeria · Global Ambition
                        </p>
                      </div>
                      <BrandLogo variant="sm" className="shrink-0" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Below-the-Split: Full-Width 4-Column Metric Strip */}
        <div className="mt-16 pt-10 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-white font-mono tabular-nums">12+</p>
            <p className="text-xs sm:text-sm font-medium text-slate-400">Featured Projects Completed</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-mono tabular-nums">1st</p>
            <p className="text-xs sm:text-sm font-medium text-slate-400">Class Robotics Tournament Play</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-white font-mono tabular-nums">+140%</p>
            <p className="text-xs sm:text-sm font-medium text-slate-400">Client Lead Growth Delivered</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-mono tabular-nums">100%</p>
            <p className="text-xs sm:text-sm font-medium text-slate-400">Commitment to Continuous Growth</p>
          </div>
        </div>

      </div>
    </section>
  );
};
