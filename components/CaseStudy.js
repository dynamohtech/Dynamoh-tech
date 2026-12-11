// One featured project. Links are always shown as full, visible URLs
// (no "live demo" style link text hiding where a link goes).
export default function CaseStudy({ title, org, status, summary, points = [], stack, links = [], note, children }) {
  return (
    <article className="py-10 border-b border-line last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 className="font-display font-medium text-xl text-ink">{title}</h3>
        <span className="inline-flex items-center gap-2 text-sm text-ink-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {status}
        </span>
      </div>

      {org && <p className="mt-1 text-sm text-ink-faint">{org}</p>}

      <p className="measure mt-4 text-ink-soft leading-relaxed">{summary}</p>

      {points.length > 0 && (
        <ul className="mt-5 space-y-2.5">
          {points.map((point) => (
            <li key={point} className="measure flex gap-3 text-ink-soft leading-relaxed">
              <span aria-hidden="true" className="mt-[0.7rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-5 font-mono text-xs text-ink-faint leading-relaxed">{stack}</p>

      {links.length > 0 && (
        <ul className="mt-4 space-y-1.5 text-sm">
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
              {link.extra ? <span className="text-ink-faint"> ({link.extra})</span> : null}
            </li>
          ))}
        </ul>
      )}

      {note && <p className="mt-3 text-sm text-ink-faint">{note}</p>}

      {children}
    </article>
  );
}
