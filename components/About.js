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
          title="Hi, I'm Emmanuel"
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

        <div className="max-w-2xl space-y-5 text-ink-soft text-lg leading-relaxed">
          <p>
            I turn manual work into systems: invoices into ERPs, data between
            apps, leads into follow-ups.
          </p>
          <p>
            By day I work on ERP, DevOps and Azure at{" "}
            <span className="text-ink">ARTEE Group</span> (SPAR Nigeria). Since
            2022 I've freelanced as <span className="text-ink">Dynamohtech</span>{" "}
            for international clients.
          </p>
        </div>
        </div>
      </div>
    </section>
  );
}
