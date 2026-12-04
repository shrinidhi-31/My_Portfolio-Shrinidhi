import { useEffect, useState } from 'react';
import type { RouteId } from '../data/portfolioData';

interface HeaderProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId) => void;
}

const ROUTE_INDEX_CODE: Record<RouteId, string> = {
  overview: '01/05',
  work: '02/05',
  'case-rushpass': '02/05',
  'case-taskflow': '02/05',
  'case-medverify': '02/05',
  'case-compliance': '02/05',
  'case-vaccination': '02/05',
  about: '03/05',
  beyond: '04/05',
  contact: '05/05',
};

const CASE_STUDY_META: Partial<Record<RouteId, string>> = {
  'case-rushpass': 'Case Study 01 / 05',
  'case-taskflow': 'Case Study 02 / 05',
  'case-medverify': 'Case Study 03 / 05',
  'case-compliance': 'Case Study 04 / 05',
  'case-vaccination': 'Case Study 05 / 05',
};

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [overlayOpen, setOverlayOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && overlayOpen) {
        setOverlayOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [overlayOpen]);

  const isCaseStudy = Boolean(CASE_STUDY_META[currentRoute]);

  const handleLinkClick = (route: RouteId) => {
    setOverlayOpen(false);
    onNavigate(route);
  };

  const navItems: { id: RouteId; label: string; overlayLabel: string }[] = [
    { id: 'overview', label: '01 / Overview', overlayLabel: '01. Overview & Philosophy' },
    { id: 'work', label: '02 / Work', overlayLabel: '02. Selected Work (05)' },
    { id: 'about', label: '03 / About', overlayLabel: '03. About & Toolkit' },
    { id: 'beyond', label: '04 / Beyond Code', overlayLabel: '04. Beyond Code & AiFI' },
    { id: 'contact', label: '05 / Contact', overlayLabel: '05. Start a Conversation' },
  ];

  const isNavActive = (id: RouteId) => {
    if (id === 'work' && isCaseStudy) return true;
    return currentRoute === id;
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-light-surface border-b border-alabaster-grey">
        {/* Desktop Header */}
        <div className="hidden md:flex max-w-7xl mx-auto px-page-margin h-20 items-center justify-between gap-6">
          {isCaseStudy ? (
            <>
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex items-center gap-2 font-mono text-mono-md text-charcoal hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_back
                </span>
                <span>Back to Selected Work</span>
              </button>
              <span className="font-mono text-mono-md text-light-primary uppercase whitespace-nowrap shrink-0">
                {CASE_STUDY_META[currentRoute]}
              </span>
              <button
                type="button"
                onClick={() => setOverlayOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-alabaster-grey bg-light-surface-container-low text-charcoal font-mono text-mono-md hover:border-charcoal transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Open navigation overlay"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  apps
                </span>
                <span>Index</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onNavigate('overview')}
                className="flex items-center gap-3 group text-left whitespace-nowrap shrink-0 cursor-pointer"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-hidden="true"
                  className="text-light-primary transition-transform duration-state-change group-hover:rotate-30 shrink-0"
                >
                  <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" stroke="currentColor" strokeWidth="1.5" />
                  <polygon points="16,7 24,11.5 24,20.5 16,25 8,20.5 8,11.5" stroke="#343047" strokeWidth="1.2" />
                  <circle cx="16" cy="16" r="2.2" fill="#713B52" />
                </svg>
                <span className="font-mono text-mono-md text-charcoal tracking-widest uppercase">
                  SHRINIDHI S BADIGER
                </span>
              </button>

              <nav className="flex items-center gap-8" aria-label="Primary Navigation">
                {navItems.map((item) => {
                  const active = isNavActive(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className={`font-mono text-mono-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'text-light-primary border-b border-light-primary pb-0.5'
                          : 'text-on-surface-muted hover:text-charcoal'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={() => setOverlayOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-alabaster-grey bg-light-surface-container-low text-charcoal font-mono text-mono-md hover:border-charcoal transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Open navigation overlay"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  apps
                </span>
                <span>Index</span>
              </button>
            </>
          )}
        </div>

        {/* Compact Mobile Header */}
        <div className="flex md:hidden px-page-margin-mobile h-16 items-center justify-between">
          {isCaseStudy ? (
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="inline-flex items-center gap-2 font-mono text-mono-md text-charcoal hover:text-light-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_back
              </span>
              <span>Work</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" stroke="#713B52" strokeWidth="1.6" />
                <circle cx="16" cy="16" r="2.5" fill="#343047" />
              </svg>
              <span className="font-mono text-mono-md text-charcoal uppercase tracking-wider">SHRINIDHI</span>
            </button>
          )}

          <div className="flex items-center gap-3">
            <span className="font-mono text-mono-md text-light-primary">
              {isCaseStudy ? CASE_STUDY_META[currentRoute]?.replace('Case Study ', '') : ROUTE_INDEX_CODE[currentRoute]}
            </span>
            <button
              type="button"
              onClick={() => setOverlayOpen(true)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-alabaster-grey bg-light-surface-container-low text-charcoal cursor-pointer"
              aria-label="Open menu"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Expandable Navigation Overlay (Desktop & Mobile) */}
      {overlayOpen && (
        <div
          id="nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio navigation index"
          className="fixed inset-0 z-50 bg-light-secondary text-light-on-secondary flex flex-col justify-between p-page-margin-mobile md:p-page-margin overflow-y-auto"
        >
          <div className="max-w-7xl w-full mx-auto flex items-center justify-between border-b border-muted-olive pb-4 md:pb-6">
            <span className="font-mono text-mono-md uppercase tracking-widest text-dusty-rose">
              Editorial Index — Bengaluru
            </span>
            <button
              type="button"
              onClick={() => setOverlayOpen(false)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-muted-olive text-light-on-secondary font-mono text-mono-md hover:bg-light-primary transition-colors duration-state-change cursor-pointer"
              aria-label="Close navigation overlay"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                close
              </span>
              <span>Close</span>
            </button>
          </div>

          <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 py-8 md:py-12">
            <div className="md:col-span-7 flex flex-col gap-5 md:gap-6">
              {navItems.map((item) => {
                const active = isNavActive(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`text-left font-display text-display-lg-mobile md:text-display-lg transition-colors cursor-pointer ${
                      active ? 'text-dusty-rose' : 'text-light-on-secondary hover:text-dusty-rose'
                    }`}
                  >
                    {item.overlayLabel}
                  </button>
                );
              })}
            </div>
            <div className="md:col-span-5 flex flex-col justify-end gap-4 border-t md:border-t-0 md:border-l border-muted-olive pt-6 md:pt-0 md:pl-8">
              <span className="font-mono text-mono-md text-dusty-rose uppercase">Current Academic Base</span>
              <p className="font-body text-body-md text-porcelain">
                B.Tech Artificial Intelligence &amp; Machine Learning
                <br />
                REVA University, Bengaluru
              </p>
              <a
                href="mailto:shrinidhisbadiger@gmail.com"
                className="font-mono text-mono-md text-porcelain hover:text-dusty-rose transition-colors"
              >
                shrinidhisbadiger@gmail.com
              </a>
            </div>
          </div>

          <div className="max-w-7xl w-full mx-auto border-t border-muted-olive pt-4 md:pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-mono-md text-grey-olive">
            <span>AI/ML ENGINEERING + VISUAL DESIGN</span>
            <span>PORTFOLIO EDITION 2026</span>
          </div>
        </div>
      )}
    </>
  );
}
