import { useEffect, useState } from 'react';
import { Check, Copy, Printer, X } from 'lucide-react';
import { BIOGRAPHY, EXPERIENCE, PORTFOLIO_OWNER, PROJECTS, SKILL_GROUPS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyPlainText = async () => {
    const plainText = [
      `${PORTFOLIO_OWNER.name} — ${PORTFOLIO_OWNER.title}`,
      `${PORTFOLIO_OWNER.location} · ${PORTFOLIO_OWNER.email}`,
      '',
      'EXPERIENCE',
      ...EXPERIENCE.map(
        (item) => `${item.period} | ${item.role}, ${item.company} — ${item.description}`
      ),
      '',
      'EDUCATION',
      `${BIOGRAPHY.education.period} | ${BIOGRAPHY.education.degree}, ${BIOGRAPHY.education.institution}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/65 p-4 backdrop-blur-xs dark:bg-black/80 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E4E4E7] bg-white shadow-2xl dark:border-[#27272A] dark:bg-[#111114]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="no-print sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] bg-white/95 px-6 py-4 backdrop-blur-sm dark:border-[#27272A] dark:bg-[#111114]/95 sm:px-8">
          <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
            Curriculum Vitae · 2026
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyPlainText}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-white px-3 py-1.5 text-xs font-medium text-[#09090B] transition-colors hover:border-[#09090B] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#27272A] dark:bg-[#141417] dark:text-[#FAFAFA] dark:hover:border-[#52525B]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>Copied Text</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#52525B] dark:text-[#A1A1AA]" aria-hidden="true" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#09090B] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-[#2563EB] dark:hover:text-white"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close curriculum vitae"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#09090B] transition-colors hover:border-[#09090B] cursor-pointer dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA] dark:hover:border-[#52525B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 sm:p-10">
          <div className="border-b border-[#09090B] pb-6 dark:border-[#FAFAFA]">
            <h2
              id="resume-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-[#09090B] dark:text-[#FAFAFA] sm:text-3xl"
            >
              {PORTFOLIO_OWNER.name}
            </h2>
            <p className="mt-1 text-sm text-[#52525B] dark:text-[#A1A1AA]">
              <span>{PORTFOLIO_OWNER.title}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{PORTFOLIO_OWNER.location}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{PORTFOLIO_OWNER.email}</span>
            </p>
          </div>

          <div className="mt-6">
            <h3 className="font-display text-xs font-semibold tracking-wide text-[#52525B] dark:text-[#A1A1AA]">
              Profile Summary
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#09090B] dark:text-[#E4E4E7]">
              {BIOGRAPHY.paragraphs[0]}
            </p>
          </div>

          <div className="mt-8">
            <h3 className="border-b border-[#E4E4E7] pb-2 font-display text-xs font-semibold tracking-wide text-[#52525B] dark:border-[#27272A] dark:text-[#A1A1AA]">
              Experience
            </h3>
            <div className="divide-y divide-[#E4E4E7] dark:divide-[#27272A]">
              {EXPERIENCE.map((item) => (
                <div key={item.company} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-display text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                      {item.role} · {item.company}
                    </div>
                    <div className="font-mono text-xs text-[#52525B] tabular-nums dark:text-[#A1A1AA]">
                      {item.period}
                    </div>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h3 className="border-b border-[#E4E4E7] pb-2 font-display text-xs font-semibold tracking-wide text-[#52525B] dark:border-[#27272A] dark:text-[#A1A1AA]">
              Selected Projects
            </h3>
            <div className="mt-3 space-y-3">
              {PROJECTS.map((project) => (
                <div key={project.id} className="text-xs leading-relaxed">
                  <span className="font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                    {project.title}
                  </span>
                  <span className="mx-1.5 text-[#A1A1AA] dark:text-[#52525B]">·</span>
                  <span className="font-mono text-[#52525B] tabular-nums dark:text-[#A1A1AA]">
                    {project.year}
                  </span>
                  <span className="mx-1.5 text-[#A1A1AA] dark:text-[#52525B]">—</span>
                  <span className="text-[#52525B] dark:text-[#A1A1AA]">{project.summary}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E4E4E7] pt-6 dark:border-[#27272A] sm:grid-cols-2">
            <div>
              <h3 className="font-display text-xs font-semibold tracking-wide text-[#52525B] dark:text-[#A1A1AA]">
                Education
              </h3>
              <p className="mt-2 text-sm font-medium text-[#09090B] dark:text-[#FAFAFA]">
                {BIOGRAPHY.education.degree}
              </p>
              <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                {BIOGRAPHY.education.institution} · {BIOGRAPHY.education.period}
              </p>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold tracking-wide text-[#52525B] dark:text-[#A1A1AA]">
                Core Technical Stack
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {SKILL_GROUPS.flatMap((g) => g.items.slice(0, 3).map((s) => s.name)).join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
