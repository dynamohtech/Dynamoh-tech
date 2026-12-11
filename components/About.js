import Image from "next/image";
import SectionHeader from "./SectionHeader";

const facts = [
  { label: "Based in", value: "Lagos, Nigeria (UTC+1)" },
  { label: "Day job", value: "Systems, DevOps & ERP engineer, ARTEE Group" },
  { label: "Freelance", value: "Dynamohtech, since 2022" },
  { label: "Education", value: "B.Eng., FUTA" },
];
export default function About() {
  return (
    <section id="about" className="section border-t border-line">
      <div className="container-page">
        <SectionHeader
          eyebrow="About"
          title="A bit about me"
        />

        <div className="grid gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16 items-start">
          <div className="card p-4">
            <Image
              src="/profile-photo.jpeg"
              alt="Emmanuel Adegbaju"
              width={480}
              height={480}
              className="aspect-square w-full rounded-xl object-cover"
            />
            <dl className="mt-4 space-y-3 px-1 pb-1 text-sm">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-ink-faint">{fact.label}</dt>
                  <dd className="text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

        <div className="max-w-2xl space-y-6 text-ink-soft text-lg leading-relaxed">
          <p>
            I'm a systems and automation engineer based in Lagos.
            Most of my work starts with the same problem: a team doing by
            hand what a system should do for them. Typing invoices into an
            ERP. Copying leads from one app to another. Chasing updates
            across spreadsheets.
          </p>
          <p>
            Day to day, I handle ERP customization, DevOps and Azure cloud
            work, and build custom internal tools at{" "}
            <span className="text-ink">ARTEE Group</span>, the multi-brand
            retail group behind SPAR supermarkets in Nigeria. That includes
            an invoice reconciliation platform for the finance team and a
            daily Azure SQL to on-prem SQL Server sync that feeds payment
            reconciliation across stores. Since 2022 I've freelanced as{" "}
            <span className="text-ink">Dynamohtech</span>, delivering 60+
            projects for international clients. In my own time I'm building
            Dynamic ERP and the Budget and Shop Book apps.
          </p>
          <p>
            I trained as an engineer (B.Eng., FUTA) and work like one: I map
            your current process, agree with you what "done" looks like,
            test against real edge cases, and hand over a system your team
            can keep running.
          </p>
        </div>
        </div>
      </div>
    </section>
  );
}
