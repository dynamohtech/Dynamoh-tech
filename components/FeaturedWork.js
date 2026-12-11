import Image from "next/image";
import CaseStudy from "./CaseStudy";

const LINKEDIN_URL = "https://www.linkedin.com/in/emmanuel-adedamola-460245229";

export default function FeaturedWork() {
  return (
    <section id="work" className="container-page py-20 md:py-28 border-t border-line">
      <div className="grid md:grid-cols-[minmax(0,14rem)_1fr] gap-8 md:gap-16">
        <div>
          <h2 className="font-display font-semibold text-2xl text-ink md:sticky md:top-24">
            Featured work
          </h2>
        </div>

        <div className="min-w-0">
          <p className="measure text-ink-soft text-lg leading-relaxed">
            Three things I'm proudest of right now: an ERP I'm building as a
            product, an invoice reconciliation app across two ERPs, and two
            offline-first Android apps.
          </p>

          <CaseStudy
            title="Dynamic ERP: an ERP for Nigerian businesses"
            org="My own product"
            status="In development"
            summary="An ERP I'm building to sell to growing companies: low-cost to run like Odoo, safe to upgrade like Dynamics 365, with Nigerian payroll and tax built in. HR is the first module and the furthest along. Buyers will be able to tailor it and build on it without editing the core code."
            points={[
              "HR module: staff records, fingerprint attendance, rostering, leave, payroll under the Nigeria Tax Act 2025, recruitment, onboarding, probation, performance reviews, training and discipline cases.",
              "Built for many companies on one system, each with its own data and settings.",
              "Access is scoped by role, store and region. Every change goes into an append-only audit log, and modules talk to each other through events.",
              "A React Native staff app for clocking in, rosters, leave and payslips, which keeps working offline.",
              "700+ automated tests run on every change.",
            ]}
            stack="Python · Django 5 · Django REST Framework · PostgreSQL 16 · Redis · Next.js · Expo / React Native · Docker · GitHub Actions"
            links={[{ label: "Build updates on LinkedIn", url: LINKEDIN_URL }]}
            note="The code is private. I'm happy to walk through it on a call."
          />

          <CaseStudy
            title="AP invoice reconciliation across Dynamics 365 and Odoo"
            org="Built for the finance team at ARTEE Group"
            status="Built · live demo"
            summary="In a group where subsidiaries run different ERPs, most of the invoice work is checking. This app does the comparison and leaves the decision to people."
            points={[
              "Staff upload an invoice and a PO number. The app finds the PO in Dynamics 365 or Odoo and pulls the vendor, store and order lines.",
              "Gemini or Azure OpenAI reads the invoice. Unreadable scans are marked for a resend instead of guessed.",
              "Lines are matched by product code, then description, with a tolerance per vendor. Each field is marked match, within tolerance or mismatch.",
              "Reviewers and approvers work a queue with role-based access and an activity trail. The app never writes to either ERP and never triggers a payment.",
              "Designed for 10,000+ invoices a month from 2,000+ vendors.",
            ]}
            stack="Node.js · Express · PostgreSQL · React 19 · Vite · Dynamics 365 F&O OData (Entra ID) · Odoo XML-RPC · Gemini / Azure OpenAI · Docker Compose"
            links={[
              {
                label: "Live demo",
                url: "https://ap-invoice-reconciliation.vercel.app",
                extra: "sign in as approver, password demo1234; fictional data",
              },
              { label: "Code", url: "https://github.com/dynamohtech/ap-invoice-reconciliation" },
            ]}
          >
            <figure className="mt-6">
              <Image
                src="/work/invoice-review.png"
                alt="Invoice review screen: the extracted invoice beside the Dynamics 365 receipt, with mismatched fields flagged"
                width={1440}
                height={900}
                className="w-full h-auto rounded-sm border border-line"
              />
              <figcaption className="mt-2 text-xs text-ink-faint">
                Invoice review screen from the demo (fictional data).
              </figcaption>
            </figure>
          </CaseStudy>

          <CaseStudy
            title="Budget and Shop Book: offline-first money apps"
            org="My own product"
            status="Android apps in testing"
            summary="A budgeting app for salary earners and small business owners, and Shop Book, its companion for shops. One code base runs as a web app and as two Android apps, and both work fully offline."
            points={[
              "Personal: monthly plans, bills and reminders, savings goals, debts, IOUs and ajo, reports, and a salary and tax helper for the 2026 rules.",
              "Business: daily sales and expenses, cash-up, customers and suppliers on credit, invoices and receipts to send on WhatsApp, stock bought by the carton and sold by the piece, and profit-and-loss and VAT reports.",
              "My own Android plugin, written in Java, can log spending from bank SMS alerts and notifications.",
              "Data lives on the phone first, with optional sync.",
            ]}
            stack="React 19 · TypeScript · Vite · Dexie (IndexedDB) · Capacitor 8 · Java (Android plugin) · Supabase · GitHub Actions"
            note="The code is private. Not in the app stores yet."
          />
        </div>
      </div>
    </section>
  );
}
