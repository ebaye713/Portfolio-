import React, { useState } from 'react';
import { experienceAchievements } from '../data/skills';
import { Award, ExternalLink, Maximize2, RotateCw, X } from 'lucide-react';
import jeroffCertImg from '../assets/images/jeroff_frontend_certificate.webp';
import { FlipCard } from './FlipCard';

export const ExperienceSection: React.FC = () => {
  const [certModalOpen, setCertModalOpen] = useState(false);

  return (
    <section id="experience" className="py-24 border-t border-slate-900 bg-slate-950/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Headline-Only Section Header */}
        <div className="space-y-2 mb-14">
          <p className="text-xs uppercase font-mono tracking-widest text-amber-400">
            05. CREDENTIALS &amp; EXPERIENCE
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Certified Craft &amp;{' '}
            <span className="font-editorial italic font-semibold text-amber-300 text-[1.08em]">
              Relentless Milestones
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Verified Certificate Scroll-Flip Showcase */}
          <div className="lg:col-span-5">
            <FlipCard
              flipDelayMs={150}
              minHeightClass="min-h-[340px]"
              ariaLabel="Flip Frontend Web Development Certificate card"
              front={
                <div className="h-full p-7 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-400/40 shadow-xl flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-amber-400">
                      VERIFIED CERTIFICATE · 2025
                    </span>
                    <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400">
                      <Award size={20} />
                    </div>
                  </div>

                  <div className="space-y-3 py-6">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                      Frontend Web Development
                    </h3>
                    <p className="font-editorial italic text-lg text-amber-300">
                      Jeroff Tech · 17th October, 2025
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono">REF: FWD/C02500015</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
                      <RotateCw size={12} className="text-amber-400" />
                      <span>Scroll or tap to view</span>
                    </span>
                  </div>
                </div>
              }
              back={
                <div className="h-full p-5 rounded-2xl bg-slate-900 border border-amber-400/40 shadow-2xl flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-amber-400">
                      JEROFF TECH CERTIFICATE
                    </span>
                    <span className="font-mono text-slate-400">RC: 9013609</span>
                  </div>

                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setCertModalOpen(true);
                    }}
                    className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950 cursor-zoom-in group"
                  >
                    <img
                      src={jeroffCertImg}
                      alt="Certificate of Completion in Frontend Web Development - Ebaye PraiseGod Ese"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/90 text-amber-300 text-[11px] font-semibold border border-slate-700">
                      <Maximize2 size={11} />
                      <span>Expand</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCertModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Maximize2 size={13} />
                      <span>View Certificate</span>
                    </button>

                    <a
                      href="/assets/aistudio/Ebaye_P._fa586474.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-colors"
                    >
                      <span>Open PDF</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              }
            />
          </div>

          {/* Right Column: Headline-First Scroll-Flip Milestones */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {experienceAchievements.map((item, index) => (
              <FlipCard
                key={item.title}
                flipDelayMs={index * 110}
                minHeightClass="min-h-[162px]"
                ariaLabel={`Flip ${item.title} milestone`}
                front={
                  <div className="h-full p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-amber-400/40 transition-colors flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span className="font-mono font-semibold text-amber-400">{item.year}</span>
                      <span className="font-mono text-slate-300">{item.metric}</span>
                    </div>

                    <div className="space-y-1.5 pt-3">
                      <h3 className="text-lg font-bold text-white leading-snug">{item.title}</h3>
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                        <RotateCw size={11} className="text-amber-400/80" />
                        <span>{item.organization}</span>
                      </p>
                    </div>
                  </div>
                }
                back={
                  <div className="h-full p-6 rounded-2xl bg-slate-900 border border-amber-400/35 shadow-lg flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-amber-300 truncate">{item.title}</span>
                      <RotateCw size={12} className="text-slate-500 shrink-0" />
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed pt-2">
                      {item.description}
                    </p>
                  </div>
                }
              />
            ))}
          </div>

        </div>

        {/* Certificate Lightbox Modal */}
        {certModalOpen && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label="Certificate Preview"
            onClick={() => setCertModalOpen(false)}
          >
            <div
              className="relative max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-slate-950/80">
                <div className="text-xs sm:text-sm font-semibold text-white">
                  Frontend Web Development Certificate · <span className="text-amber-400">Jeroff Tech</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="/assets/aistudio/Ebaye_P._fa586474.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors"
                  >
                    <span>Open Original PDF</span>
                    <ExternalLink size={12} />
                  </a>
                  <button
                    onClick={() => setCertModalOpen(false)}
                    aria-label="Close certificate preview"
                    className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
              <div className="p-4 bg-slate-950 flex justify-center">
                <img
                  src={jeroffCertImg}
                  alt="Certificate of Completion in Frontend Web Development - Ebaye PraiseGod Ese"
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
