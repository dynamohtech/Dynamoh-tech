import SectionHeader from "./SectionHeader";
const projects = [
  {
    name: "cra-kit",
    url: "https://github.com/dynamohtech/cra-kit",
    what: "EU Cyber Resilience Act toolkit",
    body: "Builds an SBOM, checks it for known vulnerabilities and drafts EU Cyber Resilience Act reports.",
    stack: "Python · CycloneDX · OSV.dev",
  },
  {
    name: "pqc-kit",
    url: "https://github.com/dynamohtech/pqc-kit",
    what: "Post-quantum cryptography inventory scanner",
    body: "Finds cryptography that quantum computers will break and maps it to government deadlines.",
    stack: "Python · CycloneDX CBOM · X.509",
  },
];

export default function OpenSource() {
  return (
    <section id="open-source" className="section border-t border-line">
      <div className="container-page">
        <SectionHeader
          eyebrow="Open source"
          title="Free tools on GitHub"
        />

        <div className="min-w-0 grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article key={project.name} className="card card-hover p-6 md:p-8">
              <h3 className="font-display font-semibold text-xl text-ink">{project.name}</h3>
              <p className="text-sm text-accent-strong">{project.what}</p>
              <p className="mt-3 text-ink-soft leading-relaxed">{project.body}</p>
              <p className="mt-4 font-mono text-xs text-ink-faint leading-relaxed">{project.stack}</p>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block break-all text-sm text-accent-strong hover:text-accent hover:underline"
              >
                {project.url}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
