import SectionHeader from "./SectionHeader";
const groups = [
  {
    label: "Automation & AI",
    items: ["n8n", "Make", "Zapier", "OpenAI", "Gemini", "Claude API"],
  },
  {
    label: "ERP & data",
    items: ["Odoo", "Dynamics 365 F&O", "SQL Server", "PostgreSQL", "Supabase"],
  },
  {
    label: "Cloud & DevOps",
    items: ["Azure", "AWS", "Docker", "GitHub Actions", "Vercel"],
  },
  {
    label: "Code",
    items: ["Python", "Django", "TypeScript", "Node.js", "React", "Next.js", "React Native"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section border-t border-line">
      <div className="container-page">
        <SectionHeader
          eyebrow="Skills"
          title="Tools I use every day"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <div key={group.label} className="card p-6">
              <h3 className="font-display font-semibold text-ink mb-4">{group.label}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="pill hover:border-accent hover:text-ink transition-colors cursor-default"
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
