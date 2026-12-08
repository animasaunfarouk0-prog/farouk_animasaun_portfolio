import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolio';
import ProjectMedia from './ProjectMedia';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'UI Design'];

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="border-b border-[#E4E4E7] py-20 transition-colors duration-150 dark:border-[#27272A] lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Section Header + Functional Filter Controls */}
        <div className="flex flex-col gap-6 border-b border-[#E4E4E7] pb-8 dark:border-[#27272A] md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-serif text-sm italic text-[#52525B] dark:text-[#A1A1AA]">
              Selected Works
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#09090B] dark:text-[#FAFAFA] sm:text-4xl">
              Engineering systems &amp; interfaces built for clarity.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-[#E4E4E7] bg-[#F4F4F5] p-1 dark:border-[#27272A] dark:bg-[#141417] md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isSelected
                      ? 'bg-white text-[#09090B] shadow-xs dark:bg-[#27272A] dark:text-[#FAFAFA]'
                      : 'text-[#52525B] hover:text-[#09090B] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {filteredProjects.map((project, index) => {
            const spanClass =
              activeCategory === 'All'
                ? project.colSpanClass
                : filteredProjects.length === 1
                  ? 'lg:col-span-12'
                  : filteredProjects.length === 3
                    ? index === 0
                      ? 'lg:col-span-7'
                      : index === 1
                        ? 'lg:col-span-5'
                        : 'lg:col-span-12'
                    : index === 0
                      ? 'lg:col-span-7'
                      : 'lg:col-span-5';

            const isFullWidthRow = spanClass === 'lg:col-span-12';
            const projectIndexLabel = String(index + 1).padStart(2, '0');

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#09090B]/40 hover:shadow-lg dark:border-[#27272A] dark:bg-[#111114] dark:hover:border-[#52525B] ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                  className={`flex h-full flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isFullWidthRow ? 'lg:flex-row lg:items-stretch' : ''
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      isFullWidthRow
                        ? 'aspect-[4/3] w-full border-b border-[#E4E4E7] dark:border-[#27272A] lg:w-5/12 lg:aspect-auto lg:border-r lg:border-b-0'
                        : `w-full border-b border-[#E4E4E7] dark:border-[#27272A] ${
                            activeCategory === 'All' ? project.aspectClass : 'aspect-[16/10]'
                          }`
                    }`}
                  >
                    <ProjectMedia
                      src={project.image}
                      alt={project.imageAlt}
                      title={project.title}
                      projectId={project.id}
                      className="h-full w-full"
                    />

                    {/* Subtle hover scrim reveal */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/70 via-black/15 to-transparent p-6 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <span className="font-mono text-xs font-medium text-white/90 tabular-nums">
                        Case Study {projectIndexLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-white">
                        <span>Inspect Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                      isFullWidthRow ? 'lg:w-7/12' : ''
                    }`}
                  >
                    <div>
                      {/* Clean unboxed metadata with typographic separators */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                        <span className="font-mono font-medium text-[#2563EB] tabular-nums dark:text-[#60A5FA]">
                          {projectIndexLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.role}</span>
                      </div>

                      <div className="mt-3 flex items-start justify-between gap-4">
                        <h3 className="font-display text-xl font-semibold tracking-tight text-[#09090B] transition-colors duration-150 group-hover:text-[#2563EB] dark:text-[#FAFAFA] dark:group-hover:text-[#60A5FA] sm:text-2xl">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="mt-1 h-5 w-5 shrink-0 text-[#52525B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB] dark:text-[#A1A1AA] dark:group-hover:text-[#60A5FA]"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA] sm:text-[0.9375rem]">
                        {project.summary}
                      </p>
                    </div>

                    {/* Clean unboxed tech stack & primary outcome */}
                    <div className="mt-6 flex flex-col gap-3 border-t border-[#F4F4F5] pt-4 dark:border-[#27272A] sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                        {project.stack.join(' · ')}
                      </p>
                      <span className="font-mono text-xs font-medium text-[#09090B] tabular-nums whitespace-nowrap shrink-0 dark:text-[#FAFAFA]">
                        {project.outcomes[0].value} {project.outcomes[0].label}
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
