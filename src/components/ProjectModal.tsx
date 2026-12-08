import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ProjectItem } from '../data/portfolio';
import ProjectMedia from './ProjectMedia';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export default function ProjectModal({ project, onClose, onNavigate }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/70 p-4 backdrop-blur-xs dark:bg-black/80 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E4E4E7] bg-white shadow-2xl dark:border-[#27272A] dark:bg-[#111114]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* High-contrast modal header bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#E4E4E7] bg-white/95 px-6 py-4 backdrop-blur-sm dark:border-[#27272A] dark:bg-[#111114]/95 sm:px-8">
              <div className="flex items-center gap-2 truncate text-xs text-[#52525B] dark:text-[#A1A1AA]">
                <span className="font-mono tabular-nums">{project.year}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.role}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  aria-label="Previous project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#09090B] transition-colors hover:border-[#09090B] hover:bg-[#F4F4F5] cursor-pointer dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA] dark:hover:border-[#52525B] dark:hover:bg-[#27272A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  aria-label="Next project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#09090B] transition-colors hover:border-[#09090B] hover:bg-[#F4F4F5] cursor-pointer dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA] dark:hover:border-[#52525B] dark:hover:bg-[#27272A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project case study"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#09090B] transition-colors hover:border-[#09090B] hover:bg-[#F4F4F5] cursor-pointer dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA] dark:hover:border-[#52525B] dark:hover:bg-[#27272A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* High-res project visual */}
            <ProjectMedia
              src={project.image}
              alt={project.imageAlt}
              title={project.title}
              projectId={project.id}
              className="aspect-[16/9] w-full border-b border-[#E4E4E7] dark:border-[#27272A]"
            />

            {/* Case study breakdown */}
            <div className="p-6 sm:p-8 lg:p-10">
              <h2
                id="project-modal-title"
                className="font-display text-2xl font-semibold tracking-tight text-[#09090B] dark:text-[#FAFAFA] sm:text-3xl"
              >
                {project.title}
              </h2>

              <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {project.summary}
              </p>

              {/* Measurable Outcomes */}
              <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#E4E4E7] py-6 dark:border-[#27272A] sm:grid-cols-3">
                {project.outcomes.map((outcome) => (
                  <div key={outcome.label}>
                    <div className="font-display text-2xl font-semibold text-[#09090B] tabular-nums dark:text-[#FAFAFA]">
                      {outcome.value}
                    </div>
                    <div className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                      {outcome.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Challenge & Architecture */}
              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                    Engineering &amp; Design Challenge
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                    Architecture &amp; Execution
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {project.architecture}
                  </p>
                </div>
              </div>

              {/* Tech Stack & Actions */}
              <div className="mt-8 flex flex-col gap-6 border-t border-[#E4E4E7] pt-6 dark:border-[#27272A] sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                    Technology &amp; Craft
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#09090B] dark:text-[#FAFAFA]">
                    {project.stack.join(' · ')}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-4 py-2 text-sm font-medium text-[#09090B] transition-colors hover:border-[#09090B] whitespace-nowrap shrink-0 dark:border-[#27272A] dark:bg-[#141417] dark:text-[#FAFAFA] dark:hover:border-[#52525B]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>Source Code</span>
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#09090B] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap shrink-0 dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-[#2563EB] dark:hover:text-white"
                  >
                    <span>Explore Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
