import { FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { BIOGRAPHY, EXPERIENCE } from '../data/portfolio';

interface BiographySectionProps {
  onOpenResume: () => void;
}

export default function BiographySection({ onOpenResume }: BiographySectionProps) {
  return (
    <section
      id="biography"
      className="border-b border-[#27272A] bg-[#09090B] py-20 text-[#FAFAFA] transition-colors duration-150 dark:bg-[#111114] lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Narrative Biography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-serif text-sm italic text-[#A1A1AA]">Biography</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#FAFAFA] sm:text-4xl">
              Craft grounded in{' '}
              <span className="font-serif font-normal italic text-[#60A5FA]">
                systems thinking.
              </span>
            </h2>

            <blockquote className="mt-6 font-serif text-xl leading-snug italic text-[#FAFAFA]">
              “{BIOGRAPHY.leadQuote}”
            </blockquote>

            <div className="mt-6 space-y-4 text-[0.9375rem] leading-[1.7] text-[#A1A1AA]">
              {BIOGRAPHY.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Education */}
            <div className="mt-8 border-t border-[#27272A] pt-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-sm font-semibold text-[#FAFAFA]">
                  Education
                </h3>
                <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                  {BIOGRAPHY.education.period}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-[#FAFAFA]">
                {BIOGRAPHY.education.degree}
              </p>
              <p className="mt-0.5 text-sm text-[#A1A1AA]">
                {BIOGRAPHY.education.institution}
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#27272A] bg-[#18181B] px-5 py-2.5 text-sm font-medium text-[#FAFAFA] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#52525B] hover:bg-[#27272A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                <FileText className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                <span>Inspect Full Curriculum Vitae</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Experience Timeline separated by hairline dividers */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-baseline justify-between border-b border-[#27272A] pb-4">
              <h3 className="font-display text-lg font-semibold text-[#FAFAFA]">
                Experience Timeline
              </h3>
              <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                2022 — 2026
              </span>
            </div>

            <div className="divide-y divide-[#27272A]">
              {EXPERIENCE.map((item) => (
                <div
                  key={`${item.company}-${item.period}`}
                  className="grid grid-cols-1 gap-2 rounded-lg px-2 py-6 transition-colors duration-150 hover:bg-white/[0.03] sm:grid-cols-12 sm:gap-6 sm:px-3"
                >
                  <div className="sm:col-span-4">
                    <div className="font-mono text-xs font-medium text-[#60A5FA] tabular-nums">
                      {item.period}
                    </div>
                    <div className="mt-1 text-xs text-[#A1A1AA]">{item.location}</div>
                  </div>

                  <div className="sm:col-span-8">
                    <h4 className="font-display text-base font-semibold text-[#FAFAFA]">
                      {item.role}
                      <span className="mx-2 font-normal text-[#52525B]" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-medium text-[#D4D4D8]">{item.company}</span>
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
