import { navItems, profile } from "@/data/profile";
import { ArrowUp, ArrowUpRight } from "../icons";
import { LocalTime } from "../interactive";

export function Footer() {
  const elsewhere = [
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "Instagram", href: profile.links.instagram },
    ...(profile.links.github ? [{ label: "GitHub", href: profile.links.github }] : []),
    { label: "Universitas Brawijaya", href: profile.links.university },
  ];

  return (
    <footer className="relative overflow-hidden">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:gap-10 md:py-20">
        <div className="md:col-span-5">
          <p className="flex items-center gap-3">
            <span className="grid size-8 place-items-center bg-accent font-mono text-[11px] font-bold text-accent-ink">
              {profile.initials}
            </span>
            <span className="text-[15px] font-medium tracking-tight">{profile.name}</span>
          </p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            Full-stack developer in training. Computer Engineering at Universitas Brawijaya. Based in{" "}
            {profile.location.city}, Indonesia.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <p className="label">Index</p>
          <ul className="mt-5 space-y-2.5 text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-muted transition-colors hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="label">Elsewhere</p>
          <ul className="mt-5 space-y-2.5 text-sm">
            {elsewhere.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg"
                >
                  {l.label}
                  <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="label">Local time</p>
          <p className="mt-5 text-2xl font-medium tracking-[-0.03em]">
            <LocalTime timeZone={profile.location.timeZone} />
            <span className="ml-2 font-mono text-xs tracking-normal text-muted">
              {profile.location.timeZoneLabel}
            </span>
          </p>
          <p className="mt-1 text-sm text-muted">{profile.location.short}</p>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden className="shell select-none">
        <p className="-mb-[0.22em] bg-gradient-to-b from-white/[0.16] via-white/[0.06] to-white/0 bg-clip-text pr-[0.06em] text-center text-[clamp(5rem,26vw,24.5rem)] font-semibold leading-none tracking-[-0.075em] text-transparent">
          {profile.firstName}
        </p>
      </div>

      <div className="relative border-t border-line bg-bg">
        <div className="shell flex flex-col gap-4 py-6 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {profile.copyrightYear} {profile.name}
          </p>
          <p className="hidden md:block">Designed &amp; built with Next.js</p>
          <a href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-fg">
            Back to top
            <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
