import SectionHeader from "./SectionHeader";
export default function Teaching() {
  return (
    <section id="teaching" className="section border-t border-line">
      <div className="container-page">
        <SectionHeader
          eyebrow="Teaching"
          title="I also teach"
        />

        <div className="card max-w-3xl p-6 md:p-10">
          <p className="text-ink-soft text-lg leading-relaxed">
            I teach AI automation to beginners, including a 7-phase programme
            for secondary-school students in Lagos.
          </p>

          <div className="mt-8">
            <div className="flex gap-1.5" aria-hidden="true">
              {Array.from({ length: 7 }).map((_, i) => (
                <span key={i} className="h-1.5 flex-1 rounded-full bg-accent" />
              ))}
            </div>
            <p className="mt-3 text-sm text-ink-faint">
              7 phases, with slides and workbooks.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
