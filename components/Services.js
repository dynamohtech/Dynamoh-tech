import SectionHeader from "./SectionHeader";
const services = [
  {
    name: "AI agents & n8n workflows",
    description:
      "Workflows and AI agents that pull data in, decide with an LLM, and push results into the tools your team already uses, including lead scoring and Telegram bots with admin approval. On n8n Cloud or self-hosted n8n (Docker on a VPS), or Make and Zapier if that's what you run.",
    stack: "n8n · Make · Zapier · OpenAI · Gemini · Groq · Telegram Bot API",
  },
  {
    name: "ERP integration & custom modules",
    description:
      "Odoo customization (Studio, modules, reports) and Dynamics 365 Finance & Operations data work: connecting your ERP to other systems through APIs, OData, XML-RPC or n8n, and building the modules it doesn't have.",
    stack: "Odoo 19 · Odoo.sh · Dynamics 365 F&O · Python · PostgreSQL",
  },
  {
    name: "Invoice & document processing",
    description:
      "Apps that read invoices, receipts and forms (PDFs, scans or photos) with an LLM, check them against your ERP, and send anything uncertain to a person to review instead of letting it through.",
    stack: "Gemini · Azure OpenAI · OCR · review queues · Node.js · PostgreSQL",
  },
  {
    name: "Cloud data pipelines",
    description:
      "Scheduled syncs between cloud and on-prem databases, reconciliation checks and morning email reports, on Azure or AWS.",
    stack: "Azure SQL · SQL Server · AWS Lambda · DynamoDB · Docker",
  },
  {
    name: "Web & mobile apps",
    description:
      "Front ends for when a process needs its own screen: review queues, dashboards, client portals, internal tools, and offline-first Android apps. WordPress when a CMS is the better fit.",
    stack: "Next.js · React · TypeScript · React Native · Capacitor · Supabase · Vercel",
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
          title="What I can build for you"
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
              Describe the process you want automated and I'll tell you how I'd approach it.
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
                <p className="mt-1 text-sm text-ink-soft leading-relaxed">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
