import SectionHeader from "./SectionHeader";
const projects = [
  {
    name: "cra-kit",
    url: "https://github.com/dynamohtech/cra-kit",
    what: "EU Cyber Resilience Act toolkit",
    body: "A command-line tool that builds a CycloneDX SBOM from npm, Python, Rust and Go lockfiles, checks every component against OSV.dev and CISA's known exploited vulnerabilities list (and can fail a CI build on them), scores readiness against the Annex I requirements, and drafts the 24-hour, 72-hour and final reports that Article 14 requires.",
    stack: "Python 3.11+ · no dependencies · CycloneDX 1.6 · OSV.dev · CISA KEV · GitHub Actions",
  },
  {
    name: "pqc-kit",
    url: "https://github.com/dynamohtech/pqc-kit",
    what: "Post-quantum cryptography inventory scanner",
    body: "Finds where an organisation uses cryptography that quantum computers will break. It scans source code (Python, Java, Kotlin, Go, JavaScript, TypeScript), certificates, keys and keystores, exports a cryptography bill of materials, and maps each finding to the NIST, US, UK NCSC and EU deadlines. A weekly check parses 705 real post-quantum certificates.",
    stack: "Python 3.11+ · no dependencies · CycloneDX 1.6 CBOM · X.509 / PEM / DER",
  },
];

export default function OpenSource() {
  return (
    <section id="open-source" className="section border-t border-line">
      <div className="container-page">
        <SectionHeader
          eyebrow="Open source"
          title="Tools anyone can use"
          intro="Two free command-line tools for security and compliance work, published on GitHub."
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
