import SectionHeader from "./SectionHeader";
const roles = [
  {
    org: "ARTEE Group",
    role: "Systems, DevOps & ERP engineer",
    meta: "Lagos · Current",
    points: [
      "Odoo 19 customization and deployments on Odoo.sh",
      "Built the AP invoice reconciliation app (Odoo + Dynamics 365)",
      "Daily Azure SQL sync and store payment reconciliation",
      "Store price checker on AWS",
    ],
  },
  {
    org: "Dynamohtech (freelance)",
    role: "Automation engineer & web developer",
    meta: "Remote · 2022 to present",
    points: [
      "60+ projects for international clients",
      "n8n automations, Telegram bots, websites and web apps",
      "Building Dynamic ERP and the Budget & Shop Book apps",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section border-t border-line">
      <div className="container-page">
        <SectionHeader
          eyebrow="Experience"
          title="Experience"
        />

        <ol className="relative space-y-8 border-l border-line pl-6 md:pl-10">
          {roles.map((item) => (
            <li key={item.org} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[1.85rem] md:-left-[2.85rem] top-2 h-3 w-3 rounded-full border-2 border-accent bg-paper"
              />
              <article className="card p-6 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-display font-semibold text-xl text-ink">{item.org}</h3>
                  <p className="font-mono text-xs text-ink-faint">{item.meta}</p>
                </div>
                <p className="mt-1 text-sm text-accent-strong">{item.role}</p>
                <ul className="mt-5 space-y-3">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-ink-soft leading-relaxed">
                      <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}

          <li className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[1.85rem] md:-left-[2.85rem] top-2 h-3 w-3 rounded-full border-2 border-accent bg-paper"
            />
            <article className="card p-6 md:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display font-semibold text-xl text-ink">
                  Federal University of Technology, Akure (FUTA)
                </h3>
                <p className="font-mono text-xs text-ink-faint">Graduated 2023</p>
              </div>
              <p className="mt-1 text-sm text-accent-strong">
                B.Eng., Mining Engineering · 2:1
              </p>
            </article>
          </li>
        </ol>
      </div>
    </section>
  );
}
