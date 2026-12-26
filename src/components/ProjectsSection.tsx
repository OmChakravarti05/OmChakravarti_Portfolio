import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ProjectFilter, ProjectItem } from '../types/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

const FILTERS: ProjectFilter[] = ['All', 'Featured', 'GenAI & ML', 'Analytics & BI'];

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredFeatured = useMemo(
    () =>
      PROJECTS.filter(
        (p) => p.featured && (filter === 'All' || p.filterGroups.includes(filter))
      ),
    [filter]
  );

  const filteredAdditional = useMemo(
    () =>
      PROJECTS.filter(
        (p) => !p.featured && (filter === 'All' || p.filterGroups.includes(filter))
      ),
    [filter]
  );

  return (
    <section
      id="projects"
      className="relative w-full bg-[#080808] py-24 md:py-32 text-white"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        {/* Section Header matching video 00:30 */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#EE0F29]">
              Portfolio Projects
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-black leading-[1.02] tracking-[-0.03em] text-white">
              Selected Works
            </h2>
            <p className="mt-3 max-w-[480px] text-sm text-white/60">
              A curated showcase of predictive modeling, local-first RAG engineering, and
              interactive analytics systems.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <p className="font-display text-sm italic text-white/55">
              Turning data into decisions.
            </p>

            {/* Interactive Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter projects"
              className="flex flex-wrap items-center gap-2"
            >
            {FILTERS.map((item) => {
              const isActive = filter === item;
              return (
                <button
                  key={item}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setFilter(item)}
                  className={`min-h-[40px] rounded-full px-5 py-2 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isActive
                      ? 'bg-[#EE0F29] text-white'
                      : 'bg-white/[0.06] text-white/70 hover:bg-white/[0.12] hover:text-white'
                  }`}
                >
                  {item}
                </button>
              );
            })}
            </div>
          </div>
        </div>

        {/* Primary 3-Column Dark Grayscale Showcase Cards (matching frame_17) */}
        {filteredFeatured.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {filteredFeatured.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                onClick={() => setActiveProject(project)}
                className="group flex flex-col overflow-hidden rounded-[22px] bg-[#121315] border border-white/[0.08] transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 cursor-pointer"
              >
                {/* Grayscale Visual Artwork Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <ProjectArtwork type={project.artworkType} />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/35"
                  />
                  {/* Quiet unboxed discipline label */}
                  <div className="absolute inset-x-5 top-4 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/90">
                      {project.categoryLabel}
                    </span>
                    {project.status === 'In Development' && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF5D6F]">
                        In Development
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-2xl font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-[#FF475B]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-white/68">
                    {project.shortDescription}
                  </p>

                  {/* Real Project Metrics (Tabular Mono) */}
                  {project.metrics && (
                    <div className="mt-6 grid grid-cols-3 gap-3 border-y border-white/10 py-4">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p className="font-mono text-sm font-semibold text-white tabular-nums">
                            {metric.value}
                          </p>
                          <p className="mt-0.5 text-[11px] text-white/50">{metric.label}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Unboxed Tech Stack Line */}
                  <p className="mt-5 font-mono text-[11px] leading-relaxed text-white/55">
                    {project.stack.join(' · ')}
                  </p>

                  {/* Bottom Action Row */}
                  <div className="mt-auto pt-6 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-colors group-hover:text-[#EE0F29]">
                      Inspect Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs text-white/60 transition-colors hover:text-white"
                        aria-label={`View GitHub profile for ${project.title}`}
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Additional Projects Grid */}
        {filteredAdditional.length > 0 && (
          <div className="mt-16 border-t border-white/10 pt-14">
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                  Additional Work
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                  Applied Analytics &amp; ML Case Studies
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 [perspective:1200px]">
              {filteredAdditional.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, rotateY: -90, scale: 0.94 }}
                  whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -4 }}
                  style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
                  onClick={() => setActiveProject(project)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111214] transition-colors duration-200 hover:border-white/25 cursor-pointer"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <ProjectArtwork type={project.artworkType} />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/30"
                    />
                    <span className="absolute left-4 top-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85">
                      {project.categoryLabel}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h4 className="font-display text-lg font-bold leading-snug text-white group-hover:text-[#FF475B] transition-colors">
                      {project.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-white/62">
                      {project.shortDescription}
                    </p>
                    <p className="mt-auto pt-4 font-mono text-[11px] text-white/48">
                      {project.stack.join(' · ')}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 md:p-8 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto rounded-[24px] border border-white/15 bg-[#111214] text-white shadow-2xl"
            >
              {/* Artwork banner */}
              <div className="relative h-48 sm:h-60 w-full overflow-hidden">
                <ProjectArtwork type={activeProject.artworkType} />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111214] via-[#111214]/40 to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-[#EE0F29] cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="px-6 pb-8 pt-2 sm:px-9 sm:pb-10">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.16em] text-white/60">
                  <span>{activeProject.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      activeProject.status === 'In Development'
                        ? 'text-[#FF5D6F]'
                        : 'text-white/80'
                    }
                  >
                    {activeProject.status}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
                >
                  {activeProject.title}
                </h3>

                <p className="mt-4 text-[15px] leading-relaxed text-white/80">
                  {activeProject.fullDescription}
                </p>

                {activeProject.architectureNote && (
                  <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs leading-relaxed text-white/75">
                    <strong className="text-white">Architecture Note:</strong>{' '}
                    {activeProject.architectureNote}
                  </p>
                )}

                {activeProject.metrics && (
                  <div className="mt-6 grid grid-cols-1 gap-4 border-y border-white/10 py-5 sm:grid-cols-3">
                    {activeProject.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="font-mono text-xs uppercase tracking-wider text-white/50">
                          {m.label}
                        </p>
                        <p className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
                          {m.value}
                        </p>
                        {m.detail && <p className="text-xs text-white/55">{m.detail}</p>}
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-6">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/50">
                    Key Technical Details
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-white/82">
                    {activeProject.highlights.map((h, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EE0F29]"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-white/10 pt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-mono text-xs text-white/60">
                    {activeProject.stack.join(' · ')}
                  </p>

                  {activeProject.githubUrl ? (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#EE0F29] px-6 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#ff223b]"
                    >
                      <Github className="h-4 w-4" />
                      {activeProject.githubLabel ?? 'View GitHub Profile'}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs text-white/45">
                      Repository link not published yet
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
