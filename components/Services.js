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
    <section id="services" className="container-page py-20 md:py-28 border-t border-line">
      <div className="grid md:grid-cols-[minmax(0,14rem)_1fr] gap-8 md:gap-16">
        <div>
          <h2 className="font-display font-semibold text-2xl text-ink md:sticky md:top-24">
            Services
          </h2>
        </div>

        <div className="min-w-0">
          <div className="divide-y divide-line border-y border-line">
            {services.map((service) => (
              <div
                key={service.name}
                className="py-7 grid sm:grid-cols-[minmax(0,15rem)_1fr] gap-2 sm:gap-8 -mx-4 px-4 rounded-sm hover:bg-surface/50 transition-colors"
              >
                <h3 className="font-display font-medium text-ink text-lg">
                  {service.name}
                </h3>
                <div>
                  <p className="measure text-ink-soft leading-relaxed">
                    {service.description}
                  </p>
                  <p className="mt-3 font-mono text-xs text-ink-faint">
                    {service.stack}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <h3 className="font-display font-medium text-lg text-ink mb-6">
              How I work
            </h3>
            <ol className="grid sm:grid-cols-2 gap-x-10 gap-y-7">
              {principles.map((item, index) => (
                <li key={item.title} className="flex gap-4">
                  <span className="font-mono text-sm text-accent-strong pt-0.5">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-medium text-ink">{item.title}</p>
                    <p className="mt-1 text-ink-soft leading-relaxed">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
