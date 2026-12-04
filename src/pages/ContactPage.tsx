import { useEffect, useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

export function ContactPage() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!resumeOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setResumeOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [resumeOpen]);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('shrinidhisbadiger@gmail.com').then(() => {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      });
    }
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin-mobile md:px-page-margin py-8 md:py-20 flex flex-col justify-center gap-8 md:gap-16">
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
        <div className="md:col-span-7 flex flex-col gap-4 md:gap-6">
          <span className="font-mono text-mono-md text-light-primary uppercase tracking-widest">
            05 / Get In Touch
          </span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-charcoal text-balance">
            Let&apos;s start a thoughtful conversation.
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-muted max-w-prose">
            <span className="md:hidden">
              Open to internships, AI/ML and software collaborations, and UI/UX design projects.
            </span>
            <span className="hidden md:inline">
              Open to internships, collaborative software and AI/ML projects, and UI/UX design opportunities in Bengaluru
              and beyond.
            </span>
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 md:gap-4 pt-2">
            <a
              href="mailto:shrinidhisbadiger@gmail.com"
              className="min-h-12 inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3.5 rounded-sm font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                mail
              </span>
              <span>Send an Email</span>
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="min-h-12 inline-flex items-center justify-center gap-2 border border-charcoal text-charcoal px-6 py-3.5 rounded-sm font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                description
              </span>
              <span>Resume (Placeholder)</span>
            </button>
          </div>
        </div>

        {/* Direct Channels Architectural Card */}
        <div className="md:col-span-5 bg-light-secondary text-light-on-secondary rounded-sm p-6 md:p-8 flex flex-col gap-5 md:gap-6">
          <div className="flex items-center justify-between border-b border-muted-olive pb-4">
            <span className="font-mono text-mono-md text-warm-beige uppercase">Direct Channels</span>
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" stroke="#B58A78" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="flex items-start justify-between gap-3 border-b border-muted-olive pb-3 md:pb-4">
            <a href="mailto:shrinidhisbadiger@gmail.com" className="flex flex-col gap-1 group min-w-0">
              <span className="font-mono text-mono-md text-grey-olive uppercase">Email</span>
              <span className="font-body text-body-sm md:text-body-md text-light-on-secondary group-hover:text-dusty-rose transition-colors break-all">
                shrinidhisbadiger@gmail.com
              </span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="shrink-0 px-2.5 py-1.5 rounded-xs border border-muted-olive text-warm-beige font-mono text-mono-sm hover:bg-light-primary transition-colors cursor-pointer"
            >
              {copiedEmail ? 'Copied' : 'Copy'}
            </button>
          </div>

          <a
            href="https://linkedin.com/in/shrinidhi-badiger-b0845a384"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-1 border-b border-muted-olive pb-3 md:pb-4 group"
          >
            <span className="font-mono text-mono-md text-grey-olive uppercase">LinkedIn</span>
            <span className="font-body text-body-sm md:text-body-md text-light-on-secondary group-hover:text-dusty-rose transition-colors break-all">
              linkedin.com/in/shrinidhi-badiger-b0845a384
            </span>
          </a>

          <a
            href="https://github.com/shrinidhi-31"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-1 group"
          >
            <span className="font-mono text-mono-md text-grey-olive uppercase">GitHub</span>
            <span className="font-body text-body-sm md:text-body-md text-light-on-secondary group-hover:text-dusty-rose transition-colors">
              github.com/shrinidhi-31
            </span>
          </a>
        </div>
      </section>

      {/* Printable Resume Preview Modal */}
      {resumeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Curriculum Vitae Summary"
          className="fixed inset-0 z-50 bg-light-secondary/95 text-light-on-secondary flex items-center justify-center p-page-margin-mobile md:p-page-margin overflow-y-auto"
        >
          <div className="max-w-2xl w-full bg-light-surface text-charcoal rounded-sm border border-alabaster-grey p-6 md:p-8 flex flex-col gap-6 my-auto">
            <div className="flex items-start justify-between gap-4 border-b border-alabaster-grey pb-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-md text-light-primary uppercase">
                  Curriculum Vitae — Portfolio Summary
                </span>
                <h2 className="font-display text-headline-lg text-charcoal">Shrinidhi S Badiger</h2>
                <span className="font-body text-body-sm text-on-surface-muted">
                  B.Tech AI &amp; ML · REVA University, Bengaluru · shrinidhisbadiger@gmail.com
                </span>
              </div>
              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-alabaster-grey bg-light-surface-container-low text-charcoal hover:border-charcoal cursor-pointer shrink-0"
                aria-label="Close resume preview"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-light-surface-container-low border border-alabaster-grey rounded-xs p-4 flex flex-col gap-1.5">
                <span className="font-mono text-mono-md text-light-primary uppercase">Selected Projects</span>
                <p className="font-body text-body-sm text-charcoal">
                  RushPass (Smart Mobility), TaskFlow (React + Supabase), MedVerify (Healthcare AI), AI Compliance
                  Engine (SIH), Vaccination Management System (MySQL).
                </p>
              </div>
              <div className="bg-light-surface-container-low border border-alabaster-grey rounded-xs p-4 flex flex-col gap-1.5">
                <span className="font-mono text-mono-md text-light-primary uppercase">Community &amp; Leadership</span>
                <p className="font-body text-body-sm text-charcoal">
                  Core Team Member at AiFI — The AIML Club, REVA University (Media, Design, Events &amp; Hackathons).
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-md text-light-primary uppercase">Technical Disciplines</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {SKILL_GROUPS.map((g) => (
                  <div key={g.category} className="border border-alabaster-grey rounded-xs p-3">
                    <div className="font-mono text-mono-sm text-on-surface-muted uppercase">{g.category}</div>
                    <div className="font-body text-body-sm text-charcoal mt-1">{g.items.join(', ')}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-alabaster-grey pt-4 flex items-center justify-between gap-4">
              <span className="font-mono text-mono-sm text-on-surface-muted">
                PDF export available upon request via email
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-sm border border-charcoal text-charcoal font-mono text-mono-md hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  Print Summary
                </button>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  className="px-5 py-2 rounded-sm bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-light-primary transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
