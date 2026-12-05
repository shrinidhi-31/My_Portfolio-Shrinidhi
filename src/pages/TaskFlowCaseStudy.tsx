import { useState } from 'react';
import { TASKFLOW_SCREENS, type RouteId } from '../data/portfolioData';
import { SafeImage } from '../components/SafeImage';
import { MediaLightbox } from '../components/MediaLightbox';

interface TaskFlowCaseStudyProps {
  onNavigate: (route: RouteId) => void;
}

export function TaskFlowCaseStudy({ onNavigate }: TaskFlowCaseStudyProps) {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [linkNotice, setLinkNotice] = useState<string | null>(null);

  const currentScreen = TASKFLOW_SCREENS[featuredIdx];

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin-mobile md:px-page-margin py-8 md:py-16 flex flex-col gap-10 md:gap-16">
      {/* Split Editorial Composition */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-start border-b border-alabaster-grey pb-10 md:pb-14">
        <div className="lg:col-span-5 flex flex-col gap-4 md:gap-5">
          <span className="font-mono text-mono-md text-light-primary uppercase tracking-widest">
            Productivity / Task Management
          </span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-charcoal">TASKFLOW</h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-muted">
            A task management application developed with React and Supabase integration to bring structure and clarity
            to daily task organisation.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="https://github.com/shrinidhi-31"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary px-5 py-3 rounded-sm font-label text-label-lg hover:bg-light-secondary transition-colors"
            >
              <span>GitHub Repository</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                code
              </span>
            </a>
            <button
              type="button"
              onClick={() =>
                setLinkNotice(
                  'Live deployment preview can be explored right below across all 10 captured application screens.'
                )
              }
              className="inline-flex items-center gap-2 border border-charcoal text-charcoal px-5 py-3 rounded-sm font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              <span>Live Project</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                open_in_new
              </span>
            </button>
          </div>

          {linkNotice && (
            <div className="bg-light-surface-container-low border border-alabaster-grey rounded-xs p-3 flex items-center justify-between gap-3">
              <span className="font-body text-body-sm text-charcoal">{linkNotice}</span>
              <button
                type="button"
                onClick={() => setLinkNotice(null)}
                className="font-mono text-mono-sm text-light-primary underline shrink-0 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          <div className="mt-2 md:mt-4 pt-4 border-t border-alabaster-grey flex items-center justify-between">
            <span className="font-mono text-mono-md text-on-surface-muted uppercase">Project Status</span>
            <span className="font-mono text-mono-md text-charcoal">Functional Web Application</span>
          </div>
        </div>

        {/* Actual Screenshot Featured Stage */}
        <div className="lg:col-span-7 bg-light-surface-container-low border border-alabaster-grey rounded-sm p-4 md:p-5 flex flex-col gap-4">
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
            className="relative aspect-video w-full bg-light-surface border border-alabaster-grey rounded-xs p-2 md:p-3 flex items-center justify-center overflow-hidden cursor-pointer group"
          >
            <SafeImage
              src={currentScreen.src}
              alt={`TaskFlow ${currentScreen.title} screenshot`}
              className="w-full h-full object-contain transition-transform duration-state-change group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-light-secondary text-porcelain font-mono text-mono-md opacity-90 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                zoom_out_map
              </span>
              <span>Enlarge</span>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
            <span className="font-mono text-mono-md text-on-surface-muted tabular-nums">{currentScreen.fig}</span>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 font-mono text-mono-md text-light-primary hover:text-charcoal transition-colors self-start sm:self-auto cursor-pointer"
            >
              <span>View Enlarged Gallery</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                open_in_full
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 10-Screen Supporting Preview Gallery */}
      <section className="border-b border-alabaster-grey pb-10 md:pb-14 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-md text-light-primary uppercase">
              Interface Archive — 10 Actual Screens
            </span>
            <h2 className="font-headline text-headline-md text-charcoal">Complete Application Walkthrough</h2>
          </div>
          <span className="font-mono text-mono-md text-on-surface-muted">
            Click any screen to feature or enlarge
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
          {TASKFLOW_SCREENS.map((screen, idx) => {
            const isSelected = idx === featuredIdx;
            return (
              <button
                key={screen.shortLabel}
                type="button"
                onClick={() => setFeaturedIdx(idx)}
                className={`text-left bg-light-surface-container-low rounded-sm p-2.5 flex flex-col gap-2 transition-all duration-state-change hover:-translate-y-0.5 group cursor-pointer ${
                  isSelected ? 'border-2 border-light-primary' : 'border border-alabaster-grey hover:border-charcoal'
                }`}
              >
                <div className="aspect-video w-full bg-light-surface border border-alabaster-grey rounded-xs p-1 flex items-center justify-center overflow-hidden">
                  <SafeImage
                    src={screen.src}
                    alt={`TaskFlow ${screen.title}`}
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

      {/* Task Organisation & User Workflows */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 border-b border-alabaster-grey pb-10 md:pb-14">
        <div className="md:col-span-6 bg-light-surface border border-alabaster-grey rounded-sm p-6 md:p-8 flex flex-col gap-4">
          <span className="font-mono text-mono-md text-light-primary uppercase">
            01 / Task Organisation &amp; Management
          </span>
          <h2 className="font-headline text-headline-md text-charcoal">Structured views without visual noise</h2>
          <p className="font-body text-body-md text-on-surface-muted">
            Users can create, categorise, and update tasks across clear status states, keeping daily priorities visible
            without overwhelming controls.
          </p>
        </div>
        <div className="md:col-span-6 bg-light-surface-container-low border border-alabaster-grey rounded-sm p-6 md:p-8 flex flex-col gap-4">
          <span className="font-mono text-mono-md text-light-primary uppercase">02 / Relevant User Workflows</span>
          <h2 className="font-headline text-headline-md text-charcoal">Persistent state synced via Supabase</h2>
          <p className="font-body text-body-md text-on-surface-muted">
            Task creation, status updates, and organisation workflows connect directly to a Supabase backend for
            reliable persistence across sessions.
          </p>
        </div>
      </section>

      {/* Contribution, Tech & Learnings */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">My Contribution</span>
          <p className="font-body text-body-md text-on-surface-muted">
            End-to-end UI design, React component architecture, and Supabase database integration for task persistence.
          </p>
        </div>
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">React &amp; Supabase Stack</span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-mono-md text-charcoal">
            <span>React</span>
            <span className="text-grey-olive" aria-hidden="true">·</span>
            <span>Supabase</span>
            <span className="text-grey-olive" aria-hidden="true">·</span>
            <span>JavaScript</span>
            <span className="text-grey-olive" aria-hidden="true">·</span>
            <span>CSS</span>
          </div>
        </div>
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">Challenges &amp; Learnings</span>
          <p className="font-body text-body-md text-on-surface-muted">
            Designing clean state synchronization between React UI updates and Supabase queries while keeping the
            interface responsive and calm.
          </p>
        </div>
      </section>

      {/* Next Project Navigation */}
      <section className="border-t border-alabaster-grey pt-8 md:pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-md text-on-surface-muted uppercase">Next Case Study</span>
          <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal">
            05. Vaccination Management System
          </h3>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('case-vaccination')}
          className="inline-flex items-center justify-center gap-2 bg-light-secondary text-light-on-secondary px-6 py-3 rounded-sm font-label text-label-lg hover:bg-light-primary transition-colors cursor-pointer"
        >
          <span>Explore Case Study</span>
          <span className="material-symbols-outlined text-base" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </section>

      <MediaLightbox
        isOpen={lightboxOpen}
        projectTitle="TaskFlow"
        projectFooterLabel="TASKFLOW — REACT + SUPABASE"
        screens={TASKFLOW_SCREENS}
        currentIndex={featuredIdx}
        onSelectIndex={setFeaturedIdx}
        onClose={() => setLightboxOpen(false)}
      />
    </main>
  );
}
