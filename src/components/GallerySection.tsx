import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { galleryPhotos } from '../data/gallery';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play } from 'lucide-react';

const LightboxModal = lazy(() =>
  import('./LightboxModal').then((mod) => ({ default: mod.LightboxModal }))
);

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [spiralIndex, setSpiralIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const categories = ['All', 'Certifications', 'Robotics & Engineering', 'Portraits', 'Campus & Innovation'];

  const filteredPhotos =
    selectedCategory === 'All'
      ? galleryPhotos
      : galleryPhotos.filter((p) => p.category === selectedCategory);

  const count = filteredPhotos.length;
  const safeSpiralIndex = count > 0 ? spiralIndex % count : 0;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Auto-turn the 3D spiral carousel on its own unless paused, hovered, or lightbox is open
  useEffect(() => {
    if (reducedMotion || isPaused || isHovered || activeLightboxIndex !== null || count <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setSpiralIndex((prev) => (prev + 1) % count);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [reducedMotion, isPaused, isHovered, activeLightboxIndex, count]);

  const handlePrevSpiral = () => {
    if (count === 0) return;
    setSpiralIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNextSpiral = () => {
    if (count === 0) return;
    setSpiralIndex((prev) => (prev + 1) % count);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) handleNextSpiral();
      else handlePrevSpiral();
    }
    touchStartX.current = null;
  };

  const formatCounter = (n: number) => (n < 10 ? `0${n}` : `${n}`);

  return (
    <section id="gallery" className="py-24 border-t border-slate-900 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Headline + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <p className="text-xs uppercase font-mono tracking-widest text-amber-400">
              05. VISUAL GALLERY
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
              In the Arena:{' '}
              <span className="font-editorial italic font-semibold text-amber-300 text-[1.08em]">
                Moments &amp; Credentials
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setSpiralIndex(0);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-amber-400 text-slate-950 font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Auto-Rotating 3D Helical Spiral Carousel */}
        {count > 0 && (
          <div
            className="space-y-6"
            tabIndex={0}
            aria-roledescription="carousel"
            aria-label="3D spiral gallery carousel"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                handlePrevSpiral();
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                handleNextSpiral();
              }
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="relative h-[440px] sm:h-[490px] w-full perspective-stage flex items-center justify-center overflow-hidden rounded-3xl border border-slate-900 bg-slate-950/85">
              {/* Ambient helical ring guide */}
              <div
                aria-hidden="true"
                className="absolute w-[520px] h-[520px] rounded-full border border-amber-400/15 pointer-events-none"
                style={{ transform: 'rotateX(72deg)' }}
              />

              {filteredPhotos.map((photo, index) => {
                let offset = index - safeSpiralIndex;
                if (count > 2) {
                  if (offset > count / 2) offset -= count;
                  if (offset < -count / 2) offset += count;
                }

                const isCenter = offset === 0;
                const absOffset = Math.abs(offset);
                // Helical 3D spiral math: x sweeps horizontally, y spirals up/down, z recesses smoothly
                const translateX = offset * 235;
                const translateY = offset * 34;
                const translateZ = -absOffset * 150;
                const rotateY = -offset * 24;
                const scale = Math.max(0.68, 1 - absOffset * 0.14);
                const opacity = absOffset > 2 ? 0 : Math.max(0.38, 1 - absOffset * 0.28);

                return (
                  <div
                    key={photo.id}
                    onClick={() => {
                      if (isCenter) {
                        setActiveLightboxIndex(index);
                      } else {
                        setSpiralIndex(index);
                      }
                    }}
                    style={{
                      transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      zIndex: 20 - absOffset,
                      opacity,
                    }}
                    className={`absolute w-[280px] sm:w-[400px] h-[340px] sm:h-[380px] rounded-2xl overflow-hidden border cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-2xl ${
                      isCenter
                        ? 'border-amber-400/60 shadow-amber-500/10'
                        : 'border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <img
                      src={photo.image}
                      alt={photo.title}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />

                    <div className="absolute bottom-0 inset-x-0 p-5 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
                        <span>{photo.category}</span>
                        <span aria-hidden="true" className="text-slate-500">·</span>
                        <span className="font-mono">{photo.date}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg sm:text-xl font-bold text-white truncate">
                          {photo.title}
                        </h3>
                        {isCenter && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveLightboxIndex(index);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-bold shrink-0 cursor-pointer transition-colors"
                          >
                            <Maximize2 size={11} />
                            <span>Expand</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Prev / Next Spiral Controls */}
              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevSpiral}
                    aria-label="Rotate spiral backward"
                    className="absolute left-3 sm:left-6 z-30 p-3 rounded-full bg-slate-900/90 text-white border border-slate-700 hover:bg-amber-400 hover:text-slate-950 hover:border-amber-400 transition-colors cursor-pointer shadow-xl"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSpiral}
                    aria-label="Rotate spiral forward"
                    className="absolute right-3 sm:right-6 z-30 p-3 rounded-full bg-slate-900/90 text-white border border-slate-700 hover:bg-amber-400 hover:text-slate-950 hover:border-amber-400 transition-colors cursor-pointer shadow-xl"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Carousel Controls (Counter, Dots & Auto-Rotation Toggle — No Repeated Captions) */}
            {count > 1 && (
              <div className="flex items-center justify-between gap-4 px-1">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPaused((prev) => !prev)}
                    aria-label={isPaused ? 'Resume automatic rotation' : 'Pause automatic rotation'}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white hover:border-amber-400/50 transition-colors cursor-pointer"
                  >
                    {isPaused ? <Play size={12} /> : <Pause size={12} />}
                    <span>{isPaused ? 'Play' : 'Pause'}</span>
                  </button>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    <strong className="text-amber-400">{formatCounter(safeSpiralIndex + 1)}</strong> / {formatCounter(count)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {filteredPhotos.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSpiralIndex(idx)}
                      aria-label={`Focus ${item.title}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        safeSpiralIndex === idx
                          ? 'w-8 bg-amber-400'
                          : 'w-2 bg-slate-700 hover:bg-slate-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Lightbox Modal (lazy loaded only when opened) */}
        {activeLightboxIndex !== null && (
          <Suspense fallback={null}>
            <LightboxModal
              photos={filteredPhotos}
              initialIndex={activeLightboxIndex}
              isOpen={activeLightboxIndex !== null}
              onClose={() => setActiveLightboxIndex(null)}
            />
          </Suspense>
        )}

      </div>
    </section>
  );
};
