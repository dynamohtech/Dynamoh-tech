// Consistent heading for every section: a small label, a title and an
// optional one-line intro.
export default function SectionHeader({ eyebrow, title, intro, align = "left" }) {
  const centered = align === "center";
  return (
    <div className={`mb-12 ${centered ? "text-center mx-auto max-w-2xl" : "max-w-3xl"}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 font-display font-semibold text-3xl md:text-4xl text-ink tracking-tight">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg text-ink-soft leading-relaxed">{intro}</p>}
    </div>
  );
}
