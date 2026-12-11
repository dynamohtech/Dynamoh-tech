"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";

const groups = [
  {
    label: "At ARTEE Group",
    items: [
      {
        name: "Daily payment reconciliation",
        status: "in progress",
        body: "Checks every store's daily payments and emails finance any shortfall.",
        stack: "SQL Server · Azure SQL · Dynamics 365",
      },
      {
        name: "In-store price checker",
        status: "live",
        body: "Barcode price lookups; fixed a timeout with DynamoDB caching.",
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
        body: "Travel site with an interactive map for a UK client.",
        stack: "WordPress · Mapbox · Next.js · Supabase",
      },
      {
        name: "Fashion e-commerce store",
        status: "in progress",
        body: "Online store for a clothing brand in Nigeria and Germany.",
        stack: "WordPress · WooCommerce",
      },
      {
        name: "Web3 presale and staking sites",
        body: "Token presale and staking sites, including ShibaZK.",
        stack: "BNB Smart Chain · Solana",
      },
    ],
  },
  {
    label: "Own automations",
    items: [
      {
        name: "AI lead qualification agent",
        body: "Scores leads with AI and sends the good ones to Telegram.",
        stack: "n8n · Gemini · Groq · NocoDB · PostgreSQL",
      },
      {
        name: "E-commerce lead sourcing",
        body: "Finds US and UK online stores as sales leads.",
        stack: "n8n · Serper · Supabase",
      },
      {
        name: "Solana token risk scanner",
        body: "Telegram bot that scores new tokens for scam risk.",
        stack: "Python · Helius · Telegram Bot API",
      },
      {
        name: "Telegram community bot",
        status: "in progress",
        body: "Listings approved by an admin, then posted automatically.",
        stack: "n8n · Telegram Bot API",
      },
    ],
  },
];

const tabs = ["All", ...groups.map((group) => group.label)];

export default function MoreWork() {
  const [tab, setTab] = useState("All");
  const items = groups
    .filter((group) => tab === "All" || group.label === tab)
    .flatMap((group) => group.items.map((item) => ({ ...item, group: group.label })));

  return (
    <section id="more-work" className="section border-t border-line">
      <div className="container-page">
        <SectionHeader
          eyebrow="More work"
          title="More projects"
        />

        <div role="tablist" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
          {tabs.map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={tab === name}
              onClick={() => setTab(name)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                tab === name
                  ? "border-accent bg-accent-soft text-accent-strong"
                  : "border-line text-ink-soft hover:border-accent hover:text-ink"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item.name} className="card card-hover flex flex-col p-6">
              <p className="text-xs font-mono uppercase tracking-[0.12em] text-ink-faint">{item.group}</p>
              <h3 className="mt-2 font-display font-semibold text-lg text-ink">{item.name}</h3>
              {item.status ? <p className="mt-1 text-sm text-accent-strong">{item.status}</p> : null}
              <p className="mt-3 flex-1 text-sm text-ink-soft leading-relaxed">{item.body}</p>
              <p className="mt-4 font-mono text-xs text-ink-faint">{item.stack}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
