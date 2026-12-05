import { SKILL_GROUPS, STUDIO_IMAGE_URL } from '../data/portfolioData';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin-mobile md:px-page-margin py-8 md:py-16 flex flex-col gap-8 md:gap-16">
      {/* Editorial Bio Split */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 border-b border-alabaster-grey pb-6 md:pb-14 items-center">
        <div className="md:col-span-7 flex flex-col gap-4 md:gap-6">
          <span className="font-mono text-mono-md text-light-primary uppercase tracking-widest">
            03 / About &amp; Toolkit
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
            I&apos;m Shrinidhi S Badiger, a B.Tech Artificial Intelligence and Machine Learning student at REVA
            University.
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-muted max-w-prose">
            I&apos;m interested in building meaningful software experiences, exploring AI/ML and creating visually
            engaging digital interfaces.
          </p>
          <div className="hidden md:flex bg-light-surface-container-low border border-alabaster-grey rounded-sm p-6 flex-col gap-2">
            <span className="font-mono text-mono-md text-light-primary uppercase">Education</span>
            <h2 className="font-headline text-headline-sm text-charcoal">
              B.Tech in Artificial Intelligence &amp; Machine Learning
            </h2>
            <span className="font-body text-body-md text-on-surface-muted">REVA University, Bengaluru</span>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="bg-light-surface-container-low border border-alabaster-grey rounded-sm p-4">
            <SafeImage
              src={STUDIO_IMAGE_URL}
              alt="REVA University campus atrium during a student technical event"
              className="w-full h-52 md:h-96 object-cover rounded-xs"
            />
          </div>
        </div>
      </section>

      {/* Mobile Education & Interests (matches 09_About___Skills_Mobile.html) */}
      <section className="flex md:hidden flex-col gap-3">
        <div className="bg-light-surface-container-low border border-alabaster-grey rounded-sm p-5 flex flex-col gap-1">
          <span className="font-mono text-mono-md text-light-primary uppercase">Education</span>
          <h2 className="font-headline text-headline-sm text-charcoal">
            B.Tech Artificial Intelligence &amp; Machine Learning
          </h2>
          <span className="font-body text-body-sm text-on-surface-muted">REVA University, Bengaluru</span>
        </div>

        <div className="bg-light-surface border border-alabaster-grey rounded-sm p-5 flex flex-col gap-1">
          <span className="font-mono text-mono-md text-light-primary uppercase">Technology &amp; Creative Focus</span>
          <p className="font-body text-body-sm text-on-surface-muted">
            AI/ML fundamentals, full-stack web applications, UI/UX design, and editorial visual systems.
          </p>
        </div>
      </section>

      {/* Desktop Interests Trio (matches 08_About___Skills_Desktop.html) */}
      <section className="hidden md:grid grid-cols-12 gap-6 border-b border-alabaster-grey pb-14">
        <article className="col-span-4 bg-light-surface border border-alabaster-grey rounded-sm p-6 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">Technology Interests</span>
          <h2 className="font-headline text-headline-sm text-charcoal">AI/ML &amp; Software Systems</h2>
          <p className="font-body text-body-md text-on-surface-muted">
            Exploring machine learning fundamentals, agentic workflows, and clean full-stack web engineering.
          </p>
        </article>
        <article className="col-span-4 bg-light-surface-container-low border border-alabaster-grey rounded-sm p-6 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-light-primary uppercase">Creative Interests</span>
          <h2 className="font-headline text-headline-sm text-charcoal">UI/UX &amp; Editorial Design</h2>
          <p className="font-body text-body-md text-on-surface-muted">
            Crafting expressive typography, architectural layouts, visual systems, and thoughtful digital media.
          </p>
        </article>
        <article className="col-span-4 bg-light-secondary text-light-on-secondary rounded-sm p-6 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-warm-beige uppercase">Personal Interests</span>
          <h2 className="font-headline text-headline-sm text-light-on-secondary">Curiosity &amp; Community</h2>
          <p className="font-body text-body-md text-porcelain">
            Collaborating on campus tech events, visual storytelling, and learning across engineering and design
            disciplines.
          </p>
        </article>
      </section>

      {/* Organised Skill Groups (No percentage bars) */}
      <section className="flex flex-col gap-4 md:gap-8">
        <div className="flex flex-col gap-2">
          <span className="hidden md:block font-mono text-mono-md text-light-primary uppercase">Skills &amp; Toolkit</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
            <span className="md:hidden">Skills &amp; Toolkit</span>
            <span className="hidden md:inline">Disciplines &amp; Technologies</span>
          </h2>
        </div>

        {/* Desktop 5-col grid */}
        <div className="hidden md:grid grid-cols-5 gap-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className={`${
                group.accent ? 'bg-light-surface-container-low' : 'bg-light-surface'
              } border border-alabaster-grey rounded-sm p-5 flex flex-col gap-4`}
            >
              <span className="font-mono text-mono-md text-light-primary uppercase border-b border-alabaster-grey pb-2">
                {group.category}
              </span>
              <ul className="flex flex-col gap-2 font-body text-body-md text-charcoal">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile 2-col compact grid */}
        <div className="grid md:hidden grid-cols-2 gap-3">
          <div className="bg-light-surface border border-alabaster-grey rounded-sm p-4 flex flex-col gap-2">
            <span className="font-mono text-mono-md text-light-primary uppercase">Programming</span>
            <span className="font-body text-body-sm text-charcoal">C, Python</span>
          </div>
          <div className="bg-light-surface border border-alabaster-grey rounded-sm p-4 flex flex-col gap-2">
            <span className="font-mono text-mono-md text-light-primary uppercase">Database</span>
            <span className="font-body text-body-sm text-charcoal">MySQL, Supabase</span>
          </div>
          <div className="col-span-2 bg-light-surface-container-low border border-alabaster-grey rounded-sm p-4 flex flex-col gap-2">
            <span className="font-mono text-mono-md text-light-primary uppercase">Frontend</span>
            <span className="font-body text-body-sm text-charcoal">HTML, CSS, JavaScript, React</span>
          </div>
          <div className="bg-light-surface border border-alabaster-grey rounded-sm p-4 flex flex-col gap-2">
            <span className="font-mono text-mono-md text-light-primary uppercase">Tools</span>
            <span className="font-body text-body-sm text-charcoal">Git, GitHub, VS Code, Canva</span>
          </div>
          <div className="bg-light-secondary text-light-on-secondary rounded-sm p-4 flex flex-col gap-2">
            <span className="font-mono text-mono-md text-warm-beige uppercase">Other</span>
            <span className="font-body text-body-sm text-porcelain">UI/UX Design, Prompt Engineering</span>
          </div>
        </div>
      </section>
    </main>
  );
}
