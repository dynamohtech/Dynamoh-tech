const groups = [
  {
    label: "Automation & AI",
    items: [
      "n8n (cloud & self-hosted)",
      "Make",
      "Zapier",
      "OpenAI",
      "Gemini",
      "Groq",
      "Vision-LLMs",
      "docTR / OCR",
    ],
  },
  {
    label: "ERP & data",
    items: [
      "Odoo 19 Enterprise",
      "Odoo.sh",
      "Dynamics 365 Finance & Operations",
      "Microsoft SQL Server",
      "PostgreSQL",
      "Supabase",
      "NocoDB",
      "Google Sheets",
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      "Azure",
      "Azure SQL",
      "AWS (Lambda, SAM, DynamoDB)",
      "Docker",
      "Vercel",
      "GitHub & GitHub Actions",
    ],
  },
  {
    label: "Development",
    items: [
      "Python",
      "Django & Django REST Framework",
      "TypeScript",
      "Node.js & Express",
      "React",
      "Next.js",
      "React Native & Expo",
      "Capacitor (Android)",
      "Java (Android plugins)",
      "REST APIs & webhooks",
      "Claude Code",
    ],
  },
  {
    label: "Also",
    items: [
      "Telegram Bot API",
      "WordPress & WooCommerce",
      "Bubble",
      "Mapbox",
      "Solana & BNB Smart Chain",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="container-page py-20 md:py-28 border-t border-line">
      <div className="grid md:grid-cols-[minmax(0,14rem)_1fr] gap-8 md:gap-16">
        <div>
          <h2 className="font-display font-semibold text-2xl text-ink md:sticky md:top-24">
            Skills &amp; stack
          </h2>
        </div>

        <div className="space-y-8">
          {groups.map((group) => (
            <div key={group.label}>
              <h3 className="text-sm text-ink-faint mb-3">{group.label}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-sm border border-line px-3 py-1.5 text-sm text-ink-soft hover:border-accent hover:text-ink hover:-translate-y-0.5 transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
