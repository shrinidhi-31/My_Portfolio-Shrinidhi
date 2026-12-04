import { useEffect, useState } from 'react';
import {
  AIFI_EVENT_IMAGE_URL,
  CERTIFICATE_GALLERY,
  TEXT_CREDENTIALS,
} from '../data/portfolioData';
import { SafeImage } from '../components/SafeImage';

const TONE_CLASSES = {
  light: {
    card: 'bg-light-surface border border-alabaster-grey text-charcoal',
    divider: 'border-alabaster-grey',
    category: 'text-on-surface-muted',
    issuer: 'text-light-primary',
    title: 'text-charcoal',
    summary: 'text-on-surface-muted',
    tag: 'bg-light-surface-container-low border-alabaster-grey text-charcoal',
  },
  warm: {
    card: 'bg-light-surface-container-low border border-alabaster-grey text-charcoal',
    divider: 'border-alabaster-grey',
    category: 'text-on-surface-muted',
    issuer: 'text-light-primary',
    title: 'text-charcoal',
    summary: 'text-on-surface-muted',
    tag: 'bg-light-surface border-alabaster-grey text-charcoal',
  },
  dark: {
    card: 'bg-light-secondary border border-midnight-violet text-light-on-secondary',
    divider: 'border-muted-olive',
    category: 'text-dusty-rose',
    issuer: 'text-warm-beige',
    title: 'text-light-on-secondary',
    summary: 'text-porcelain/90',
    tag: 'bg-midnight-violet border-muted-olive text-porcelain',
  },
} as const;

export function BeyondCodePage() {
  const [selectedCertIndex, setSelectedCertIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedCertIndex === null) return;
    const total = CERTIFICATE_GALLERY.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCertIndex(null);
      if (e.key === 'ArrowRight') setSelectedCertIndex((prev) => (prev === null ? null : (prev + 1) % total));
      if (e.key === 'ArrowLeft') setSelectedCertIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCertIndex]);

  const activeCertificate =
    selectedCertIndex !== null ? CERTIFICATE_GALLERY[selectedCertIndex] : null;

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

      {/* Certifications & Achievements */}
      <section className="flex flex-col gap-6 md:gap-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-alabaster-grey pb-4 md:pb-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-md text-light-primary uppercase">
              Verified Learning &amp; Recognition
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
              Certifications &amp; Achievements
            </h2>
          </div>
          <span className="font-mono text-mono-md text-on-surface-muted uppercase">
            02 Exhibited · 03 Archived
          </span>
        </div>

        {/* 01 / Editorial Certificate Gallery (Actual Certificates) */}
        <div className="flex flex-col gap-4 md:gap-5">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-mono-md text-on-surface-muted uppercase">
              01 / Certificate Gallery
            </span>
            <span className="font-mono text-mono-sm text-light-primary uppercase">
              Click any certificate to enlarge
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 items-stretch">
            {CERTIFICATE_GALLERY.map((cert, idx) => (
              <article
                key={cert.id}
                className="bg-light-surface-container-low border border-alabaster-grey hover:border-charcoal rounded-sm p-4 md:p-6 flex flex-col justify-between gap-4 transition-colors duration-state-change group"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-mono-md text-light-primary uppercase">
                    {cert.index} / {cert.issuer}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedCertIndex(idx)}
                    aria-label={`Enlarge ${cert.title} certificate from ${cert.issuer}`}
                    className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-on-surface-muted group-hover:text-light-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      zoom_in
                    </span>
                    <span>Enlarge</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCertIndex(idx)}
                  aria-label={`Inspect enlarged ${cert.title} certificate`}
                  className="w-full flex-1 flex items-center justify-center bg-light-surface border border-alabaster-grey rounded-xs p-2.5 md:p-3.5 overflow-hidden cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <SafeImage
                    src={cert.imageSrc}
                    alt={cert.alt}
                    className="w-full h-auto block object-contain transition-transform duration-state-change group-hover:scale-[1.015]"
                  />
                </button>

                <div className="border-t border-alabaster-grey pt-3.5 flex flex-col gap-1.5">
                  <h3 className="font-headline text-headline-sm md:text-headline-md text-charcoal">
                    {cert.title}
                  </h3>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-body text-body-sm text-on-surface-muted">
                      {cert.courseLabel}
                    </span>
                    <span className="font-mono text-mono-sm text-muted-olive uppercase">
                      {cert.dateLabel}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 02 / Text-Only Credentials & Appreciation Ledger */}
        <div className="flex flex-col gap-4 md:gap-5 pt-2 md:pt-4 border-t border-alabaster-grey">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-mono-md text-on-surface-muted uppercase">
              02 / Coursework &amp; Club Appreciation
            </span>
            <span className="hidden sm:inline font-mono text-mono-sm text-on-surface-muted uppercase">
              Credential Index · 03 Entries
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
            {TEXT_CREDENTIALS.map((item) => {
              const tone = TONE_CLASSES[item.tone];
              return (
                <article
                  key={item.id}
                  className={`${tone.card} rounded-sm p-5 md:p-6 flex flex-col justify-between gap-5`}
                >
                  <div className="flex flex-col gap-3">
                    <div className={`flex items-center justify-between gap-2 pb-3 border-b ${tone.divider}`}>
                      <span className={`font-mono text-mono-sm uppercase ${tone.category}`}>
                        {item.index} / {item.category}
                      </span>
                    </div>

                    <span className={`font-mono text-mono-md uppercase ${tone.issuer}`}>
                      {item.issuer}
                    </span>

                    <h3 className={`font-headline text-headline-sm md:text-headline-md ${tone.title}`}>
                      {item.title}
                    </h3>

                    <p className={`font-body text-body-sm md:text-body-md ${tone.summary}`}>
                      {item.summary}
                    </p>
                  </div>

                  <div className={`pt-3.5 border-t ${tone.divider} flex flex-wrap gap-1.5`}>
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-1 rounded-xs border font-mono text-mono-sm ${tone.tag}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enlarged Certificate Lightbox */}
      {activeCertificate && selectedCertIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCertificate.title} enlarged certificate`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCertIndex(null);
          }}
          className="fixed inset-0 z-50 bg-light-secondary/95 text-light-on-secondary flex flex-col justify-between p-page-margin-mobile md:p-page-margin overflow-y-auto"
        >
          {/* Top Bar */}
          <div className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4 border-b border-muted-olive pb-4">
            <div className="flex flex-wrap items-center gap-3 min-w-0">
              <span className="font-mono text-mono-md text-warm-beige uppercase whitespace-nowrap">
                Certificate Inspector
              </span>
              <span className="font-headline text-headline-sm text-light-on-secondary truncate">
                {activeCertificate.issuer} — {activeCertificate.title}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCertIndex(null)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-muted-olive text-light-on-secondary font-mono text-mono-md hover:bg-light-primary transition-colors cursor-pointer shrink-0"
              aria-label="Close enlarged certificate"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                close
              </span>
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>

          {/* Certificate Stage */}
          <div className="max-w-6xl w-full mx-auto flex-1 flex flex-col justify-center gap-4 py-5 min-h-0">
            <div className="bg-light-surface text-charcoal rounded-sm border border-alabaster-grey p-3 md:p-6 flex flex-col gap-4">
              <div className="w-full bg-light-surface-container-low border border-alabaster-grey rounded-xs p-2 md:p-4 flex items-center justify-center">
                <SafeImage
                  src={activeCertificate.imageSrc}
                  alt={activeCertificate.alt}
                  className="max-h-[65vh] md:max-h-[72vh] w-auto max-w-full h-auto object-contain"
                />
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-3 border-t border-alabaster-grey">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-mono-md text-light-primary uppercase">
                    {activeCertificate.issuer} · {activeCertificate.dateLabel}
                  </span>
                  <p className="font-body text-body-sm md:text-body-md text-on-surface-muted max-w-2xl">
                    {activeCertificate.details}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  {activeCertificate.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1 rounded-xs bg-light-surface-container-low border border-alabaster-grey font-mono text-mono-sm text-charcoal"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Controls */}
          <div className="max-w-6xl w-full mx-auto border-t border-muted-olive pt-4 flex items-center justify-between gap-4">
            <span className="font-mono text-mono-md text-grey-olive tabular-nums">
              {String(selectedCertIndex + 1).padStart(2, '0')} /{' '}
              {String(CERTIFICATE_GALLERY.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setSelectedCertIndex(
                    (selectedCertIndex - 1 + CERTIFICATE_GALLERY.length) %
                      CERTIFICATE_GALLERY.length,
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-muted-olive text-light-on-secondary font-mono text-mono-md hover:bg-light-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_back
                </span>
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedCertIndex((selectedCertIndex + 1) % CERTIFICATE_GALLERY.length)
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-muted-olive text-light-on-secondary font-mono text-mono-md hover:bg-light-primary transition-colors cursor-pointer"
              >
                <span>Next</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
