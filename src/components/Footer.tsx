import type { RouteId } from '../data/portfolioData';

interface FooterProps {
  currentRoute: RouteId;
}

const FOOTER_RIGHT_LABEL: Record<RouteId, string> = {
  overview: 'THE EDITORIAL ARCHITECT',
  work: '02 / SELECTED WORK',
  about: '03 / ABOUT & SKILLS',
  beyond: '04 / BEYOND CODE',
  contact: 'THE EDITORIAL ARCHITECT',
  'case-rushpass': 'CASE STUDY — RUSHPASS',
  'case-taskflow': 'CASE STUDY — TASKFLOW',
  'case-medverify': 'CASE STUDY — MEDVERIFY',
  'case-compliance': 'CASE STUDY — AI COMPLIANCE ENGINE',
  'case-vaccination': 'CASE STUDY — VACCINATION MANAGEMENT',
};

export function Footer({ currentRoute }: FooterProps) {
  const leftLabel =
    currentRoute === 'contact'
      ? '© 2026 SHRINIDHI S BADIGER — REVA UNIVERSITY, BENGALURU'
      : currentRoute === 'overview'
        ? '© 2026 SHRINIDHI S BADIGER — BENGALURU'
        : '© 2026 SHRINIDHI S BADIGER';

  return (
    <footer className="border-t border-alabaster-grey bg-light-surface">
      <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin py-5 md:py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <span className="font-mono text-mono-md text-on-surface-muted">{leftLabel}</span>
        <span className="font-mono text-mono-md text-on-surface-muted">
          {FOOTER_RIGHT_LABEL[currentRoute]}
        </span>
      </div>
    </footer>
  );
}
