import React, { useEffect, useRef, useState } from 'react';

interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
  minHeightClass?: string;
  flipDelayMs?: number;
  ariaLabel?: string;
}

export const FlipCard: React.FC<FlipCardProps> = ({
  front,
  back,
  className = '',
  minHeightClass = 'min-h-[220px]',
  flipDelayMs = 0,
  ariaLabel = 'Flip card to view details',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isAutoFlipped, setIsAutoFlipped] = useState(false);
  const [manualOverride, setManualOverride] = useState<boolean | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(media.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let timerId: number | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          timerId = window.setTimeout(() => {
            setIsAutoFlipped(true);
          }, flipDelayMs);
        } else {
          if (timerId) window.clearTimeout(timerId);
          setIsAutoFlipped(false);
          setManualOverride(null);
        }
      },
      {
        rootMargin: '-18% 0px -18% 0px',
        threshold: 0.28,
      }
    );

    observer.observe(el);

    return () => {
      if (timerId) window.clearTimeout(timerId);
      observer.disconnect();
    };
  }, [flipDelayMs]);

  const isFlipped = manualOverride !== null ? manualOverride : isAutoFlipped;

  const handleToggle = () => {
    setManualOverride((prev) => (prev !== null ? !prev : !isAutoFlipped));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  if (prefersReducedMotion) {
    return (
      <div
        ref={containerRef}
        role="button"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-pressed={isFlipped}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={`cursor-pointer ${minHeightClass} ${className}`}
      >
        {isFlipped ? back : front}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-pressed={isFlipped}
      onClick={handleToggle}
      onKeyDown={handleKeyDown}
      className={`perspective-1200 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-2xl ${minHeightClass} ${className}`}
    >
      <div
        className={`relative w-full h-full ${minHeightClass} preserve-3d flip-transition ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front Face (Headline Only) */}
        <div
          className={`absolute inset-0 w-full h-full backface-hidden ${
            isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          {front}
        </div>

        {/* Back Face (Concise Details Revealed on Scroll / Tap) */}
        <div
          className={`relative w-full h-full ${minHeightClass} backface-hidden rotate-y-180 ${
            isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {back}
        </div>
      </div>
    </div>
  );
};
