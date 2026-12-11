import React, { useState, lazy, Suspense } from 'react';
import { Project } from '../types';
import { projectsData } from '../data/projects';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

const ProjectModal = lazy(() =>
  import('./ProjectModal').then((mod) => ({ default: mod.ProjectModal }))
);

export const ProjectsSection: React.FC = () => {
  const [projects] = useState<Project[]>(projectsData);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <p className="text-xs uppercase font-mono tracking-widest text-amber-400">04. SELECTED PROJECTS</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
              Featured Engineering &amp;{' '}
              <span className="font-editorial italic font-semibold text-amber-300 text-[1.08em]">
                Digital Works
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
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

        {/* Clean Headline-First Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const hasLiveUrl = Boolean(project.link && project.link !== '#');

            return (
              <div
                key={project.id}
                onClick={() => setActiveModalProject(project)}
                className="group cursor-pointer rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 hover:bg-slate-900 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    {hasLiveUrl ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Visit ${project.title} live website`}
                        title={`Visit ${project.title} live site`}
                        className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold shadow-lg transition-transform hover:scale-105"
                      >
                        <span>Visit Live Site</span>
                        <ExternalLink size={14} />
                      </a>
                    ) : (
                      <div className="absolute top-4 right-4 p-2 rounded-xl bg-slate-950/70 backdrop-blur-md text-white border border-slate-700/60 group-hover:bg-amber-400 group-hover:text-slate-950 group-hover:border-amber-400 transition-colors">
                        <ArrowUpRight size={16} />
                      </div>
                    )}
                  </div>

                  {/* Headline-First Card Body */}
                  <div className="p-6 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="text-amber-400 font-medium">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                      {project.client && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="truncate max-w-[180px]">{project.client}</span>
                        </>
                      )}
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3 text-xs text-slate-400">
                  <span className="font-mono text-[11px] text-slate-400 truncate">
                    {project.tags.slice(0, 2).join(' · ')}
                  </span>

                  <div className="flex items-center gap-4 shrink-0">
                    {hasLiveUrl && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-amber-400 transition-colors whitespace-nowrap"
                      >
                        <span>Open Site</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                    <span className="text-xs font-semibold text-amber-400 group-hover:translate-x-1 transition-transform whitespace-nowrap">
                      Details →
                    </span>
                  </div>
                </div>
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
