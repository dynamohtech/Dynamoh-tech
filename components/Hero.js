import TerminalCard from "./TerminalCard";

const stats = [
  { value: "60+", label: "client projects since 2022" },
  { value: "2", label: "ERPs integrated: Odoo and Dynamics 365" },
  { value: "700+", label: "automated tests in my ERP" },
  { value: "2", label: "Android apps built" },
];

const jumps = [
  { href: "#work", label: "Dynamic ERP" },
  { href: "#work", label: "Invoice reconciliation" },
  { href: "#work", label: "Budget & Shop Book" },
  { href: "#open-source", label: "Open source" },
];

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-16 md:pt-36 md:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />

      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.9fr] lg:gap-16 items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 text-xs text-ink-soft">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Open to remote roles and contracts
            </p>

            <h1 className="mt-6 font-display font-semibold text-ink tracking-tight text-[2.4rem] leading-[1.1] sm:text-5xl md:text-6xl md:leading-[1.05]">
              I build <span className="text-gradient">AI agents, ERP integrations</span> and the apps
              around them.
            </h1>

            <p className="mt-6 max-w-xl text-ink-soft text-lg leading-relaxed">
              Systems and automation engineer in Lagos. I connect Odoo, Dynamics
              365, CRMs and databases with n8n workflows, AI agents and cloud data
              pipelines, so your team stops keying in invoices, moving data by
              hand and chasing leads.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn-primary">
                See my work
              </a>
              <a href="#start-a-project" className="btn-secondary">
                Start a project
              </a>
              <a
                href="https://wa.me/2349012230263"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                WhatsApp
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-ink-faint mr-1">Jump to:</span>
              {jumps.map((jump) => (
                <a
                  key={jump.label}
                  href={jump.href}
                  className="pill hover:border-accent hover:text-ink transition-colors"
                >
                  {jump.label}
                </a>
              ))}
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-10 -z-10 bg-gradient-to-br from-accent/25 via-[#7dd3fc]/10 to-transparent blur-3xl"
            />
            <TerminalCard />
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="card px-5 py-5">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-3xl font-semibold text-ink">{stat.value}</span>
                <span className="mt-1 block text-sm text-ink-soft leading-snug">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 text-sm text-ink-faint">
          Based in Lagos (UTC+1) · Working with UK, US, Canada and Australia time zones
        </p>
      </div>
    </section>
  );
}
