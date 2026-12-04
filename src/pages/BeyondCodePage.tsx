import { useEffect, useState } from 'react';
import {
  AIFI_EVENT_IMAGE_URL,
  CREDENTIALS,
  type CredentialItem,
} from '../data/portfolioData';
import { SafeImage } from '../components/SafeImage';

export function BeyondCodePage() {
  const [selectedCredential, setSelectedCredential] = useState<CredentialItem | null>(null);

  useEffect(() => {
    if (!selectedCredential) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCredential(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCredential]);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin-mobile md:px-page-margin py-8 md:py-16 flex flex-col gap-8 md:gap-16">
      {/* Page Title */}
      <section className="border-b border-alabaster-grey pb-6 md:pb-10 flex flex-col gap-3 md:gap-4">
        <span className="font-mono text-mono-md text-light-primary uppercase tracking-widest">
          <span className="md:hidden">04 / Community &amp; Credentials</span>
          <span className="hidden md:inline">04 / Leadership, Community &amp; Credentials</span>
        </span>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal max-w-3xl">
          Beyond Code &amp; Achievements
        </h1>
      </section>

      {/* AiFI — The AIML Club Feature */}
      <section className="bg-light-surface-container-low md:bg-transparent border border-alabaster-grey md:border-0 md:border-b rounded-sm md:rounded-none p-5 md:p-0 md:pb-14 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-center">
        <div className="md:col-span-6 flex flex-col gap-4 md:gap-5">
          <span className="font-mono text-mono-md text-light-primary uppercase">
            <span className="md:hidden">Core Team Member</span>
            <span className="hidden md:inline">Core Team Member — REVA University</span>
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
            <span className="md:hidden">AiFI — The AIML Club, REVA University</span>
            <span className="hidden md:inline">AiFI — The AIML Club</span>
          </h2>
          <div className="md:hidden">
            <SafeImage
              src={AIFI_EVENT_IMAGE_URL}
              alt="AiFI AIML Club event"
              className="w-full h-44 object-cover rounded-xs border border-alabaster-grey"
            />
          </div>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-muted">
            <span className="md:hidden">
              Media and design contributions, social media, event coordination, and technical hackathon participation.
            </span>
            <span className="hidden md:inline">
              Contributing to the AIML student community through visual direction, media and design, social media, and
              event coordination.
            </span>
          </p>
          <div className="hidden md:grid grid-cols-2 gap-4 pt-2">
            <div className="bg-light-surface-container-low border border-alabaster-grey rounded-sm p-4 flex flex-col gap-1">
              <span className="font-mono text-mono-md text-light-primary uppercase">Media &amp; Design</span>
              <span className="font-body text-body-sm text-charcoal">
                Visual assets, event branding &amp; social media
              </span>
            </div>
            <div className="bg-light-surface-container-low border border-alabaster-grey rounded-sm p-4 flex flex-col gap-1">
              <span className="font-mono text-mono-md text-light-primary uppercase">Events &amp; Hackathons</span>
              <span className="font-body text-body-sm text-charcoal">
                Event coordination &amp; hackathon participation
              </span>
            </div>
          </div>
        </div>

        <div className="hidden md:flex md:col-span-6 bg-light-surface-container-low border border-alabaster-grey rounded-sm p-5 flex-col gap-3">
          <SafeImage
            src={AIFI_EVENT_IMAGE_URL}
            alt="AiFI AIML Club event collaboration"
            className="w-full h-72 object-cover rounded-xs border border-alabaster-grey"
          />
          <span className="font-mono text-mono-md text-on-surface-muted">
            EVENT PHOTOGRAPH SPACE — AIFI COMMUNITY &amp; WORKSHOPS
          </span>
        </div>
      </section>

      {/* Certifications & Visual Certificate Spaces */}
      <section className="flex flex-col gap-4 md:gap-8">
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-2">
            <span className="hidden md:block font-mono text-mono-md text-light-primary uppercase">
              Verified Learning
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
              <span className="md:hidden">Certifications</span>
              <span className="hidden md:inline">Certifications &amp; Appreciation</span>
            </h2>
          </div>
          <span className="hidden md:inline font-mono text-mono-md text-on-surface-muted">04 CREDENTIAL SLOTS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-stretch">
          {CREDENTIALS.map((cred) => {
            const isDark = cred.variant === 'dark';
            return (
              <article
                key={cred.id}
                onClick={() => setSelectedCredential(cred)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCredential(cred);
                  }
                }}
                className={`md:col-span-6 rounded-sm p-4 md:p-6 flex flex-col justify-between gap-4 md:gap-6 cursor-pointer transition-colors duration-state-change ${
                  isDark
                    ? 'bg-light-secondary text-light-on-secondary hover:opacity-95'
                    : 'bg-light-surface border border-alabaster-grey hover:border-charcoal'
                }`}
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-mono-md uppercase ${
                        isDark ? 'text-warm-beige' : 'text-light-primary'
                      }`}
                    >
                      {cred.issuer}
                    </span>
                    <span
                      className={`material-symbols-outlined text-base ${
                        isDark ? 'text-dusty-rose' : 'text-on-surface-muted'
                      }`}
                      aria-hidden="true"
                    >
                      open_in_new
                    </span>
                  </div>
                  <h3
                    className={`font-headline text-headline-sm md:text-headline-md ${
                      isDark ? 'text-light-on-secondary' : 'text-charcoal'
                    }`}
                  >
                    {cred.title}
                  </h3>
                </div>
                <div
                  className={`h-20 md:h-32 rounded-xs flex items-center justify-center border border-dashed px-4 text-center ${
                    isDark
                      ? 'border-muted-olive text-porcelain'
                      : 'bg-light-surface-container-low border-grey-olive text-on-surface-muted'
                  }`}
                >
                  <span className="font-mono text-mono-md">
                    <span className="md:hidden">{cred.mobileSlotLabel}</span>
                    <span className="hidden md:inline">{cred.slotLabel}</span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Credential Detail Modal */}
      {selectedCredential && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCredential.title}
          className="fixed inset-0 z-50 bg-light-secondary/95 text-light-on-secondary flex items-center justify-center p-page-margin-mobile md:p-page-margin"
        >
          <div className="max-w-xl w-full bg-light-surface text-charcoal rounded-sm border border-alabaster-grey p-6 md:p-8 flex flex-col gap-6">
            <div className="flex items-start justify-between gap-4 border-b border-alabaster-grey pb-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-md text-light-primary uppercase">
                  {selectedCredential.issuer}
                </span>
                <h2 className="font-headline text-headline-md text-charcoal">{selectedCredential.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCredential(null)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-alabaster-grey bg-light-surface-container-low text-charcoal hover:border-charcoal cursor-pointer shrink-0"
                aria-label="Close credential details"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <p className="font-body text-body-md text-on-surface-muted">{selectedCredential.summary}</p>

            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-md text-on-surface-muted uppercase">Key Focus Areas</span>
              <div className="flex flex-wrap gap-2">
                {selectedCredential.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1 rounded-xs bg-light-surface-container-low border border-alabaster-grey font-mono text-mono-md text-charcoal"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-alabaster-grey pt-4 flex items-center justify-between">
              <span className="font-mono text-mono-md text-on-surface-muted">
                {selectedCredential.slotLabel}
              </span>
              <button
                type="button"
                onClick={() => setSelectedCredential(null)}
                className="px-5 py-2.5 rounded-sm bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-light-primary transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
