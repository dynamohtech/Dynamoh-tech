import SectionHeader from "./SectionHeader";
import ProjectForm from "./ProjectForm";

const goodFit = [
  "You process invoices or forms by hand",
  "You run Odoo or Dynamics 365 and need changes",
  "You're an agency that needs an automation partner",
];

export default function StartProject() {
  return (
    <section
      id="start-a-project"
      className="section border-t border-line">
      <div className="container-page">
        <SectionHeader
          eyebrow="Work with me"
          title="Start a project"
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14 items-start">
        <div>
          <p className="text-ink-soft text-lg leading-relaxed">
            Describe the process. I'll reply within a day or two.
          </p>

          <div className="mt-8 card px-6 py-5">
            <p className="text-sm text-ink-faint mb-3">A good fit if</p>
            <ul className="space-y-2.5">
              {goodFit.map((item) => (
                <li key={item} className="flex gap-3 text-ink-soft leading-relaxed">
                  <span aria-hidden="true" className="text-accent-strong">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

          <div className="card p-6 md:p-8">
            <ProjectForm />
          </div>
        </div>
      </div>
    </section>
  );
}
