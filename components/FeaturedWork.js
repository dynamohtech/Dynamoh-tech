import Image from "next/image";
import CaseStudy from "./CaseStudy";
import SectionHeader from "./SectionHeader";

const LINKEDIN_URL = "https://www.linkedin.com/in/emmanuel-adedamola-460245229";

export default function FeaturedWork() {
  return (
    <section id="work" className="section border-t border-line">
      <div className="container-page">
        <SectionHeader
          eyebrow="Featured work"
          title="Selected projects"
        />

        <div className="space-y-8">
          <CaseStudy
            number="01"
            title="Dynamic ERP"
            org="My own product"
            status="In development"
            summary="My own ERP for growing Nigerian businesses. HR is the first module."
            points={[
              "HR, attendance, rostering, leave and Nigerian payroll",
              "Many companies on one system, each with its own data",
              "Staff mobile app that works offline",
              "700+ automated tests",
            ]}
            stack="Django · PostgreSQL · Next.js · React Native · Docker"
            links={[{ label: "Build updates on LinkedIn", url: LINKEDIN_URL }]}
            note="Private code. Happy to demo on a call."
          />

          <CaseStudy
            number="02"
            title="AP invoice reconciliation"
            org="Built at ARTEE Group"
            status="Built · live demo"
            summary="Checks supplier invoices against Dynamics 365 and Odoo, and leaves the decision to people."
            points={[
              "Finds the PO in either ERP from just a PO number",
              "AI reads the invoice and flags every mismatch",
              "Review and approval queue; never writes to the ERP",
              "Built for 10,000+ invoices a month",
            ]}
            stack="Node.js · PostgreSQL · React · D365 OData · Odoo · Gemini"
            links={[
              {
                label: "Live demo",
                url: "https://ap-invoice-reconciliation.vercel.app",
                extra: "login: approver / demo1234 (demo data)",
              },
              { label: "Code", url: "https://github.com/dynamohtech/ap-invoice-reconciliation" },
            ]}
            media={
              <figure>
              <Image
                src="/work/invoice-review.png"
                alt="Invoice review screen: the extracted invoice beside the Dynamics 365 receipt, with mismatched fields flagged"
                width={1440}
                height={900}
                className="w-full h-auto rounded-xl border border-line"
              />
            </figure>
            }
          />

          <CaseStudy
            number="03"
            title="Budget & Shop Book"
            org="My own product"
            status="Android apps in testing"
            summary="Offline-first money apps for salary earners and shop owners: one code base, two Android apps."
            points={[
              "Budgets, bills, savings, debts and ajo",
              "Shop sales, stock, credit and VAT reports",
              "Logs spending from bank SMS alerts (my own Java plugin)",
            ]}
            stack="React · TypeScript · Capacitor · Java · Supabase"
            note="Private code. In testing."
          />
        </div>
      </div>
    </section>
  );
}
