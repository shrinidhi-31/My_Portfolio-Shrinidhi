import type { RouteId } from '../data/portfolioData';

interface EditorialProjectPageProps {
  projectKey: 'medverify' | 'compliance';
  onNavigate: (route: RouteId) => void;
}

const EDITORIAL_ENTRIES = {
  medverify: {
    kicker: '03 — Healthcare / AI · Editorial Entry',
    title: 'MedVerify',
    subtitle: 'Verification clarity and human-centered clinical information design.',
    theme: 'light' as const,
    overview:
      'MedVerify is a healthcare and artificial intelligence concept exploring how clinical verification records and medication checks can be presented with calm typographic hierarchy and zero visual ambiguity.',
    problem:
      'Healthcare verification workflows often bury critical confirmation signals inside dense, error-prone tables that slow down review.',
    approach:
      'A typography-led editorial architecture prioritizing immediate legibility, structured verification states, and clear human-in-the-loop checkpoints.',
    disciplines: ['Healthcare Information Design', 'AI Verification Concepts', 'Editorial UI Architecture'],
    nextLabel: '04. AI Compliance Engine',
    nextRoute: 'case-compliance' as RouteId,
  },
  compliance: {
    kicker: '04 — AI / Smart India Hackathon · Editorial Entry',
    title: 'AI Compliance Engine',
    subtitle: 'Structured compliance review workflows powered by artificial intelligence.',
    theme: 'dark' as const,
    overview:
      'An artificial intelligence exploration developed for Smart India Hackathon addressing structured compliance review workflows across policy documents and audit checklists.',
    problem:
      'Manual compliance checks across lengthy regulatory guidelines require repetitive cross-referencing and create inconsistent review outcomes.',
    approach:
      'Designed an AI-assisted review pipeline framing clause extraction, audit evidence traceability, and reviewer sign-off in a disciplined multi-step workflow.',
    disciplines: ['Smart India Hackathon', 'AI/ML Workflow Design', 'Compliance Architecture'],
    nextLabel: '05. Vaccination Management System',
    nextRoute: 'case-vaccination' as RouteId,
  },
};

export function EditorialProjectPage({ projectKey, onNavigate }: EditorialProjectPageProps) {
  const entry = EDITORIAL_ENTRIES[projectKey];
  const isDark = entry.theme === 'dark';

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin-mobile md:px-page-margin py-8 md:py-16 flex flex-col gap-10 md:gap-16">
      <section
        className={`rounded-sm p-6 md:p-12 border flex flex-col gap-5 ${
          isDark
            ? 'bg-light-secondary text-light-on-secondary border-muted-olive'
            : 'bg-light-surface-container-low text-charcoal border-charcoal'
        }`}
      >
        <span
          className={`font-mono text-mono-md uppercase tracking-widest ${
            isDark ? 'text-warm-beige' : 'text-light-primary'
          }`}
        >
          {entry.kicker}
        </span>
        <h1
          className={`font-display text-display-xl-mobile md:text-display-xl ${
            isDark ? 'text-light-on-secondary' : 'text-charcoal'
          }`}
        >
          {entry.title}
        </h1>
        <p
          className={`font-display text-headline-lg-mobile md:text-headline-lg italic ${
            isDark ? 'text-dusty-rose' : 'text-on-surface-muted'
          }`}
        >
          {entry.subtitle}
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 border-b border-alabaster-grey pb-10 md:pb-14">
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">Editorial Overview</span>
          <p className="font-body text-body-md text-on-surface-muted">{entry.overview}</p>
        </div>
        <div className="md:col-span-4 bg-light-surface-container-low border border-alabaster-grey rounded-sm p-6 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">Core Challenge</span>
          <p className="font-body text-body-md text-charcoal">{entry.problem}</p>
        </div>
        <div className="md:col-span-4 bg-light-surface border border-alabaster-grey rounded-sm p-6 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">Architectural Approach</span>
          <p className="font-body text-body-md text-charcoal">{entry.approach}</p>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <span className="font-mono text-mono-md text-light-primary uppercase">Focus Disciplines</span>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-mono-md text-charcoal">
          {entry.disciplines.map((d, idx) => (
            <span key={d} className="inline-flex items-center gap-4">
              <span>{d}</span>
              {idx < entry.disciplines.length - 1 && (
                <span className="text-grey-olive" aria-hidden="true">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </section>

      <section className="border-t border-alabaster-grey pt-8 md:pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-md text-on-surface-muted uppercase">Next Project</span>
          <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal">
            {entry.nextLabel}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => onNavigate(entry.nextRoute)}
          className="inline-flex items-center justify-center gap-2 bg-light-secondary text-light-on-secondary px-6 py-3 rounded-sm font-label text-label-lg hover:bg-light-primary transition-colors cursor-pointer"
        >
          <span>Continue</span>
          <span className="material-symbols-outlined text-base" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </section>
    </main>
  );
}
