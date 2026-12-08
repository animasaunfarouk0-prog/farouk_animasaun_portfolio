import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolio';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onContactClick: () => void;
}

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Biography', href: '#biography' },
  { label: 'Skills', href: '#skills' },
  { label: 'Profiles', href: '#contact' },
];

export default function Navbar({ isDark, onToggleTheme, onContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E4E7] bg-[#FAFAFA]/92 backdrop-blur-md transition-colors duration-150 dark:border-[#27272A] dark:bg-[#09090B]/92">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark with Logo Mark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-[#09090B] whitespace-nowrap shrink-0 dark:text-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          <img
            src={PORTFOLIO_OWNER.logoImage}
            alt=""
            aria-hidden="true"
            className="h-7 w-7 rounded-md border border-[#E4E4E7] object-cover dark:border-[#27272A]"
          />
          <span>Animasaun Farouk</span>
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#52525B] underline-offset-4 transition-colors duration-150 hover:text-[#09090B] hover:underline whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action + dark mode toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#09090B] transition-colors duration-150 hover:border-[#09090B] hover:bg-[#F4F4F5] shrink-0 cursor-pointer dark:border-[#27272A] dark:bg-[#141417] dark:text-[#FAFAFA] dark:hover:border-[#52525B] dark:hover:bg-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-[#FAFAFA]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#09090B]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onContactClick}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#09090B] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-[#2563EB] dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            Get in Touch
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#09090B] transition-colors hover:border-[#09090B] md:hidden cursor-pointer dark:border-[#27272A] dark:bg-[#141417] dark:text-[#FAFAFA] dark:hover:border-[#52525B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E4E4E7] bg-white px-6 py-4 md:hidden dark:border-[#27272A] dark:bg-[#111114]">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleMobileNav(link.href);
                }}
                className="flex min-h-[44px] items-center text-base font-medium text-[#09090B] transition-colors hover:text-[#2563EB] dark:text-[#FAFAFA] dark:hover:text-[#60A5FA]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onContactClick();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#09090B] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] cursor-pointer dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-[#2563EB] dark:hover:text-white"
            >
              Get in Touch
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
