import { useState } from 'react';
import { VAX_SCREENS, type RouteId } from '../data/portfolioData';
import { SafeImage } from '../components/SafeImage';
import { MediaLightbox } from '../components/MediaLightbox';

interface VaccinationCaseStudyProps {
  onNavigate: (route: RouteId) => void;
}

export function VaccinationCaseStudy({ onNavigate }: VaccinationCaseStudyProps) {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentScreen = VAX_SCREENS[featuredIdx];

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin-mobile md:px-page-margin py-8 md:py-16 flex flex-col gap-10 md:gap-16">
      {/* Header */}
      <section className="border-b border-alabaster-grey pb-8 md:pb-10 flex flex-col gap-3 md:gap-4">
        <span className="font-mono text-mono-md text-light-primary uppercase tracking-widest">
          Healthcare / Application Development
        </span>
        <h1 className="font-display text-display-xl-mobile md:text-display-xl text-charcoal max-w-4xl">
          VACCINATION MANAGEMENT SYSTEM
        </h1>
        <p className="font-body text-body-md md:text-body-lg text-on-surface-muted max-w-prose">
          An academic and software development project built to organise vaccination scheduling, recipient records, and
          structured administrative workflows.
        </p>
      </section>

      {/* Actual Application Screenshot Gallery Area */}
      <section className="bg-light-surface-container-low border border-alabaster-grey rounded-sm p-4 md:p-6 flex flex-col gap-5 md:gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-md text-light-primary uppercase">
              Actual Application Screenshots — 08 Screens
            </span>
            <span className="font-mono text-mono-md text-charcoal tabular-nums">{currentScreen.fig}</span>
          </div>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-alabaster-grey bg-light-surface text-charcoal font-mono text-mono-md hover:border-charcoal transition-colors cursor-pointer"
          >
            <span>View Enlarged Gallery</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              open_in_full
            </span>
          </button>
        </div>

        {/* Large Featured Screenshot Stage */}
        <div
          onClick={() => setLightboxOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setLightboxOpen(true);
            }
          }}
          className="relative aspect-video w-full max-h-[480px] bg-light-surface border border-alabaster-grey rounded-xs p-2 md:p-4 flex items-center justify-center overflow-hidden cursor-pointer group"
        >
          <SafeImage
            src={currentScreen.src}
            alt={`Vaccination Management System ${currentScreen.title} screenshot`}
            className="w-full h-full object-contain transition-transform duration-state-change group-hover:scale-[1.02]"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-light-secondary text-porcelain font-mono text-mono-md opacity-90 group-hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined text-sm" aria-hidden="true">
              zoom_out_map
            </span>
            <span>Enlarge</span>
          </span>
        </div>

        {/* 8-Screen Supporting Preview Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
          {VAX_SCREENS.map((screen, idx) => {
            const isSelected = idx === featuredIdx;
            return (
              <button
                key={screen.shortLabel}
                type="button"
                onClick={() => setFeaturedIdx(idx)}
                className={`text-left bg-light-surface rounded-sm p-2.5 flex flex-col gap-2 transition-all duration-state-change hover:-translate-y-0.5 group cursor-pointer ${
                  isSelected ? 'border-2 border-light-primary' : 'border border-alabaster-grey hover:border-charcoal'
                }`}
              >
                <div className="aspect-video w-full bg-light-surface-container-low border border-alabaster-grey rounded-xs p-1 flex items-center justify-center overflow-hidden">
                  <SafeImage
                    src={screen.src}
                    alt={screen.title}
                    className="w-full h-full object-contain transition-transform duration-state-change group-hover:scale-105"
                  />
                </div>
                <span
                  className={`font-mono text-mono-md truncate w-full ${
                    isSelected ? 'text-charcoal' : 'text-on-surface-muted'
                  }`}
                >
                  {screen.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Problem, Solution & Workflow */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 border-b border-alabaster-grey pb-10 md:pb-14">
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">Problem &amp; Proposed Solution</span>
          <p className="font-body text-body-md text-on-surface-muted">
            Manual vaccination record keeping creates scheduling friction and fragmented tracking. The application
            centralises recipient registration, appointment slots, and dose status tracking in one structured
            interface.
          </p>
        </div>
        <div className="md:col-span-4 bg-light-surface border border-alabaster-grey rounded-sm p-6 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">Application Workflow</span>
          <p className="font-body text-body-md text-charcoal">
            1. Register recipient details → 2. Assign vaccination slot → 3. Record dose administration status → 4.
            Review structured records.
          </p>
        </div>
        <div className="md:col-span-4 bg-light-surface-container-low border border-alabaster-grey rounded-sm p-6 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">Verified Features</span>
          <p className="font-body text-body-md text-charcoal">
            Recipient record entry, appointment scheduling views, and structured status tables backed by relational
            database storage.
          </p>
        </div>
      </section>

      {/* Contribution, Tech, Challenges, Status */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">My Contribution</span>
          <p className="font-body text-body-md text-on-surface-muted">
            Designed the interface layout, structured the relational database schema, and implemented core CRUD
            workflows.
          </p>
        </div>
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">Technologies Used</span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-mono-md text-charcoal">
            <span>HTML</span>
            <span className="text-grey-olive" aria-hidden="true">·</span>
            <span>CSS</span>
            <span className="text-grey-olive" aria-hidden="true">·</span>
            <span>JavaScript</span>
            <span className="text-grey-olive" aria-hidden="true">·</span>
            <span>MySQL</span>
          </div>
        </div>
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">Challenges, Learnings &amp; Status</span>
          <p className="font-body text-body-md text-on-surface-muted">
            Structuring clear relational tables and readable form flows. Status: Completed academic software project
            (not deployed in clinical production).
          </p>
        </div>
      </section>

      {/* Navigation Back to RushPass / Selected Work */}
      <section className="border-t border-alabaster-grey pt-8 md:pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-md text-on-surface-muted uppercase">Continue Exploring</span>
          <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal">
            01. RushPass Case Study
          </h3>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('case-rushpass')}
          className="inline-flex items-center justify-center gap-2 bg-light-secondary text-light-on-secondary px-6 py-3 rounded-sm font-label text-label-lg hover:bg-light-primary transition-colors cursor-pointer"
        >
          <span>Explore RushPass</span>
          <span className="material-symbols-outlined text-base" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </section>

      <MediaLightbox
        isOpen={lightboxOpen}
        projectTitle="Vaccination Management System"
        projectFooterLabel="VACCINATION MANAGEMENT SYSTEM"
        screens={VAX_SCREENS}
        currentIndex={featuredIdx}
        onSelectIndex={setFeaturedIdx}
        onClose={() => setLightboxOpen(false)}
      />
    </main>
  );
}
