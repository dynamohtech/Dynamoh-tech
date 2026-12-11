const groups = [
  {
    label: "At ARTEE Group",
    items: [
      {
        name: "Daily payment reconciliation for SPAR stores",
        status: "in progress",
        body: "A daily import from the cloud SQL database to a local SQL Server, then a check of each store's payments per day and tender type against Dynamics 365. Results show on an on-prem dashboard, and a short email goes to finance each morning naming any store that is short and by how much.",
        stack: "SQL Server · Azure SQL · Dynamics 365",
      },
      {
        name: "In-store price checker",
        status: "live",
        body: "Barcode price lookups from a Dynamics 365 pricing backend. I found a cold start that broke API Gateway's 29-second limit and fixed it with DynamoDB caching, then built a version that runs inside each store from a local database.",
        stack: "React · AWS Lambda · AWS SAM · DynamoDB",
      },
    ],
  },
  {
    label: "Client work",
    items: [
      {
        name: "Wellness travel website",
        status: "live, rebuild in progress",
        body: "Destination pages, trip listings and an interactive Mapbox map for a UK wellness travel company, on WordPress. Now rebuilding it in Next.js and Supabase with an admin dashboard for non-technical staff.",
        stack: "WordPress · Mapbox · Next.js · Supabase",
      },
      {
        name: "Fashion e-commerce store",
        status: "in progress",
        body: "A WooCommerce store for a women's clothing brand selling in Nigeria and Germany.",
        stack: "WordPress · WooCommerce",
      },
      {
        name: "Web3 presale and staking sites",
        body: "Presale and staking websites for token projects on BNB Smart Chain and Solana, including the ShibaZK presale.",
        stack: "BNB Smart Chain · Solana",
      },
    ],
  },
  {
    label: "Own automations",
    items: [
      {
        name: "AI lead qualification agent",
        body: "n8n pulls leads in, Gemini and Groq score them, NocoDB and Postgres keep the history, and qualified leads arrive in Telegram.",
        stack: "n8n · Gemini · Groq · NocoDB · PostgreSQL",
      },
      {
        name: "E-commerce lead sourcing",
        body: "Finds US and UK online stores with n8n and Serper and saves them to Google Sheets and Supabase.",
        stack: "n8n · Serper · Supabase",
      },
      {
        name: "Solana token risk scanner",
        body: "A Telegram bot that scans new Solana tokens through Helius, filters out low-liquidity and airdrop tokens, and gives each a risk score.",
        stack: "Python · Helius · Telegram Bot API",
      },
      {
        name: "Telegram community bot",
        status: "in progress",
        body: "Members submit listings, an admin approves them in Telegram, and approved posts go to the channel automatically.",
        stack: "n8n · Telegram Bot API",
      },
    ],
  },
];

export default function MoreWork() {
  return (
    <section id="more-work" className="container-page py-20 md:py-28 border-t border-line">
      <div className="grid md:grid-cols-[minmax(0,14rem)_1fr] gap-8 md:gap-16">
        <div>
          <h2 className="font-display font-semibold text-2xl text-ink md:sticky md:top-24">
            More work
          </h2>
        </div>

        <div className="min-w-0 space-y-12">
          {groups.map((group) => (
            <div key={group.label}>
              <h3 className="text-sm text-ink-faint mb-4">{group.label}</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {group.items.map((item) => (
                  <article key={item.name} className="rounded-sm border border-line p-5">
                    <p className="font-medium text-ink">
                      {item.name}
                      {item.status ? (
                        <span className="font-normal text-sm text-ink-faint"> ({item.status})</span>
                      ) : null}
                    </p>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">{item.body}</p>
                    <p className="mt-3 font-mono text-xs text-ink-faint">{item.stack}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
