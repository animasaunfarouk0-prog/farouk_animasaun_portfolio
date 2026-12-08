import { motion } from 'motion/react';
import { SKILL_GROUPS } from '../data/portfolio';

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-[#E4E4E7] py-20 transition-colors duration-150 dark:border-[#27272A] lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-[#E4E4E7] pb-8 dark:border-[#27272A] md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-serif text-sm italic text-[#52525B] dark:text-[#A1A1AA]">
              Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#09090B] dark:text-[#FAFAFA] sm:text-4xl">
              Technical stack &amp;{' '}
              <span className="font-serif font-normal italic text-[#2563EB] dark:text-[#60A5FA]">
                UI design craft.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            Tools and architectural practices refined across production web platforms,
            interface design systems, and distributed services.
          </p>
        </div>

        {/* Clean 4-column unboxed matrix with hairline separators */}
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.32,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col"
            >
              <div className="border-b border-[#09090B] pb-3 dark:border-[#FAFAFA]">
                <h3 className="font-display text-base font-semibold tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
                  <span className="mr-2 font-mono text-xs font-normal text-[#2563EB] tabular-nums dark:text-[#60A5FA]">
                    {group.index}
                  </span>
                  {group.title}
                </h3>
              </div>

              <ul className="divide-y divide-[#E4E4E7] dark:divide-[#27272A]">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="rounded-md px-2 py-3.5 transition-colors duration-150 hover:bg-white dark:hover:bg-[#141417]"
                  >
                    <div className="text-sm font-medium text-[#09090B] dark:text-[#FAFAFA]">
                      {skill.name}
                    </div>
                    <div className="mt-0.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {skill.context}
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
