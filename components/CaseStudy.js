// One featured project, shown as a card. Links are always shown as full,
// visible URLs (no "live demo" style link text hiding where a link goes).
export default function CaseStudy({ number, title, org, status, summary, points = [], stack, links = [], note, media }) {
  const tags = stack.split(" · ");

  return (
    <article className="card p-6 md:p-10">
      <div className="flex flex-wrap items-center gap-3">
        {number && <span className="font-mono text-sm text-accent-strong">{number}</span>}
        <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-strong">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {status}
        </span>
        {org && <span className="text-sm text-ink-faint">{org}</span>}
      </div>

      <h3 className="mt-4 font-display font-semibold text-2xl md:text-3xl text-ink tracking-tight">{title}</h3>
      <p className="mt-4 max-w-3xl text-ink-soft text-lg leading-relaxed">{summary}</p>

      <div className={`mt-8 grid gap-8 ${media ? "lg:grid-cols-[1fr_1.1fr]" : "lg:grid-cols-[1.4fr_1fr]"}`}>
        <div>
          <h4 className="text-xs font-mono uppercase tracking-[0.12em] text-ink-faint">What it does</h4>
          <ul className="mt-4 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-ink-soft leading-relaxed">
                <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          {media}

          <div>
            <h4 className="text-xs font-mono uppercase tracking-[0.12em] text-ink-faint">Built with</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li key={tag} className="pill">{tag}</li>
              ))}
            </ul>
          </div>

          {links.length > 0 && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-[0.12em] text-ink-faint">Links</h4>
              <ul className="mt-3 space-y-2 text-sm">
                {links.map((link) => (
                  <li key={link.url} className="break-all">
                    <span className="text-ink-faint">{link.label}: </span>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-strong hover:text-accent hover:underline"
                    >
                      {link.url}
                    </a>
                    {link.extra ? <span className="block text-ink-faint">{link.extra}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {note && <p className="text-sm text-ink-faint">{note}</p>}
        </div>
      </div>
    </article>
  );
}
