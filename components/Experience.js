import SectionHeader from "./SectionHeader";
const roles = [
  {
    org: "ARTEE Group",
    role: "Systems, DevOps & ERP engineer",
    meta: "Lagos, Nigeria · Current",
    points: [
      "Took over Odoo 19 Enterprise customization from a departing developer: Studio workflows, module changes and GitHub-based deployments on Odoo.sh.",
      "Built an AP invoice reconciliation app for a finance team handling 10,000+ supplier invoices a month from 2,000+ vendors: it finds the PO in Dynamics 365 or Odoo, reads the invoice with an LLM, matches line by line and sends mismatches to a review queue (Node.js, PostgreSQL, React 19).",
      "Tried an OCR stack first (docTR, invoice2data, n8n) and moved to LLM extraction once real, blurry invoices proved too messy for it.",
      "Took on DevOps and Azure cloud work alongside ERP: automated a daily Azure SQL to on-prem SQL Server sync, collated reports from multiple store servers into master tables, and built payment reconciliation per store and tender type with a morning email report for finance.",
      "Work with Dynamics 365 Finance & Operations data (retail payments, pricing) and keep building F&O skills module by module.",
      "Built a store price checker on AWS, plus a store-local version that reads prices from a local database instead of Dynamics 365 endpoints.",
      "On-site IT support for group locations, including warehouse operations.",
    ],
  },
  {
    org: "Dynamohtech (self-employed)",
    role: "Freelance automation engineer & web developer",
    meta: "Remote · 2022 to present",
    points: [
      "Delivered 60+ projects for international clients: n8n, Make and Zapier automations, Telegram bots, websites and web apps.",
      "Building my own products: Dynamic ERP (Django, PostgreSQL, Next.js, React Native; 700+ automated tests) and the Budget and Shop Book apps (React, TypeScript, Capacitor; two Android apps).",
      "Built a UK wellness travel website with an interactive Mapbox map on WordPress, now being rebuilt as a custom Next.js and Supabase platform for the same client.",
      "Built my own tools: an AI lead-qualification system (n8n, Gemini, Groq, NocoDB, Telegram) and a Solana token risk scanner bot (Python, Helius).",
      "Building a WordPress and WooCommerce fashion store for a clothing brand selling in Nigeria and Germany.",
      "Built presale and staking websites for Web3 token projects on BNB Smart Chain and Solana.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section border-t border-line">
      <div className="container-page">
        <SectionHeader
          eyebrow="Experience"
          title="Where I've worked"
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
                B.Eng., Mining Engineering · Second Class Upper (2:1)
              </p>
            </article>
          </li>
        </ol>
      </div>
    </section>
  );
}
