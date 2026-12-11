import SectionHeader from "./SectionHeader";
const services = [
  {
    name: "AI agents & n8n workflows",
    description:
      "Workflows and agents that move data and make decisions for your team.",
    stack: "n8n · Make · Zapier · OpenAI · Gemini",
  },
  {
    name: "ERP integration & custom modules",
    description:
      "Odoo and Dynamics 365 customization, integrations and new modules.",
    stack: "Odoo · Dynamics 365 · Python",
  },
  {
    name: "Invoice & document processing",
    description:
      "AI that reads invoices and forms and checks them against your ERP.",
    stack: "Gemini · Azure OpenAI · Node.js",
  },
  {
    name: "Cloud data pipelines",
    description:
      "Scheduled syncs, reconciliation checks and daily reports on Azure or AWS.",
    stack: "Azure SQL · SQL Server · AWS",
  },
  {
    name: "Web & mobile apps",
    description:
      "Dashboards, portals, internal tools and offline Android apps.",
    stack: "Next.js · React · Capacitor",
  },
];

const principles = [
  {
    title: "Process first",
    body: "Before building, I map how the work happens today and where the time goes.",
  },
  {
    title: "A clear definition of done",
    body: "We agree what the finished system must do before I start, so there are no surprises.",
  },
  {
    title: "Tested on real data",
    body: "Every build is tested against your real records and edge cases, not just a clean demo.",
  },
  {
    title: "Handed over properly",
    body: "You get handover notes and a walkthrough video, and the build is modular so it's easy to extend.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section border-t border-line">
      <div className="container-page">
        <SectionHeader
          eyebrow="Services"
          title="What I do"
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div key={service.name} className="card card-hover flex flex-col p-6">
              <span className="font-mono text-sm text-accent-strong">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display font-semibold text-ink text-xl">{service.name}</h3>
              <p className="mt-3 flex-1 text-ink-soft leading-relaxed">{service.description}</p>
              <p className="mt-5 font-mono text-xs text-ink-faint leading-relaxed">{service.stack}</p>
            </div>
          ))}

          <a
            href="#start-a-project"
            className="card card-hover flex flex-col justify-between p-6 bg-accent-soft"
          >
            <span className="font-display font-semibold text-ink text-xl">Not sure which fits?</span>
            <span className="mt-3 text-ink-soft leading-relaxed">
              Tell me the problem and I'll suggest an approach.
            </span>
            <span className="mt-5 text-accent-strong font-medium">Start a project ↓</span>
          </a>
        </div>

        <div className="mt-16">
          <h3 className="font-display font-semibold text-xl text-ink mb-6">How I work</h3>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item, index) => (
              <li key={item.title} className="card p-5">
                <span className="font-mono text-sm text-accent-strong">
                  Step {index + 1}
                </span>
                <p className="mt-2 font-medium text-ink">{item.title}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
