import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { PORTFOLIO_OWNER, PROFESSIONAL_PROFILES } from '../data/portfolio';

export default function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_OWNER.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please complete your name, email address, and project note.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrorMsg('');
    setSubmitted(false);
  };

  return (
    <footer
      id="contact"
      className="bg-white pt-20 pb-12 transition-colors duration-150 dark:bg-[#111114] lg:pt-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Outreach & Professional Profiles */}
          <div className="lg:col-span-6">
            <p className="font-serif text-sm italic text-[#52525B] dark:text-[#A1A1AA]">
              Contact &amp; Profiles
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#09090B] dark:text-[#FAFAFA] sm:text-4xl">
              Let’s build something{' '}
              <span className="font-serif font-normal italic text-[#2563EB] dark:text-[#60A5FA]">
                durable together.
              </span>
            </h2>
            <p className="mt-4 max-w-[52ch] text-[0.9375rem] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              Available for staff engineering roles, architectural advisory, and
              selected product collaborations.
            </p>

            {/* Direct Email Action */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PORTFOLIO_OWNER.email}`}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-2 font-mono text-sm text-[#09090B] transition-colors hover:border-[#09090B] dark:border-[#27272A] dark:bg-[#141417] dark:text-[#FAFAFA] dark:hover:border-[#52525B]"
              >
                {PORTFOLIO_OWNER.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-4 py-2 text-sm font-medium text-[#09090B] transition-colors duration-150 hover:border-[#09090B] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA] dark:hover:border-[#52525B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#52525B] dark:text-[#A1A1AA]" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>

            {/* Professional Profiles List */}
            <div className="mt-10 border-t border-[#E4E4E7] dark:border-[#27272A]">
              <div className="divide-y divide-[#E4E4E7] dark:divide-[#27272A]">
                {PROFESSIONAL_PROFILES.map((profile) => {
                  const isExternal = profile.href.startsWith('http');
                  return (
                    <a
                      key={profile.label}
                      href={profile.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="group flex items-start justify-between gap-4 py-4 transition-colors duration-150"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#09090B] group-hover:text-[#2563EB] dark:text-[#FAFAFA] dark:group-hover:text-[#60A5FA]">
                          <span>{profile.label}</span>
                          <span className="font-mono text-xs font-normal text-[#52525B] dark:text-[#A1A1AA]">
                            {profile.handle}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                          {profile.description}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#52525B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB] dark:text-[#A1A1AA] dark:group-hover:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Clean Interactive Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-6 transition-colors duration-150 dark:border-[#27272A] dark:bg-[#141417] sm:p-8">
              <h3 className="font-display text-xl font-semibold tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
                Send a Note
              </h3>
              <p className="mt-1.5 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                Share context about your team, timeline, or engineering problem.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-xl border border-[#E4E4E7] bg-white p-6 dark:border-[#27272A] dark:bg-[#18181B]">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                    <Check className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                    <span>Message Prepared for {PORTFOLIO_OWNER.name}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    Thank you, {name}. Your inquiry has been recorded—or open your mail
                    client directly to send immediately to{' '}
                    <a
                      href={`mailto:${PORTFOLIO_OWNER.email}?subject=${encodeURIComponent(
                        `Portfolio Inquiry from ${name}`
                      )}&body=${encodeURIComponent(`${message}\n\nReply to: ${email}`)}`}
                      className="font-medium text-[#2563EB] underline underline-offset-4 dark:text-[#60A5FA]"
                    >
                      {PORTFOLIO_OWNER.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-5 inline-flex min-h-[40px] items-center rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-2 text-xs font-medium text-[#09090B] transition-colors hover:border-[#09090B] cursor-pointer dark:border-[#27272A] dark:bg-[#141417] dark:text-[#FAFAFA] dark:hover:border-[#52525B]"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#09090B] dark:text-[#FAFAFA]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Adaeze Okafor"
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#E4E4E7] bg-white px-3.5 py-2.5 text-sm text-[#09090B] placeholder:text-[#A1A1AA] focus:border-[#2563EB] focus:outline-none dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#FAFAFA] dark:placeholder:text-[#52525B] dark:focus:border-[#60A5FA]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#09090B] dark:text-[#FAFAFA]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="adaeze@company.com"
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#E4E4E7] bg-white px-3.5 py-2.5 text-sm text-[#09090B] placeholder:text-[#A1A1AA] focus:border-[#2563EB] focus:outline-none dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#FAFAFA] dark:placeholder:text-[#52525B] dark:focus:border-[#60A5FA]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#09090B] dark:text-[#FAFAFA]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe what you are building or exploring..."
                      className="mt-1.5 block w-full resize-y rounded-lg border border-[#E4E4E7] bg-white px-3.5 py-2.5 text-sm text-[#09090B] placeholder:text-[#A1A1AA] focus:border-[#2563EB] focus:outline-none dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#FAFAFA] dark:placeholder:text-[#52525B] dark:focus:border-[#60A5FA]"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-[#E11D48] dark:text-[#FB7185]">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#09090B] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563EB] cursor-pointer dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-[#2563EB] dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Quiet Editorial Footer Bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-[#E4E4E7] pt-8 text-xs text-[#52525B] dark:border-[#27272A] dark:text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} {PORTFOLIO_OWNER.name}. Built with care in{' '}
            {PORTFOLIO_OWNER.location}.
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#top" className="transition-colors hover:text-[#09090B] dark:hover:text-[#FAFAFA]">
              Back to Top
            </a>
            <a href="#projects" className="transition-colors hover:text-[#09090B] dark:hover:text-[#FAFAFA]">
              Projects
            </a>
            <a href="#biography" className="transition-colors hover:text-[#09090B] dark:hover:text-[#FAFAFA]">
              Biography
            </a>
            <a href="#skills" className="transition-colors hover:text-[#09090B] dark:hover:text-[#FAFAFA]">
              Skills
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
