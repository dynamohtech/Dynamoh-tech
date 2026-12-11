"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";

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
          title="Other things I've built"
          intro="Work for my employer, for clients, and automations I run myself."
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
