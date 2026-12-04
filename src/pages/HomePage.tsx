import {
  RUSHPASS_SCREENS,
  TASKFLOW_SCREENS,
  type RouteId,
} from '../data/portfolioData';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (route: RouteId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <main className="flex-1">
      {/* MOBILE HERO + COMPACT PREVIEW (matches 02_Homepage_Mobile.html) */}
      <div className="md:hidden px-page-margin-mobile py-8 flex flex-col gap-10">
        {/* Simplified Geometric Focal Point */}
        <div className="bg-light-surface-container-low border border-alabaster-grey rounded-sm p-6 flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-md text-light-primary uppercase">B.Tech AI &amp; ML</span>
            <span className="font-body text-body-sm text-charcoal font-semibold">
              REVA University, Bengaluru
            </span>
            <span className="font-mono text-mono-md text-on-surface-muted">Tech × Visual Design</span>
          </div>
          <svg
            width="84"
            height="84"
            viewBox="0 0 100 100"
            fill="none"
            className="animate-hex-float shrink-0"
            aria-hidden="true"
          >
            <polygon points="50,6 88,28 88,72 50,94 12,72 12,28" fill="#F5F1E9" stroke="#343047" strokeWidth="1.5" />
            <polygon
              points="50,22 74,36 74,64 50,78 26,64 26,36"
              fill="#713B52"
              fillOpacity="0.14"
              stroke="#713B52"
              strokeWidth="1.5"
            />
            <circle cx="50" cy="50" r="5" fill="#343047" />
          </svg>
        </div>

        {/* Mobile Hero Headline & Intro */}
        <section className="flex flex-col gap-5">
          <h1 className="font-display text-display-xl-mobile text-charcoal text-balance">
            Hello, I&apos;m Shrinidhi. <span className="italic text-light-primary">A curious mind.</span> A creative
            builder.
          </h1>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            I&apos;m an Artificial Intelligence and Machine Learning student exploring the intersection of technology,
            software development and visual design. I enjoy turning ideas into meaningful digital experiences.
          </p>

          <div className="flex flex-col gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="w-full min-h-12 inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3.5 rounded-sm font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change cursor-pointer"
            >
              <span>Explore My Work</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full min-h-12 inline-flex items-center justify-center gap-2 bg-transparent text-charcoal border border-charcoal px-6 py-3.5 rounded-sm font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
            >
              <span>Get In Touch</span>
            </button>
          </div>
        </section>

        {/* Compact Selected Work Preview */}
        <section className="flex flex-col gap-4 pt-6 border-t border-alabaster-grey">
          <div className="flex items-center justify-between">
            <span className="font-mono text-mono-md text-light-primary uppercase">Selected Work</span>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="font-mono text-mono-md text-charcoal underline cursor-pointer"
            >
              All 5 Projects
            </button>
          </div>

          <article
            onClick={() => onNavigate('case-rushpass')}
            className="bg-light-surface-container-low border border-alabaster-grey rounded-sm p-4 flex flex-col gap-3 cursor-pointer hover:border-charcoal transition-colors"
          >
            <div className="w-full h-40 bg-light-surface border border-alabaster-grey rounded-xs p-2 grid grid-cols-2 gap-2 overflow-hidden">
              <SafeImage
                src={RUSHPASS_SCREENS[0].src}
                alt="RushPass Passenger Home screen"
                className="w-full h-full object-contain"
              />
              <SafeImage
                src={RUSHPASS_SCREENS[8].src}
                alt="RushPass Conductor Dashboard screen"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-sm text-charcoal">01. RushPass</h2>
              <span className="font-mono text-mono-md text-on-surface-muted">Smart Mobility</span>
            </div>
            <p className="font-body text-body-sm text-on-surface-muted">
              Rethinking the bus passenger experience through crowding visibility and conductor workflows.
            </p>
          </article>
        </section>
      </div>

      {/* DESKTOP HERO + SELECTED WORK PREVIEW (matches 01_Homepage_Desktop.html) */}
      <div className="hidden md:block">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-page-margin pt-16 pb-20 border-b border-alabaster-grey">
          <div className="grid grid-cols-12 gap-8 items-center">
            <div className="col-span-7 flex flex-col gap-6 animate-fade-up">
              <div className="flex items-center gap-3">
                <span className="font-mono text-mono-md text-on-surface-muted uppercase tracking-widest">
                  B.Tech AI &amp; ML — REVA University, Bengaluru
                </span>
              </div>

              <h1 className="font-display text-display-xl text-charcoal text-balance">
                Hello, I&apos;m Shrinidhi.
                <br />
                <span className="italic text-light-primary">A curious mind.</span>
                <br />
                A creative builder.
              </h1>

              <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
                I&apos;m an Artificial Intelligence and Machine Learning student exploring the intersection of
                technology, software development and visual design. I enjoy turning ideas into meaningful digital
                experiences.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3 rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
                >
                  <span>Explore My Work</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-2 bg-transparent text-charcoal border border-charcoal px-6 py-3 rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal cursor-pointer"
                >
                  <span>Get In Touch</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8 mt-4 border-t border-alabaster-grey">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-mono-md text-on-surface-muted uppercase">Focus 01</span>
                  <span className="font-body text-body-md font-semibold text-charcoal">AI/ML &amp; Software</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-mono-md text-on-surface-muted uppercase">Focus 02</span>
                  <span className="font-body text-body-md font-semibold text-charcoal">
                    UI/UX &amp; Editorial Craft
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-mono-md text-on-surface-muted uppercase">Community</span>
                  <span className="font-body text-body-md font-semibold text-charcoal">AiFI Core Team</span>
                </div>
              </div>
            </div>

            {/* Signature Dimensional Hexagonal Architecture Visual */}
            <div className="col-span-5 flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-square bg-light-surface-container-low border border-alabaster-grey rounded-sm p-8 flex items-center justify-center overflow-hidden">
                <div className="absolute top-4 left-4 font-mono text-mono-md text-on-surface-muted">
                  FIG. 01 — HEX ARCHITECTURE
                </div>
                <div className="absolute bottom-4 right-4 font-mono text-mono-md text-light-primary">TECH × DESIGN</div>

                <svg
                  viewBox="0 0 360 360"
                  className="w-full h-full animate-hex-float"
                  fill="none"
                  aria-label="Layered hexagonal architectural geometric illustration"
                >
                  <g className="animate-hex-spin" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                    <circle cx="180" cy="180" r="146" stroke="#D6D5CF" strokeWidth="1" strokeDasharray="4 6" />
                    <polygon points="180,32 308,106 308,254 180,328 52,254 52,106" stroke="#A5A69A" strokeWidth="1" />
                  </g>
                  <polygon
                    points="180,58 286,119 286,241 180,302 74,241 74,119"
                    fill="#E8DFD1"
                    stroke="#343047"
                    strokeWidth="1.5"
                  />
                  <path d="M180 58 L180 180 L286 241" stroke="#B58A78" strokeWidth="1.2" />
                  <path d="M180 180 L74 241" stroke="#B58A78" strokeWidth="1.2" />
                  <path
                    d="M180 58 L286 119 L180 180 L74 119 Z"
                    fill="#F5F1E9"
                    fillOpacity="0.7"
                    stroke="#343431"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="180,108 242,144 242,216 180,252 118,216 118,144"
                    fill="#713B52"
                    fillOpacity="0.12"
                    stroke="#713B52"
                    strokeWidth="2"
                  />
                  <polygon points="180,146 209,163 209,197 180,214 151,197 151,163" fill="#343047" />
                  <circle cx="180" cy="180" r="7" fill="#F5F1E9" />
                  <circle cx="180" cy="58" r="3.5" fill="#713B52" />
                  <circle cx="286" cy="241" r="3.5" fill="#343047" />
                  <circle cx="74" cy="241" r="3.5" fill="#B58A78" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Projects Preview Below Hero */}
        <section className="max-w-7xl mx-auto px-page-margin py-16">
          <div className="flex items-end justify-between border-b border-alabaster-grey pb-6 mb-10 gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-md text-light-primary uppercase">02 / Selected Work Preview</span>
              <h2 className="font-headline text-headline-lg text-charcoal">
                Things I&apos;ve imagined, built and brought to life.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="inline-flex items-center gap-2 font-mono text-mono-md text-charcoal hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View All Five Projects</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-12 gap-6 items-stretch">
            {/* Featured 01: RushPass */}
            <article
              onClick={() => onNavigate('case-rushpass')}
              className="col-span-5 bg-light-surface-container-low border border-alabaster-grey hover:border-charcoal rounded-sm p-6 flex flex-col justify-between gap-6 cursor-pointer transition-colors duration-state-change group"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-mono-md text-light-primary uppercase">01 / Smart Mobility</span>
                  <span className="font-mono text-mono-md text-on-surface-muted">Web App</span>
                </div>
                <div className="w-full h-44 bg-light-surface border border-alabaster-grey rounded-xs p-2 grid grid-cols-2 gap-2 overflow-hidden">
                  <SafeImage
                    src={RUSHPASS_SCREENS[0].src}
                    alt="RushPass Passenger Home screen"
                    className="w-full h-full object-contain transition-transform duration-state-change group-hover:scale-105"
                  />
                  <SafeImage
                    src={RUSHPASS_SCREENS[8].src}
                    alt="RushPass Conductor Dashboard screen"
                    className="w-full h-full object-contain transition-transform duration-state-change group-hover:scale-105"
                  />
                </div>
                <h3 className="font-headline text-headline-md text-charcoal">RushPass</h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  Rethinking the bus passenger experience with real-time crowding visibility and passenger-conductor
                  workflows.
                </p>
              </div>
              <div className="pt-4 border-t border-alabaster-grey flex items-center justify-between">
                <span className="font-mono text-mono-md text-charcoal">Read Case Study</span>
                <span className="material-symbols-outlined text-light-primary text-lg" aria-hidden="true">
                  arrow_outward
                </span>
              </div>
            </article>

            {/* Featured 02: TaskFlow */}
            <article
              onClick={() => onNavigate('case-taskflow')}
              className="col-span-4 bg-light-surface border border-alabaster-grey hover:border-charcoal rounded-sm p-6 flex flex-col justify-between gap-6 cursor-pointer transition-colors duration-state-change group"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-mono-md text-on-surface-muted uppercase">02 / Productivity</span>
                  <span className="font-mono text-mono-md text-on-surface-muted">React + Supabase</span>
                </div>
                <div className="w-full h-44 bg-light-surface-container-low border border-alabaster-grey rounded-xs p-2 flex items-center justify-center overflow-hidden">
                  <SafeImage
                    src={TASKFLOW_SCREENS[0].src}
                    alt="TaskFlow Dashboard interface"
                    className="w-full h-full object-contain transition-transform duration-state-change group-hover:scale-105"
                  />
                </div>
                <h3 className="font-headline text-headline-md text-charcoal">TaskFlow</h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  Focused task organisation and workflow management powered by Supabase integration.
                </p>
              </div>
              <div className="pt-4 border-t border-alabaster-grey flex items-center justify-between">
                <span className="font-mono text-mono-md text-charcoal">Read Case Study</span>
                <span className="material-symbols-outlined text-light-primary text-lg" aria-hidden="true">
                  arrow_outward
                </span>
              </div>
            </article>

            {/* Typography-led Quick Index for 03–05 */}
            <div className="col-span-3 flex flex-col justify-between gap-4">
              <button
                type="button"
                onClick={() => onNavigate('case-medverify')}
                className="flex-1 text-left bg-light-surface border border-alabaster-grey rounded-sm p-5 flex flex-col justify-between hover:border-charcoal transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-mono text-mono-md text-on-surface-muted">03 / Healthcare AI</span>
                <h3 className="font-headline text-headline-sm text-charcoal">MedVerify</h3>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('case-compliance')}
                className="flex-1 text-left bg-light-surface border border-alabaster-grey rounded-sm p-5 flex flex-col justify-between hover:border-charcoal transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-mono text-mono-md text-on-surface-muted">04 / Smart India Hackathon</span>
                <h3 className="font-headline text-headline-sm text-charcoal">AI Compliance Engine</h3>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('case-vaccination')}
                className="flex-1 text-left bg-light-surface-container-low border border-alabaster-grey rounded-sm p-5 flex flex-col justify-between hover:border-charcoal transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-mono text-mono-md text-light-primary">05 / Healthcare App</span>
                <h3 className="font-headline text-headline-sm text-charcoal">Vaccination Management</h3>
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
