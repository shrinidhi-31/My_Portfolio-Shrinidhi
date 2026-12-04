import { useEffect, useState } from 'react';
import {
  RUSHPASS_SCREENS,
  TASKFLOW_SCREENS,
  VAX_SCREENS,
  type RouteId,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface GallerySelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCaseStudy: (route: RouteId) => void;
}

const GALLERY_SETS = [
  {
    index: '01',
    category: 'Smart Mobility',
    title: 'RushPass',
    route: 'case-rushpass' as RouteId,
    img: RUSHPASS_SCREENS[0].src,
    screenCount: '11 Screens',
  },
  {
    index: '02',
    category: 'Productivity',
    title: 'TaskFlow',
    route: 'case-taskflow' as RouteId,
    img: TASKFLOW_SCREENS[0].src,
    screenCount: '08 Screens',
  },
  {
    index: '05',
    category: 'Healthcare App',
    title: 'Vaccination Management System',
    route: 'case-vaccination' as RouteId,
    img: VAX_SCREENS[0].src,
    screenCount: '08 Screens',
  },
];

export function GallerySelectorModal({
  isOpen,
  onClose,
  onOpenCaseStudy,
}: GallerySelectorModalProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const active = GALLERY_SETS[selectedIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Project gallery selector"
      className="fixed inset-0 z-50 bg-light-surface text-light-on-surface flex flex-col justify-between overflow-y-auto"
    >
      <header className="sticky top-0 z-10 bg-light-surface border-b border-alabaster-grey">
        <div className="max-w-3xl mx-auto px-page-margin-mobile md:px-8 h-16 flex items-center justify-between">
          <span className="font-mono text-mono-md text-light-primary uppercase">Gallery Selector</span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-alabaster-grey bg-light-surface-container-low text-charcoal hover:border-charcoal transition-colors cursor-pointer"
            aria-label="Close gallery"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-page-margin-mobile md:px-8 py-6 flex flex-col gap-6">
        {/* Active Image Preview */}
        <section className="bg-light-surface-container-low border border-alabaster-grey rounded-sm p-4 md:p-6 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-mono-md text-light-primary uppercase">
              Active Selection — {active.index}
            </span>
            <span className="font-mono text-mono-md text-on-surface-muted">{active.category}</span>
          </div>
          <div className="w-full h-56 sm:h-72 bg-light-surface border border-alabaster-grey rounded-xs p-2 flex items-center justify-center overflow-hidden">
            <SafeImage
              src={active.img}
              alt={`${active.title} preview`}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-charcoal">
              {active.title}
            </h2>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCaseStudy(active.route);
              }}
              className="inline-flex items-center gap-1 font-mono text-mono-md text-light-primary underline whitespace-nowrap cursor-pointer"
            >
              <span>Open Study</span>
              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                arrow_outward
              </span>
            </button>
          </div>
        </section>

        {/* Project Selection List */}
        <section className="flex flex-col gap-3">
          <span className="font-mono text-mono-md text-on-surface-muted uppercase">
            Select Project to Preview
          </span>

          {GALLERY_SETS.map((item, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={item.index}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`w-full text-left rounded-sm p-4 flex items-center justify-between transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-light-secondary text-light-on-secondary'
                    : 'bg-light-surface border border-alabaster-grey text-charcoal hover:border-charcoal'
                }`}
              >
                <div className="flex flex-col">
                  <span
                    className={`font-mono text-mono-md ${
                      isSelected ? 'text-warm-beige' : 'text-on-surface-muted'
                    }`}
                  >
                    {item.index} / {item.category} · {item.screenCount}
                  </span>
                  <span
                    className={`font-headline text-headline-sm ${
                      isSelected ? 'text-light-on-secondary' : 'text-charcoal'
                    }`}
                  >
                    {item.title}
                  </span>
                </div>
                <span
                  className={`material-symbols-outlined ${
                    isSelected ? 'text-warm-beige' : 'text-charcoal'
                  }`}
                  aria-hidden="true"
                >
                  {isSelected ? 'visibility' : 'arrow_forward'}
                </span>
              </button>
            );
          })}
        </section>
      </main>

      <footer className="border-t border-alabaster-grey">
        <div className="max-w-3xl mx-auto px-page-margin-mobile md:px-8 py-4 flex items-center justify-between">
          <span className="font-mono text-mono-md text-on-surface-muted">GALLERY PREVIEW</span>
          <span className="font-mono text-mono-md text-on-surface-muted">03 SCREENSHOT SETS</span>
        </div>
      </footer>
    </div>
  );
}
