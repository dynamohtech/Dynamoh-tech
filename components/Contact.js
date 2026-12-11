const channels = [
  {
    label: "Email",
    value: "dynamohtech24@gmail.com",
    href: "mailto:dynamohtech24@gmail.com",
  },
  {
    label: "WhatsApp",
    value: "+234 901 223 0263",
    href: "https://wa.me/2349012230263",
  },
  {
    label: "Telegram",
    value: "https://t.me/Dynamoh_24",
    href: "https://t.me/Dynamoh_24",
  },
  {
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/emmanuel-adedamola-460245229",
    href: "https://www.linkedin.com/in/emmanuel-adedamola-460245229",
  },
  {
    label: "GitHub",
    value: "https://github.com/dynamohtech",
    href: "https://github.com/dynamohtech",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 md:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
          />
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 max-w-2xl font-display font-semibold text-3xl md:text-5xl text-ink tracking-tight">
            Got a workflow you're tired of doing by hand?
          </h2>
          <p className="mt-5 max-w-2xl text-ink-soft text-lg leading-relaxed">
            Invoices piling up, data stuck between systems, or leads waiting
            on someone to review them? Message me directly. I read everything
            myself. Based in Lagos (UTC+1), open to remote roles and contracts
            across UK, US, Canada and Australia time zones.
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="card card-hover block px-5 py-4"
              >
                <span className="block text-sm text-ink-faint">{channel.label}</span>
                <span className="mt-1 block text-ink font-medium break-all">{channel.value}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
