import type { ComponentType, SVGProps } from "react";
import { capabilities, certifications, toolbox } from "@/data/profile";
import { ArrowUpRight, BracesIcon, ServerIcon, SparkIcon } from "../icons";
import { Spotlight } from "../interactive";
import { Reveal } from "../motion";
import { Em, SectionLabel } from "../ui";

const ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  backend: ServerIcon,
  javascript: BracesIcon,
  ai: SparkIcon,
};

export function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="relative border-b border-line py-24 md:py-36"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <SectionLabel index="03">Expertise</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <Reveal>
              <h2
                id="expertise-title"
                className="text-[clamp(2.5rem,5.8vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
              >
                Core capabilities,
                <br />
                <Em>backed by credentials.</Em>
              </h2>
            </Reveal>
          </div>
        </div>

        {/* Capabilities */}
        <Reveal className="mt-16 md:mt-24">
          <ul className="grid gap-px border border-line bg-line md:grid-cols-3">
            {capabilities.map((c, i) => {
              const Icon = ICONS[c.key] ?? SparkIcon;
              return (
                <li key={c.key} className="bg-bg">
                  <Spotlight className="group flex h-full min-h-[340px] flex-col p-7 md:p-8 lg:min-h-[400px]">
                    <div className="mb-14 flex items-start justify-between md:mb-20">
                      <span className="grid size-12 place-items-center border border-line-strong text-fg transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                        <Icon className="size-5" />
                      </span>
                      <span className="font-mono text-xs text-subtle">
                        0{i + 1} / 0{capabilities.length}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col">
                      <h3 className="text-2xl font-semibold leading-tight tracking-[-0.035em] md:min-h-[2.5em] md:text-[1.75rem]">
                        {c.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-muted">{c.body}</p>
                      <span aria-hidden className="block min-h-7 flex-1" />
                      <ul className="flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-5">
                        {c.points.map((p) => (
                          <li
                            key={p}
                            className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
                          >
                            <span className="text-accent">+</span> {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Spotlight>
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* Credentials */}
        <div className="mt-20 grid gap-12 md:mt-28 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Reveal>
              <h3 className="text-3xl font-semibold tracking-[-0.04em] md:text-4xl">Credentials</h3>
              <p className="mt-4 max-w-sm leading-relaxed text-muted">
                Certifications completed alongside my degree — practical foundations across the modern web
                stack and cloud.
              </p>
              <p className="label mt-10">Toolbox</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {toolbox.map((t) => (
                  <li
                    key={t}
                    className="border border-line bg-elev px-3 py-1.5 text-[13px] text-fg/85 transition-colors duration-300 hover:border-accent/60 hover:text-fg"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-8" delay={0.08}>
            <ol className="border-t border-line">
              {certifications.map((cert, i) => {
                const body = (
                  <>
                    <span className="font-mono text-xs text-subtle transition-colors duration-300 group-hover:text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[17px] font-medium tracking-[-0.015em] md:text-lg">
                        {cert.title}
                      </span>
                      {cert.english && (
                        <span className="mt-0.5 block text-sm text-muted">{cert.english}</span>
                      )}
                    </span>
                    <span className="label hidden items-center justify-end gap-3 sm:flex">
                      {cert.domain}
                      {cert.url && <ArrowUpRight className="size-3.5 text-fg" />}
                    </span>
                  </>
                );
                const rowClass =
                  "group relative grid grid-cols-[2.5rem_1fr] items-center gap-4 py-5 pr-2 transition-[padding,background-color] duration-500 ease-expo hover:bg-elev hover:pl-4 sm:grid-cols-[2.5rem_1fr_auto] sm:gap-6 " +
                  "before:absolute before:inset-y-0 before:left-0 before:w-[2px] before:origin-top before:scale-y-0 before:bg-accent before:transition-transform before:duration-500 hover:before:scale-y-100";
                return (
                  <li key={cert.title} className="border-b border-line">
                    {cert.url ? (
                      <a href={cert.url} target="_blank" rel="noopener noreferrer" className={rowClass}>
                        {body}
                      </a>
                    ) : (
                      <div className={rowClass}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
