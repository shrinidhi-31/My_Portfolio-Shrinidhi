import { useState } from 'react';
import { RUSHPASS_SCREENS, type RouteId } from '../data/portfolioData';
import { SafeImage } from '../components/SafeImage';
import { MediaLightbox } from '../components/MediaLightbox';

interface RushPassCaseStudyProps {
  onNavigate: (route: RouteId) => void;
}

export function RushPassCaseStudy({ onNavigate }: RushPassCaseStudyProps) {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentScreen = RUSHPASS_SCREENS[featuredIdx];

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin-mobile md:px-page-margin py-8 md:py-16 flex flex-col gap-10 md:gap-16">
      {/* Title & Introduction */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 border-b border-alabaster-grey pb-8 md:pb-12 items-end">
        <div className="md:col-span-8 flex flex-col gap-3 md:gap-4">
          <span className="font-mono text-mono-md text-light-primary uppercase tracking-widest">
            Smart Mobility / Web Application
          </span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-charcoal">RUSHPASS</h1>
          <p className="font-display text-headline-lg-mobile md:text-headline-lg italic text-on-surface-muted">
            Rethinking the bus passenger experience.
          </p>
        </div>
        <div className="md:col-span-4 bg-light-surface-container-low border border-alabaster-grey rounded-sm p-5 md:p-6 flex flex-col gap-3">
          <div className="flex justify-between border-b border-alabaster-grey pb-2">
            <span className="font-mono text-mono-md text-on-surface-muted uppercase">Status</span>
            <span className="font-mono text-mono-md text-charcoal">Concept &amp; Prototype</span>
          </div>
          <div className="flex justify-between border-b border-alabaster-grey pb-2">
            <span className="font-mono text-mono-md text-on-surface-muted uppercase">Role</span>
            <span className="font-mono text-mono-md text-charcoal">UI/UX &amp; Frontend</span>
          </div>
          <div className="flex justify-between">
            <span className="font-mono text-mono-md text-on-surface-muted uppercase">Domain</span>
            <span className="font-mono text-mono-md text-charcoal">Public Transit</span>
          </div>
        </div>
      </section>

      {/* Large Featured Screenshot & Supporting Previews Gallery */}
      <section className="flex flex-col gap-4 md:gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="font-mono text-mono-md text-on-surface-muted uppercase">
            01 / Actual Application Screenshots (11 Screens)
          </span>
          <span className="font-mono text-mono-md text-light-primary">
            Passenger (01–06) &amp; Conductor (07–11) Flows
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-light-surface-container-low border border-alabaster-grey rounded-sm p-4 md:p-6">
          {/* Large Featured Screenshot Stage */}
          <div className="lg:col-span-5 bg-light-surface border border-alabaster-grey rounded-xs p-4 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-mono-md text-light-primary uppercase tabular-nums">
                {currentScreen.tag}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-alabaster-grey bg-light-surface-container-low text-charcoal font-mono text-mono-md hover:border-charcoal transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                  open_in_full
                </span>
                <span>Enlarge</span>
              </button>
            </div>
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
              className="w-full h-80 md:h-96 flex items-center justify-center overflow-hidden rounded-xs cursor-pointer"
            >
              <SafeImage
                src={currentScreen.src}
                alt={`RushPass ${currentScreen.title} interface`}
                className="w-full h-full object-contain transition-opacity duration-surface-enter"
              />
            </div>
            <div className="border-t border-alabaster-grey pt-3 flex flex-col gap-1">
              <h2 className="font-headline text-headline-sm text-charcoal">{currentScreen.title}</h2>
              <p className="font-body text-body-sm text-on-surface-muted">{currentScreen.caption}</p>
            </div>
          </div>

          {/* Supporting Previews Grid (All 11 Screens, Uncropped) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="font-mono text-mono-md text-charcoal uppercase">
                Select Screen to Feature or Enlarge
              </span>
              <span className="font-mono text-mono-md text-on-surface-muted">Original Aspect Ratios Preserved</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {RUSHPASS_SCREENS.map((screen, idx) => {
                const isActive = idx === featuredIdx;
                return (
                  <button
                    key={screen.shortLabel}
                    type="button"
                    onClick={() => setFeaturedIdx(idx)}
                    className={`group bg-light-surface rounded-xs p-2 flex flex-col gap-1.5 text-left transition-transform duration-state-change hover:-translate-y-0.5 cursor-pointer ${
                      isActive ? 'border-2 border-light-primary' : 'border border-alabaster-grey hover:border-charcoal'
                    }`}
                  >
                    <div className="w-full h-24 md:h-28 flex items-center justify-center overflow-hidden">
                      <SafeImage
                        src={screen.src}
                        alt={screen.title}
                        className="w-full h-full object-contain transition-transform duration-state-change group-hover:scale-105"
                      />
                    </div>
                    <span className="font-mono text-mono-md text-charcoal truncate w-full">{screen.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Overview, Problem & Solution */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 border-b border-alabaster-grey pb-10 md:pb-14">
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">02 / Project Overview</span>
          <h2 className="font-headline text-headline-md text-charcoal">
            Bridging commuter uncertainty and transit operations.
          </h2>
          <p className="font-body text-body-md text-on-surface-muted">
            RushPass is a smart mobility web application focused on bus crowding information and coordinated
            passenger-conductor workflows.
          </p>
        </div>
        <div className="md:col-span-4 bg-light-surface-container-low border border-alabaster-grey rounded-sm p-6 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">Problem Statement</span>
          <p className="font-body text-body-md text-charcoal">
            Daily bus commuters lack visibility into how crowded an approaching bus is, while conductors manage boarding
            and occupancy updates manually without a unified digital workflow.
          </p>
        </div>
        <div className="md:col-span-4 bg-light-surface border border-alabaster-grey rounded-sm p-6 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">Proposed Solution</span>
          <p className="font-body text-body-md text-charcoal">
            A dual-role web interface giving passengers clear bus crowding indicators before boarding and providing
            conductors a streamlined workflow to update occupancy states.
          </p>
        </div>
      </section>

      {/* Passenger & Conductor Interface Showcase */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 border-b border-alabaster-grey pb-10 md:pb-14">
        <div className="md:col-span-6 bg-light-surface-container-low border border-alabaster-grey rounded-sm p-6 md:p-8 flex flex-col gap-4">
          <span className="font-mono text-mono-md text-light-primary uppercase">Passenger Interface</span>
          <h3 className="font-headline text-headline-md text-charcoal">Clear crowding visibility before boarding</h3>
          <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface-muted">
            <li>• Route lookup with live crowding status indicators</li>
            <li>• Readable occupancy states designed for quick scanning at stops</li>
          </ul>
        </div>
        <div className="md:col-span-6 bg-light-secondary text-light-on-secondary rounded-sm p-6 md:p-8 flex flex-col gap-4">
          <span className="font-mono text-mono-md text-warm-beige uppercase">Conductor Interface</span>
          <h3 className="font-headline text-headline-md text-light-on-secondary">
            Low-friction occupancy &amp; boarding workflow
          </h3>
          <ul className="flex flex-col gap-2 font-body text-body-md text-porcelain">
            <li>• One-tap occupancy state updates during active trips</li>
            <li>• High-contrast controls suited for on-the-move operation</li>
          </ul>
        </div>
      </section>

      {/* Contribution, Tech, Challenges & Learnings */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">My Contribution</span>
          <p className="font-body text-body-md text-on-surface-muted">
            Designed the dual-role information architecture, crafted the UI/UX screens for both passenger and conductor
            views, and built the frontend web application components.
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
            <span>UI/UX Design</span>
          </div>
        </div>
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">Challenges &amp; Learnings</span>
          <p className="font-body text-body-md text-on-surface-muted">
            Balancing two distinct user mental models—a hurried passenger and an active bus conductor—while keeping both
            interfaces uncluttered and immediately legible.
          </p>
        </div>
      </section>

      {/* Next Project Navigation */}
      <section className="border-t border-alabaster-grey pt-8 md:pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-md text-on-surface-muted uppercase">Next Case Study</span>
          <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal">02. TaskFlow</h3>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('case-taskflow')}
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-light-secondary text-light-on-secondary px-6 py-3 rounded-sm font-label text-label-lg hover:bg-light-primary transition-colors cursor-pointer"
        >
          <span>Explore TaskFlow</span>
          <span className="material-symbols-outlined text-base" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </section>

      <MediaLightbox
        isOpen={lightboxOpen}
        projectTitle="RushPass"
        projectFooterLabel="RUSHPASS — PASSENGER & CONDUCTOR FLOWS"
        screens={RUSHPASS_SCREENS}
        currentIndex={featuredIdx}
        onSelectIndex={setFeaturedIdx}
        onClose={() => setLightboxOpen(false)}
      />
    </main>
  );
}
