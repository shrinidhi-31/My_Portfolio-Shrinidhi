import { useEffect, useState } from 'react';
import type { ScreenMedia } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface MediaLightboxProps {
  isOpen: boolean;
  projectTitle: string;
  projectFooterLabel: string;
  screens: ScreenMedia[];
  currentIndex: number;
  onSelectIndex: (idx: number) => void;
  onClose: () => void;
}

export function MediaLightbox({
  isOpen,
  projectTitle,
  projectFooterLabel,
  screens,
  currentIndex,
  onSelectIndex,
  onClose,
}: MediaLightboxProps) {
  const [mediaMode, setMediaMode] = useState<'screenshots' | 'video'>('screenshots');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((currentIndex + 1) % screens.length);
      if (e.key === 'ArrowLeft') onSelectIndex((currentIndex - 1 + screens.length) % screens.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, currentIndex, screens.length, onClose, onSelectIndex]);

  useEffect(() => {
    if (isOpen) {
      setMediaMode('screenshots');
    }
  }, [isOpen]);

  if (!isOpen || screens.length === 0) return null;

  const active = screens[currentIndex] || screens[0];
  const counterText = `${String(currentIndex + 1).padStart(2, '0')} / ${String(screens.length).padStart(2, '0')}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} enlarged screenshot gallery`}
      className="fixed inset-0 z-50 bg-light-secondary text-light-on-secondary flex flex-col justify-between p-page-margin-mobile md:p-page-margin overflow-y-auto"
    >
      {/* Top Bar */}
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4 border-b border-muted-olive pb-4">
        <div className="flex flex-wrap items-center gap-3 md:gap-4 min-w-0">
          <span className="font-mono text-mono-md text-warm-beige uppercase whitespace-nowrap">
            Media Inspector
          </span>
          <span className="font-headline text-headline-sm text-light-on-secondary truncate">
            {projectTitle} — {active.title}
          </span>
        </div>
        <div className="flex items-center gap-3 md:gap-4 shrink-0">
          <span className="hidden sm:inline font-mono text-mono-md text-porcelain tabular-nums">
            FRAME {counterText}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-muted-olive text-light-on-secondary font-mono text-mono-md hover:bg-light-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              close
            </span>
            <span>Close Viewer</span>
          </button>
        </div>
      </div>

      {/* Main Stage */}
      <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col justify-center gap-6 py-6 min-h-0">
        <div className="grid grid-cols-12 gap-4 md:gap-8 items-center">
          <div className="hidden md:flex col-span-1 justify-center">
            <button
              type="button"
              onClick={() => onSelectIndex((currentIndex - 1 + screens.length) % screens.length)}
              aria-label="Previous screenshot"
              className="w-12 h-12 rounded-sm border border-muted-olive flex items-center justify-center text-light-on-secondary hover:bg-light-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_back
              </span>
            </button>
          </div>

          <div className="col-span-12 md:col-span-10 bg-light-surface text-charcoal rounded-sm p-3 md:p-6 flex flex-col gap-4">
            {mediaMode === 'screenshots' ? (
              <div className="w-full h-64 sm:h-80 md:h-[54vh] bg-light-surface-container-low border border-alabaster-grey rounded-xs p-2 md:p-3 flex items-center justify-center overflow-hidden">
                <SafeImage
                  src={active.src}
                  alt={`${projectTitle} ${active.title}`}
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="w-full h-64 sm:h-80 md:h-[54vh] bg-light-surface-container-low border border-dashed border-grey-olive rounded-xs p-6 flex flex-col items-center justify-center text-center gap-3">
                <span className="material-symbols-outlined text-3xl text-light-primary" aria-hidden="true">
                  videocam_off
                </span>
                <p className="font-headline text-headline-sm text-charcoal">
                  Interactive Video Demo Slot
                </p>
                <p className="font-body text-body-sm text-on-surface-muted max-w-md">
                  No video recording has been attached for {projectTitle} yet. Use the Screenshots view to inspect every captured application interface frame.
                </p>
                <button
                  type="button"
                  onClick={() => setMediaMode('screenshots')}
                  className="mt-2 px-4 py-2 rounded-sm bg-light-secondary text-light-on-secondary font-mono text-mono-md hover:bg-light-primary transition-colors cursor-pointer"
                >
                  Return to Screenshots
                </button>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-alabaster-grey">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-mono-sm text-light-primary uppercase">{active.tag}</span>
                <span className="font-body text-body-sm md:text-body-md text-charcoal">
                  {active.caption}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setMediaMode('screenshots')}
                  className={`px-3.5 py-1.5 rounded-sm font-mono text-mono-md transition-colors cursor-pointer ${
                    mediaMode === 'screenshots'
                      ? 'bg-light-secondary text-light-on-secondary'
                      : 'border border-alabaster-grey bg-light-surface-container-low text-charcoal hover:border-charcoal'
                  }`}
                >
                  Screenshots
                </button>
                <button
                  type="button"
                  onClick={() => setMediaMode('video')}
                  className={`px-3.5 py-1.5 rounded-sm font-mono text-mono-md transition-colors cursor-pointer ${
                    mediaMode === 'video'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-alabaster-grey bg-light-surface-container-low text-on-surface-muted hover:border-charcoal'
                  }`}
                >
                  Video Demo
                </button>
              </div>
            </div>
          </div>

          <div className="hidden md:flex col-span-1 justify-center">
            <button
              type="button"
              onClick={() => onSelectIndex((currentIndex + 1) % screens.length)}
              aria-label="Next screenshot"
              className="w-12 h-12 rounded-sm border border-muted-olive flex items-center justify-center text-light-on-secondary hover:bg-light-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Prev/Next */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          <button
            type="button"
            onClick={() => onSelectIndex((currentIndex - 1 + screens.length) % screens.length)}
            className="min-h-12 rounded-sm border border-muted-olive flex items-center justify-center gap-2 font-mono text-mono-md text-light-on-secondary cursor-pointer"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_back
            </span>
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectIndex((currentIndex + 1) % screens.length)}
            className="min-h-12 rounded-sm border border-muted-olive flex items-center justify-center gap-2 font-mono text-mono-md text-light-on-secondary cursor-pointer"
          >
            <span>Next</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Thumbnail Strip */}
        <div className="max-w-5xl mx-auto w-full grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 md:gap-3">
          {screens.map((screen, idx) => {
            const selected = idx === currentIndex;
            return (
              <button
                key={screen.shortLabel}
                type="button"
                onClick={() => {
                  setMediaMode('screenshots');
                  onSelectIndex(idx);
                }}
                aria-label={`View ${screen.title}`}
                className={`rounded-sm p-1 bg-light-surface transition-all cursor-pointer ${
                  selected
                    ? 'border-2 border-dusty-rose opacity-100'
                    : 'border border-muted-olive opacity-75 hover:opacity-100'
                }`}
              >
                <div className="w-full h-14 md:h-16 flex items-center justify-center overflow-hidden">
                  <SafeImage
                    src={screen.src}
                    alt={screen.title}
                    className="w-full h-full object-contain"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl w-full mx-auto border-t border-muted-olive pt-4 flex items-center justify-between font-mono text-mono-md text-grey-olive">
        <span>{projectFooterLabel}</span>
        <span className="tabular-nums">{counterText}</span>
      </div>
    </div>
  );
}
