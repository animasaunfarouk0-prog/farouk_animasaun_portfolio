import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const marqueeItems = [
    'selected works',
    'ui design',
    'design systems',
    'full-stack engineering',
    'responsive interfaces',
    'editorial craft',
  ];

  return (
    <section
      id="top"
      className="border-b border-[#E4E4E7] transition-colors duration-150 dark:border-[#27272A]"
    >
      <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-14 lg:px-8 lg:pt-16 lg:pb-16">
        {/* Split-screen hero with matching height right visual */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between py-1 lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]">
                <span>{PORTFOLIO_OWNER.title}</span>
                <span className="mx-2 text-[#A1A1AA] dark:text-[#52525B]" aria-hidden="true">
                  ·
                </span>
                <span>UI Designer</span>
                <span className="mx-2 text-[#A1A1AA] dark:text-[#52525B]" aria-hidden="true">
                  ·
                </span>
                <span>{PORTFOLIO_OWNER.location}</span>
              </p>

              <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-[#09090B] dark:text-[#FAFAFA] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.04]">
                Building resilient software &amp;{' '}
                <span className="font-serif font-normal italic text-[#2563EB] dark:text-[#60A5FA]">
                  thoughtful interfaces.
                </span>
              </h1>

              <p className="mt-6 max-w-[60ch] text-base leading-[1.7] text-[#52525B] dark:text-[#A1A1AA] sm:text-[1.0625rem]">
                {PORTFOLIO_OWNER.lead}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#09090B] px-5 py-2.5 text-sm font-medium text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#2563EB] whitespace-nowrap shrink-0 dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-[#2563EB] dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>View Selected Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-5 py-2.5 text-sm font-medium text-[#09090B] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#09090B] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#27272A] dark:bg-[#141417] dark:text-[#FAFAFA] dark:hover:border-[#52525B] dark:hover:bg-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <FileText className="h-4 w-4 text-[#52525B] dark:text-[#A1A1AA]" aria-hidden="true" />
                <span>Curriculum Vitae</span>
              </button>

              <a
                href="https://github.com/animasaunfarouk0-prog"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 px-2 text-sm font-medium text-[#52525B] underline-offset-4 transition-colors duration-150 hover:text-[#2563EB] hover:underline whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#60A5FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href="https://www.linkedin.com/in/farouk-animasaun-80960b306/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 px-2 text-sm font-medium text-[#52525B] underline-offset-4 transition-colors duration-150 hover:text-[#2563EB] hover:underline whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#60A5FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: framed portrait container with measured bottom scrim caption */}
          <div className="lg:col-span-5">
            <div className="group relative h-full min-h-[360px] max-h-[470px] overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#F4F4F5] dark:border-[#27272A] dark:bg-[#141417] lg:max-h-[490px]">
              {!imgFailed ? (
                <>
                  <img
                    src={PORTFOLIO_OWNER.heroImage}
                    alt={PORTFOLIO_OWNER.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-[1.03] lg:h-full"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="font-display text-base font-semibold tracking-tight">
                      {PORTFOLIO_OWNER.name}
                    </p>
                    <p className="mt-0.5 text-xs text-white/80">
                      Engineering &amp; UI Design · {PORTFOLIO_OWNER.location}
                    </p>
                  </div>
                </>
              ) : (
                <div className="flex h-full min-h-[360px] flex-col justify-end bg-gradient-to-br from-[#F4F4F5] via-[#E4E4E7] to-[#D4D4D8] p-8 dark:from-[#141417] dark:via-[#18181B] dark:to-[#27272A]">
                  <p className="font-serif text-xl italic text-[#09090B] dark:text-[#FAFAFA]">
                    {PORTFOLIO_OWNER.name}
                  </p>
                  <p className="mt-1 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                    {PORTFOLIO_OWNER.title}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column quantitative proof strip with crisp hairline dividers */}
        <div className="mt-12 grid grid-cols-2 border-t border-[#E4E4E7] pt-8 dark:border-[#27272A] sm:grid-cols-4 lg:mt-14">
          {PORTFOLIO_OWNER.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`space-y-1 py-2 sm:py-0 ${
                idx > 0 ? 'sm:border-l sm:border-[#E4E4E7] sm:pl-6 dark:sm:border-[#27272A]' : ''
              } ${idx % 2 === 1 ? 'pl-4 sm:pl-6' : 'pr-4 sm:pr-6'}`}
            >
              <div className="font-display text-2xl font-semibold tracking-tight text-[#09090B] tabular-nums dark:text-[#FAFAFA] sm:text-3xl">
                {metric.value}
              </div>
              <div className="text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA] sm:text-sm">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* High-contrast editorial marquee ribbon */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-[#09090B] bg-[#09090B] py-3.5 text-[#FAFAFA] transition-colors duration-150 dark:border-[#27272A] dark:bg-[#141417]"
      >
        <div className="animate-editorial-marquee flex w-max items-center whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {marqueeItems.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center font-serif text-sm italic text-[#E4E4E7]"
                >
                  <span className="px-5">{item}</span>
                  <span className="text-[#60A5FA]">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
