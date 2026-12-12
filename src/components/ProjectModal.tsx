import React, { useEffect } from 'react';
import { Project } from '../types';
import { ArrowLeft, X, ExternalLink, Check } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project details`}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/90 backdrop-blur-xl transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog with Pinned Header & Scrollable Content */}
      <div className="relative w-full max-w-3xl max-h-[92vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col">

        {/* Pinned Top Header Bar with Clear "Back to Projects" Button */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800 bg-slate-950/95 shrink-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back to main site projects"
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-md shadow-amber-400/20 transition-all active:scale-95 cursor-pointer shrink-0"
          >
            <ArrowLeft size={16} strokeWidth={2.5} />
            <span>Back to Projects</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 truncate">
            <span className="text-amber-400 font-semibold">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
            {project.client && (
              <>
                <span aria-hidden="true">·</span>
                <span className="truncate max-w-[180px]">{project.client}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-200 hover:text-white rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-colors cursor-pointer shrink-0"
          >
            <X size={16} />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto">
          {/* Modal Image Frame */}
          <div className="relative aspect-video w-full overflow-hidden bg-slate-950 border-b border-slate-800">
            <img
              src={project.image}
              alt={project.title}
              decoding="async"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Modal Content */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex sm:hidden items-center gap-2 text-xs text-slate-400 mb-2">
                <span className="text-amber-400 font-semibold">{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {project.title}
              </h2>
              <p className="font-editorial italic text-base sm:text-lg font-medium text-amber-300/95 mt-1">
                {project.subtitle}
              </p>
            </div>

            {/* Description */}
            <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
              <p>{project.longDescription || project.description}</p>
            </div>

            {/* Key Metric Highlight */}
            {project.highlights && (
              <div className="p-4 rounded-xl bg-amber-400/10 border border-amber-400/20 text-xs text-amber-200">
                <strong className="text-amber-400 font-semibold uppercase tracking-wider block mb-1">
                  Project Result / Impact:
                </strong>
                {project.highlights}
              </div>
            )}

            {/* Key Features */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Key Architecture &amp; Features:
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check size={14} className="text-amber-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-2 text-xs text-slate-400">
              <span className="font-semibold text-slate-300">Technologies:</span>
              {project.tags.map((tag, i) => (
                <span key={tag} className="font-mono text-slate-400">
                  {tag}{i < project.tags.length - 1 ? ' ·' : ''}
                </span>
              ))}
            </div>

            {/* Footer Action Row */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-colors cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>Back to Main Site</span>
              </button>

              {project.link && project.link !== '#' && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors shadow-md shadow-amber-400/20"
                >
                  <span>Visit Live Platform</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
