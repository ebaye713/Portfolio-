import React, { useState, lazy, Suspense } from 'react';
import { Project } from '../types';
import { projectsData } from '../data/projects';
import { ArrowUpRight, ChevronDown, ExternalLink } from 'lucide-react';

const ProjectModal = lazy(() =>
  import('./ProjectModal').then((mod) => ({ default: mod.ProjectModal }))
);

export const ProjectsSection: React.FC = () => {
  const [projects] = useState<Project[]>(projectsData);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeAccordionIdx, setActiveAccordionIdx] = useState<number>(0);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All', 'Web Development', 'Robotics & Hardware', 'Digital Branding'];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 border-t border-slate-900 bg-slate-950/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Headline-Only Section Header + Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <p className="text-xs uppercase font-mono tracking-widest text-amber-400">
              04. SELECTED PROJECTS
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
              Featured Engineering &amp;{' '}
              <span className="font-editorial italic font-semibold text-amber-300 text-[1.08em]">
                Digital Works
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
                  setActiveAccordionIdx(0);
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

        {/* Single Vertical Image Accordion (No Duplicate Archive List) */}
        <div className="flex flex-col gap-3">
          {filteredProjects.map((project, idx) => {
            const isExpanded = activeAccordionIdx === idx;
            const hasLiveUrl = Boolean(project.link && project.link !== '#');
            const numLabel = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;

            return (
              <div
                key={project.id}
                onMouseEnter={() => setActiveAccordionIdx(idx)}
                onClick={() => {
                  if (isExpanded) {
                    setActiveModalProject(project);
                  } else {
                    setActiveAccordionIdx(idx);
                  }
                }}
                className={`group relative w-full overflow-hidden rounded-2xl border cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isExpanded
                    ? 'h-[340px] sm:h-[420px] border-amber-400/55 shadow-2xl shadow-black/50 bg-slate-900'
                    : 'h-[76px] sm:h-[84px] border-slate-800/90 hover:border-slate-700 bg-slate-900/65'
                }`}
              >
                {/* Background Project Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                    isExpanded
                      ? 'scale-100 opacity-100'
                      : 'scale-105 opacity-20 group-hover:opacity-35'
                  }`}
                  referrerPolicy="no-referrer"
                />

                {/* Contrast Scrim */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isExpanded
                      ? 'bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/20'
                      : 'bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-950/70'
                  }`}
                />

                {/* Collapsed Row Header */}
                {!isExpanded && (
                  <div className="relative z-10 h-full px-5 sm:px-7 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                      <span className="font-mono text-xs font-semibold text-amber-400 shrink-0">
                        {numLabel}
                      </span>
                      <div className="min-w-0 flex flex-col sm:flex-row sm:items-center sm:gap-3">
                        <h3 className="text-base sm:text-lg font-bold text-white truncate group-hover:text-amber-300 transition-colors">
                          {project.title}
                        </h3>
                        <span className="hidden sm:inline text-slate-600" aria-hidden="true">·</span>
                        <span className="text-xs text-slate-400 truncate">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden md:inline font-mono text-xs text-slate-400">
                        {project.year}
                      </span>
                      {hasLiveUrl && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Visit ${project.title} live website`}
                          className="p-2 rounded-lg bg-slate-800/90 hover:bg-amber-400 text-slate-300 hover:text-slate-950 border border-slate-700 hover:border-amber-400 transition-colors"
                          title="Visit Live Site"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                      <ChevronDown size={18} className="text-slate-400 group-hover:text-amber-400 transition-colors" />
                    </div>
                  </div>
                )}

                {/* Expanded Panel Showcase */}
                {isExpanded && (
                  <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between">
                    {/* Top Row */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs text-slate-200 bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-slate-800">
                        <span className="font-mono font-semibold text-amber-400">{numLabel}</span>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span className="font-mono text-slate-300">{project.year}</span>
                      </div>

                      {hasLiveUrl && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold shadow-lg transition-transform hover:scale-105"
                        >
                          <span>Visit Live Site</span>
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>

                    {/* Bottom Row: Headline + Tech Tags + Details Action */}
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div className="space-y-1.5 max-w-2xl">
                        <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                          {project.title}
                        </h3>
                        <p className="font-editorial italic text-sm sm:text-lg text-amber-200 line-clamp-1">
                          {project.subtitle}
                        </p>
                        <p className="font-mono text-[11px] text-slate-300 pt-0.5">
                          {project.tags.slice(0, 3).join(' · ')}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveModalProject(project);
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/95 hover:bg-amber-400 text-white hover:text-slate-950 text-xs font-bold border border-slate-700 hover:border-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-lg"
                      >
                        <span>View Details</span>
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Modal Deep Dive (lazy loaded only when opened) */}
        {activeModalProject && (
          <Suspense fallback={null}>
            <ProjectModal
              project={activeModalProject}
              onClose={() => setActiveModalProject(null)}
            />
          </Suspense>
        )}

      </div>
    </section>
  );
};
