import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_OWNER } from '../data/portfolio';

interface IntroSplashProps {
  onEnter: () => void;
  onJumpToProjects: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function IntroSplash({ onEnter, onJumpToProjects }: IntroSplashProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        onEnter();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onEnter]);

  return (
    <motion.div
      key="intro-splash"
      initial={{ opacity: 0, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{
        y: '-100%',
        transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex min-h-screen flex-col justify-between overflow-y-auto bg-[#06070D] px-6 py-8 text-[#FAFAFA] will-change-transform lg:px-12 lg:py-10"
      aria-label="Portfolio introduction"
    >
      {/* Subtle animated radial cobalt glow harmonized with the FA logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <motion.div
          animate={{ scale: [1, 1.09, 1], opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563EB]/22 blur-[125px]"
        />
      </div>

      {/* Top minimal editorial line */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
        transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        className="relative z-10 mx-auto flex w-full max-w-[1200px] items-center justify-between text-xs text-[#A1A1AA]"
      >
        <span className="font-medium text-[#FAFAFA]">{PORTFOLIO_OWNER.name}</span>
        <span>{PORTFOLIO_OWNER.location}</span>
      </motion.div>

      {/* Center focal anchor: Logo + Editorial Intro */}
      <motion.div
        exit={{ opacity: 0, y: -28, scale: 0.97, transition: { duration: 0.32, ease: 'easeIn' } }}
        className="relative z-10 mx-auto my-auto flex w-full max-w-2xl flex-col items-center py-12 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.86, filter: 'blur(8px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="h-32 w-32 overflow-hidden rounded-2xl border border-white/15 bg-[#09090B] shadow-2xl sm:h-40 sm:w-40"
        >
          <img
            src={PORTFOLIO_OWNER.logoImage}
            alt="Animasaun Farouk FA monogram logo"
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Sweeping architectural hairline */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT_EXPO }}
          className="mt-7 h-px w-24 origin-center bg-gradient-to-r from-transparent via-[#60A5FA]/70 to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT_EXPO }}
          className="mt-5 text-xs font-medium tracking-wide text-[#A1A1AA] sm:text-sm"
        >
          <span>Full-Stack Software Developer</span>
          <span className="mx-2 text-[#52525B]" aria-hidden="true">
            ·
          </span>
          <span>UI Designer</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.65, delay: 0.28, ease: EASE_OUT_EXPO }}
          className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.08]"
        >
          Crafting resilient software &amp;{' '}
          <span className="font-serif font-normal italic text-[#60A5FA]">
            quietly refined interfaces.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36, ease: EASE_OUT_EXPO }}
          className="mt-5 max-w-[50ch] text-sm leading-relaxed text-[#A1A1AA] sm:text-base"
        >
          Explore selected engineering work, interface design systems, and 3–4 years of
          production software craft by {PORTFOLIO_OWNER.name}.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.44, ease: EASE_OUT_EXPO }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={onEnter}
            autoFocus
            className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#09090B] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#2563EB] hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
          >
            <span>Enter Portfolio</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onJumpToProjects}
            className="inline-flex min-h-[46px] items-center rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-[#E4E4E7] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
          >
            Jump to Selected Works
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom quiet profile bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        transition={{ duration: 0.55, delay: 0.5, ease: EASE_OUT_EXPO }}
        className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#A1A1AA]"
      >
        <span>{PORTFOLIO_OWNER.email}</span>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/animasaunfarouk0-prog"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/farouk-animasaun-80960b306/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            LinkedIn
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
