import {
  RUSHPASS_SCREENS,
  TASKFLOW_SCREENS,
  VAX_SCREENS,
  type RouteId,
} from '../data/portfolioData';
import { SafeImage } from '../components/SafeImage';

interface SelectedWorkPageProps {
  onNavigate: (route: RouteId) => void;
  onOpenGallerySelector: () => void;
}

export function SelectedWorkPage({ onNavigate, onOpenGallerySelector }: SelectedWorkPageProps) {
  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin-mobile md:px-page-margin py-8 md:py-16 flex flex-col gap-8 md:gap-16">
      {/* Editorial Section Opener */}
      <section className="border-b border-alabaster-grey pb-6 md:pb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-3 md:gap-4">
          <span className="font-mono text-mono-md text-light-primary uppercase tracking-widest">
            02 / Selected Work — 05 Projects
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal max-w-3xl text-balance">
            Things I&apos;ve imagined, built and brought to life.
          </h1>
        </div>
        <button
          type="button"
          onClick={onOpenGallerySelector}
          className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-alabaster-grey bg-light-surface-container-low text-charcoal font-mono text-mono-md hover:border-charcoal transition-colors duration-state-change whitespace-nowrap cursor-pointer"
        >
          <span className="material-symbols-outlined text-base text-light-primary" aria-hidden="true">
            photo_library
          </span>
          <span>Gallery Preview (03 Sets)</span>
        </button>
      </section>

      {/* Project 01: RushPass (Asymmetric Image Left on Desktop, Card on Mobile) */}
      <article className="bg-light-surface-container-low md:bg-transparent border border-alabaster-grey md:border-0 md:border-b rounded-sm md:rounded-none p-4 md:p-0 md:pb-14 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-center">
        <div className="md:hidden flex items-center justify-between">
          <span className="font-mono text-mono-md text-light-primary">01 / SMART MOBILITY</span>
          <span className="font-mono text-mono-md text-on-surface-muted">Web App</span>
        </div>

        <div className="md:col-span-7 bg-light-surface md:bg-light-surface-container-low border border-alabaster-grey rounded-xs md:rounded-sm p-2 md:p-4 grid grid-cols-3 md:grid-cols-12 gap-2 md:gap-3 items-stretch">
          <div className="md:col-span-6 bg-light-surface border border-alabaster-grey rounded-xs p-1 md:p-2 flex items-center justify-center overflow-hidden group">
            <SafeImage
              src={RUSHPASS_SCREENS[0].src}
              alt="RushPass Passenger Home interface"
              className="w-full h-40 md:h-72 object-contain transition-transform duration-state-change group-hover:scale-105"
            />
          </div>
          <div className="col-span-2 md:col-span-6 grid grid-cols-2 gap-2 md:gap-3">
            <div className="bg-light-surface border border-alabaster-grey rounded-xs p-1 md:p-2 flex items-center justify-center overflow-hidden group">
              <SafeImage
                src={RUSHPASS_SCREENS[1].src}
                alt="RushPass Available Buses crowding comparison"
                className="w-full h-40 md:h-72 object-contain transition-transform duration-state-change group-hover:scale-105"
              />
            </div>
            <div className="bg-light-surface border border-alabaster-grey rounded-xs p-1 md:p-2 flex items-center justify-center overflow-hidden group">
              <SafeImage
                src={RUSHPASS_SCREENS[6].src}
                alt="RushPass Conductor Dashboard"
                className="w-full h-40 md:h-72 object-contain transition-transform duration-state-change group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col gap-3 md:gap-4">
          <span className="hidden md:block font-mono text-mono-md text-light-primary uppercase">
            01 — Smart Mobility / Web Application
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">RushPass</h2>
          <p className="font-body text-body-md text-on-surface-muted">
            Rethinking the bus passenger experience through real-time crowding visibility and coordinated
            passenger-conductor workflows.
          </p>
          <div className="pt-1 md:pt-2">
            <button
              type="button"
              onClick={() => onNavigate('case-rushpass')}
              className="w-full md:w-auto min-h-11 inline-flex items-center justify-center gap-2 whitespace-nowrap bg-light-secondary text-light-on-secondary px-5 py-3 rounded-sm font-label text-label-lg hover:bg-light-primary transition-colors duration-state-change cursor-pointer"
            >
              <span>View Case Study</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </article>

      {/* Project 02: TaskFlow (Asymmetric Image Right on Desktop) */}
      <article className="bg-light-surface border border-alabaster-grey md:border-0 md:border-b rounded-sm md:rounded-none p-4 md:p-0 md:pb-14 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-center">
        <div className="md:hidden flex items-center justify-between">
          <span className="font-mono text-mono-md text-light-primary">02 / PRODUCTIVITY</span>
          <span className="font-mono text-mono-md text-on-surface-muted">Task Management</span>
        </div>

        <div className="order-2 md:order-1 md:col-span-5 flex flex-col gap-3 md:gap-4">
          <span className="hidden md:block font-mono text-mono-md text-light-primary uppercase">
            02 — Productivity / Task Management
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">TaskFlow</h2>
          <p className="font-body text-body-md text-on-surface-muted">
            A structured task organisation and workflow application developed with React and Supabase integration.
          </p>
          <div className="pt-1 md:pt-2">
            <button
              type="button"
              onClick={() => onNavigate('case-taskflow')}
              className="w-full md:w-auto min-h-11 inline-flex items-center justify-center gap-2 whitespace-nowrap bg-light-secondary text-light-on-secondary px-5 py-3 rounded-sm font-label text-label-lg hover:bg-light-primary transition-colors duration-state-change cursor-pointer"
            >
              <span>View Case Study</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        <div className="order-1 md:order-2 md:col-span-7 bg-light-surface-container-low border border-alabaster-grey rounded-xs md:rounded-sm p-2 md:p-4 flex flex-col gap-2 md:gap-3">
          <div className="aspect-video w-full bg-light-surface border border-alabaster-grey rounded-xs p-1 md:p-2 flex items-center justify-center overflow-hidden group">
            <SafeImage
              src={TASKFLOW_SCREENS[0].src}
              alt="TaskFlow Dashboard Overview"
              className="w-full h-full object-contain transition-transform duration-state-change group-hover:scale-105"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 md:gap-3">
            <div className="aspect-video bg-light-surface border border-alabaster-grey rounded-xs p-1 md:p-1.5 flex items-center justify-center overflow-hidden group">
              <SafeImage
                src={TASKFLOW_SCREENS[4].src}
                alt="TaskFlow Today's Tasks view"
                className="w-full h-full object-contain transition-transform duration-state-change group-hover:scale-105"
              />
            </div>
            <div className="aspect-video bg-light-surface border border-alabaster-grey rounded-xs p-1 md:p-1.5 flex items-center justify-center overflow-hidden group">
              <SafeImage
                src={TASKFLOW_SCREENS[2].src}
                alt="TaskFlow Add New Task view"
                className="w-full h-full object-contain transition-transform duration-state-change group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </article>

      {/* Projects 03 & 04: Typography-Led Entries */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 md:pb-14 md:border-b border-alabaster-grey">
        <article
          onClick={() => onNavigate('case-medverify')}
          className="md:col-span-6 bg-light-surface border border-charcoal rounded-sm p-5 md:p-8 flex flex-col justify-between gap-6 md:gap-8 cursor-pointer hover:bg-light-surface-container-low transition-colors duration-state-change"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-md text-light-primary uppercase">03 — Healthcare / AI</span>
              <span className="font-mono text-mono-md text-on-surface-muted">Editorial Entry</span>
            </div>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal">MedVerify</h2>
            <p className="font-body text-body-md text-on-surface-muted">
              A healthcare and artificial intelligence concept focused on verification clarity and human-centered
              clinical information design.
            </p>
          </div>
          <div className="pt-3 md:pt-4 border-t border-alabaster-grey flex items-center justify-between">
            <span className="font-label text-label-lg text-charcoal">View Project</span>
            <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
              arrow_outward
            </span>
          </div>
        </article>

        <article
          onClick={() => onNavigate('case-compliance')}
          className="md:col-span-6 bg-light-secondary text-light-on-secondary rounded-sm p-5 md:p-8 flex flex-col justify-between gap-6 md:gap-8 cursor-pointer hover:opacity-95 transition-opacity duration-state-change"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-md text-warm-beige uppercase">04 — AI / Smart India Hackathon</span>
              <span className="font-mono text-mono-md text-grey-olive">Editorial Entry</span>
            </div>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-secondary">
              AI Compliance Engine
            </h2>
            <p className="font-body text-body-md text-porcelain">
              An artificial intelligence exploration developed for Smart India Hackathon addressing structured compliance
              review workflows.
            </p>
          </div>
          <div className="pt-3 md:pt-4 border-t border-muted-olive flex items-center justify-between">
            <span className="font-label text-label-lg text-light-on-secondary">View Project</span>
            <span className="material-symbols-outlined text-dusty-rose" aria-hidden="true">
              arrow_outward
            </span>
          </div>
        </article>
      </section>

      {/* Project 05: Vaccination Management System (Image Left on Desktop) */}
      <article className="bg-light-surface-container-low md:bg-transparent border border-alabaster-grey md:border-0 rounded-sm md:rounded-none p-4 md:p-0 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-center">
        <div className="md:hidden flex items-center justify-between">
          <span className="font-mono text-mono-md text-light-primary">05 / HEALTHCARE APP</span>
        </div>

        <div className="md:col-span-7 bg-light-surface md:bg-light-surface-container-low border border-alabaster-grey rounded-xs md:rounded-sm p-2 md:p-4 flex flex-col gap-2 md:gap-3">
          <div className="aspect-video w-full bg-light-surface-container-low md:bg-light-surface border border-alabaster-grey rounded-xs p-1 md:p-2 flex items-center justify-center overflow-hidden group">
            <SafeImage
              src={VAX_SCREENS[0].src}
              alt="Vaccination Management System VaxCare overview"
              className="w-full h-full object-contain transition-transform duration-state-change group-hover:scale-105"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 md:gap-3">
            <div className="aspect-video bg-light-surface-container-low md:bg-light-surface border border-alabaster-grey rounded-xs p-1 md:p-1.5 flex items-center justify-center overflow-hidden group">
              <SafeImage
                src={VAX_SCREENS[3].src}
                alt="Patient Dashboard and Vaccination Journey"
                className="w-full h-full object-contain transition-transform duration-state-change group-hover:scale-105"
              />
            </div>
            <div className="aspect-video bg-light-surface-container-low md:bg-light-surface border border-alabaster-grey rounded-xs p-1 md:p-1.5 flex items-center justify-center overflow-hidden group">
              <SafeImage
                src={VAX_SCREENS[5].src}
                alt="Book a Vaccination workflow"
                className="w-full h-full object-contain transition-transform duration-state-change group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col gap-3 md:gap-4">
          <span className="hidden md:block font-mono text-mono-md text-light-primary uppercase">
            05 — Healthcare / Application Development
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
            Vaccination Management System
          </h2>
          <p className="font-body text-body-md text-on-surface-muted">
            An application built to organise immunization scheduling, record keeping, and structured clinic workflows.
          </p>
          <div className="pt-1 md:pt-2">
            <button
              type="button"
              onClick={() => onNavigate('case-vaccination')}
              className="w-full md:w-auto min-h-11 inline-flex items-center justify-center gap-2 whitespace-nowrap bg-light-secondary text-light-on-secondary px-5 py-3 rounded-sm font-label text-label-lg hover:bg-light-primary transition-colors duration-state-change cursor-pointer"
            >
              <span>View Case Study</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </article>
    </main>
  );
}
