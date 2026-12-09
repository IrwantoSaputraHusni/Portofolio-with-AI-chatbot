import Image from "next/image";
import { profile, projects, type Project } from "@/data/profile";
import { ArrowRight, ArrowUpRight, GitHubIcon, LockIcon } from "../icons";
import { Spotlight } from "../interactive";
import { Reveal } from "../motion";
import { Corners, Em, SectionLabel } from "../ui";

const STATUS: Record<Project["status"], { label: string; className: string }> = {
  live: { label: "Live", className: "border-accent bg-accent text-accent-ink" },
  "in-progress": { label: "In progress", className: "border-accent/40 bg-accent-soft text-accent" },
  "coming-soon": { label: "Coming soon", className: "border-line-strong bg-bg/80 text-muted" },
};

export function Work() {
  const [featured, ...rest] = projects;
  const live = projects.filter((p) => p.status === "live").length;

  return (
    <section id="work" aria-labelledby="work-title" className="relative border-b border-line py-24 md:py-36">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <SectionLabel index="04">Portfolio</SectionLabel>
          </div>
          <div className="flex flex-col justify-between gap-8 lg:col-span-9 lg:flex-row lg:items-end">
            <Reveal>
              <h2
                id="work-title"
                className="text-[clamp(2.5rem,5.8vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
              >
                Selected work,
                <br />
                <Em>in progress.</Em>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:max-w-xs lg:pb-2">
              <p className="leading-relaxed text-muted">
                The first entry is the site you&apos;re looking at. More projects and case studies are on the
                way — this space is reserved for them.
              </p>
              <p className="label mt-5 flex items-center gap-3">
                <span className="text-fg">{String(projects.length).padStart(2, "0")} slots</span>
                <span aria-hidden className="h-px w-5 bg-line-strong" />
                <span className="text-accent">{String(live).padStart(2, "0")} live</span>
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 space-y-6 md:mt-24 md:space-y-8">
          {featured && (
            <Reveal>
              <FeaturedCard project={featured} />
            </Reveal>
          )}
          {rest.length > 0 && (
            <ul className="grid gap-6 md:grid-cols-3 md:gap-8">
              {rest.map((project, i) => (
                <Reveal as="li" key={project.index} delay={i * 0.07}>
                  <CompactCard project={project} />
                </Reveal>
              ))}
            </ul>
          )}
        </div>

        <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-muted">
            Want an early look at what I&apos;m building? <span className="text-fg">Let&apos;s talk.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            {profile.links.github && (
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-2 border border-line-strong px-5 text-sm font-medium transition-colors hover:border-fg"
              >
                <GitHubIcon className="size-4" /> GitHub
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
            <a
              href="#contact"
              className="group inline-flex h-11 items-center gap-2 bg-fg px-5 text-sm font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-accent-ink"
            >
              Get in touch
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Cards ───────────────────────── */

function StatusBadge({ status }: { status: Project["status"] }) {
  const s = STATUS[status];
  return (
    <span
      className={`inline-flex items-center gap-2 border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] ${s.className}`}
    >
      {status === "live" && <span aria-hidden className="size-1.5 bg-accent-ink" />}
      {s.label}
    </span>
  );
}

function TitleLink({ project }: { project: Project }) {
  if (!project.href) return <>{project.title}</>;
  const external = project.href.startsWith("http");
  return (
    <a
      href={project.href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-accent"
    >
      {project.title}
    </a>
  );
}

function StackList({ stack, muted }: { stack: readonly string[]; muted?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {stack.map((s) => (
        <li
          key={s}
          className={`border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] ${
            muted ? "border-dashed border-line text-subtle" : "border-line text-muted"
          }`}
        >
          {s}
        </li>
      ))}
    </ul>
  );
}

function Cover({ project }: { project: Project }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="object-cover transition-transform duration-700 ease-expo group-hover:scale-[1.03]"
      />
    );
  }
  if (project.cover === "site-mockup") return <SiteMockup />;
  if (project.status === "coming-soon") return <LockedCover index={project.index} />;
  return <TypeCover project={project} />;
}

function FeaturedCard({ project }: { project: Project }) {
  const locked = project.status === "coming-soon";
  return (
    <article className="group relative">
      <Corners />
      <Spotlight
        className={`grid border bg-elev/50 transition-colors duration-500 lg:grid-cols-12 ${
          locked ? "border-line" : "border-line-strong hover:border-accent/50"
        }`}
      >
        <div className="relative aspect-[16/10] overflow-hidden border-b border-line lg:col-span-7 lg:aspect-auto lg:min-h-[440px] lg:border-b-0 lg:border-r">
          <Cover project={project} />
        </div>

        <div className="flex flex-col p-6 md:p-8 lg:col-span-5 lg:p-10">
          <div className="flex items-center justify-between">
            <StatusBadge status={project.status} />
            <span className="font-mono text-xs text-subtle">{project.index}</span>
          </div>

          <div className="mt-10 lg:mt-auto">
            <p className="label">{project.category}</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] md:text-[2.5rem] md:leading-[1.05]">
              <TitleLink project={project} />
            </h3>
            <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
          </div>

          <div className="mt-8 flex items-end justify-between gap-6 border-t border-line pt-6">
            <StackList stack={project.stack} muted={locked} />
            <span
              aria-hidden
              className="grid size-12 shrink-0 place-items-center border border-line-strong transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
            >
              {locked ? (
                <LockIcon className="size-4" />
              ) : (
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              )}
            </span>
          </div>
          {project.repo && <RepoLink href={project.repo} />}
        </div>
      </Spotlight>
    </article>
  );
}

function CompactCard({ project }: { project: Project }) {
  const locked = project.status === "coming-soon";
  return (
    <article className="group relative h-full">
      <Spotlight
        className={`flex h-full flex-col border bg-elev/40 transition-colors duration-500 ${
          locked ? "border-line hover:border-line-strong" : "border-line-strong hover:border-accent/50"
        }`}
      >
        <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
          <Cover project={project} />
          <span className="absolute left-4 top-4">
            <StatusBadge status={project.status} />
          </span>
          <span className="absolute right-4 top-4 font-mono text-xs text-subtle">{project.index}</span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="label">{project.category}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em]">
                <TitleLink project={project} />
              </h3>
            </div>
            <span
              aria-hidden
              className={`grid size-9 shrink-0 place-items-center border transition-colors duration-300 ${
                locked
                  ? "border-line text-subtle"
                  : "border-line-strong group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
              }`}
            >
              {locked ? <LockIcon className="size-3.5" /> : <ArrowUpRight className="size-3.5" />}
            </span>
          </div>
          <p className={`mt-3 text-sm leading-relaxed ${locked ? "text-subtle" : "text-muted"}`}>
            {project.description}
          </p>
          <div className="mt-auto pt-6">
            <StackList stack={project.stack} muted={locked} />
          </div>
          {project.repo && <RepoLink href={project.repo} />}
        </div>
      </Spotlight>
    </article>
  );
}

function RepoLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative z-10 mt-5 inline-flex items-center gap-2 self-start font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-fg"
    >
      <GitHubIcon className="size-3.5" /> Source code
    </a>
  );
}

/* ───────────────────────── Covers ───────────────────────── */

/** Abstract miniature of this site. */
function SiteMockup() {
  return (
    <div aria-hidden className="absolute inset-0 bg-bg">
      <div className="bg-grid absolute inset-0 opacity-70 [background-size:32px_32px]" />
      <div className="absolute -right-24 -top-24 size-80 rounded-full bg-accent/20 blur-[90px]" />
      <div className="absolute inset-x-[8%] -bottom-[6%] top-[14%] transition-transform duration-700 ease-expo group-hover:-translate-y-[3%]">
        <div className="flex h-full flex-col border border-line-strong bg-elev/90 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)] backdrop-blur">
          <div className="flex items-center justify-between border-b border-line px-[4%] py-[2.2%]">
            <span className="flex items-center gap-2">
              <span className="size-2.5 bg-accent" />
              <span className="hidden h-1 w-14 bg-white/40 sm:block" />
            </span>
            <span className="hidden gap-2 sm:flex">
              {[0, 1, 2, 3, 4].map((k) => (
                <span key={k} className={`h-1 w-6 ${k === 1 ? "bg-accent/70" : "bg-white/15"}`} />
              ))}
            </span>
            <span className="h-2.5 w-9 bg-white/80" />
          </div>
          <div className="flex flex-1 flex-col justify-center px-[7%]">
            <span className="flex items-center gap-1.5">
              <span className="size-1 rounded-full bg-accent" />
              <span className="h-[3px] w-20 bg-white/20" />
            </span>
            <span className="mt-[3%] text-[clamp(1.25rem,4.2vw,3.4rem)] font-semibold leading-[0.9] tracking-[-0.06em] text-fg">
              Irwanto Saputra
            </span>
            <span className="font-serif text-[clamp(1.35rem,4.5vw,3.6rem)] italic leading-[0.95] text-accent">
              Husni.
            </span>
            <span className="mt-[5%] flex flex-col gap-1.5">
              <span className="h-1 w-[46%] bg-white/15" />
              <span className="h-1 w-[34%] bg-white/10" />
            </span>
            <span className="mt-[5%] flex gap-2">
              <span className="h-4 w-20 bg-accent" />
              <span className="h-4 w-16 border border-white/25" />
            </span>
          </div>
          <div className="grid grid-cols-4 border-t border-line">
            {[0, 1, 2, 3].map((k) => (
              <span key={k} className={`h-8 ${k > 0 ? "border-l border-line" : ""}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TypeCover({ project }: { project: Project }) {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-bg">
      <div className="bg-grid absolute inset-0 opacity-60 [background-size:32px_32px]" />
      <div className="absolute -bottom-24 -right-16 size-72 rounded-full bg-accent/15 blur-[80px]" />
      <span className="absolute bottom-[8%] left-[7%] max-w-[80%] text-[clamp(1.6rem,3.4vw,2.6rem)] font-semibold leading-none tracking-[-0.05em] text-fg/90 transition-transform duration-700 ease-expo group-hover:-translate-y-1">
        {project.title}
      </span>
    </div>
  );
}

function LockedCover({ index }: { index: string }) {
  return (
    <div aria-hidden className="bg-hatch absolute inset-0 bg-bg">
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
        <span className="grid size-12 place-items-center border border-line-strong bg-bg text-muted transition-colors duration-500 group-hover:border-fg/40 group-hover:text-fg">
          <LockIcon className="size-4" />
        </span>
        <span className="flex flex-col items-center gap-1.5">
          <span className="h-1.5 w-28 bg-white/[0.07]" />
          <span className="h-1.5 w-16 bg-white/[0.05]" />
        </span>
      </div>
      <span className="absolute -bottom-[0.18em] right-3 font-serif text-[clamp(4.5rem,9vw,7.5rem)] italic leading-none text-white/[0.05]">
        {index}
      </span>
    </div>
  );
}
