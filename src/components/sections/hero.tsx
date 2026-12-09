import type { CSSProperties, ReactNode } from "react";
import { about, profile } from "@/data/profile";
import { ArrowDown, LinkedInIcon, SparkIcon } from "../icons";
import { HeroBackdrop, LocalTime } from "../interactive";
import { Terminal } from "../terminal";
import { AskTwinButton } from "../twin/ask-twin-button";
import { StatusDot } from "../ui";

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

/** One line of the display heading, revealed by sliding up from a mask. */
function MaskLine({ children, ms }: { children: ReactNode; ms: number }) {
  return (
    <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
      <span className="anim-rise block" style={delay(ms)}>
        {children}
      </span>
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden border-b border-line pt-24 md:pt-28"
    >
      <HeroBackdrop />

      <div className="shell relative">
        {/* Spec-sheet header */}
        <div
          className="anim-fade-in flex items-center justify-between gap-4 whitespace-nowrap border-b border-line pb-4 md:grid md:grid-cols-3"
          style={delay(100)}
        >
          <p className="label">( Portfolio — Vol. 01 )</p>
          <p className="label hidden text-center md:block">{profile.location.short}</p>
          <p className="label text-right">
            <span className="md:hidden">{profile.location.city}, ID</span>
            <span className="hidden md:inline">{profile.location.coordinates}</span>
          </p>
        </div>

        <div className="pt-10 md:pt-12">
          <p className="anim-fade-up flex items-center gap-3 font-mono text-xs text-muted" style={delay(250)}>
            <StatusDot />
            Open to collaboration &amp; new challenges
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[clamp(3rem,17.5vw,5.5rem)] font-semibold leading-[0.86] tracking-[-0.06em] sm:text-[clamp(3.1rem,min(10vw,16vh),9rem)]"
          >
            <MaskLine ms={300}>
              Irwanto <br className="sm:hidden" />
              Saputra
            </MaskLine>
            <span className="flex items-end gap-10">
              <MaskLine ms={420}>
                <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.03em] text-accent">
                  Husni
                </span>
                <span className="text-accent">.</span>
              </MaskLine>
              <span
                className="anim-fade-up hidden pb-[0.55em] font-mono text-xs font-normal leading-relaxed tracking-normal text-muted lg:block"
                style={delay(900)}
              >
                <span className="text-fg">↳ {profile.role}</span>
                <br />
                Computer Engineering — UB
                <br />
                Back-end · JavaScript · AI
              </span>
            </span>
          </h1>
        </div>

        <div className="grid gap-14 pb-16 pt-12 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-10">
          <div className="flex flex-col justify-between gap-9 lg:col-span-6">
            <p
              className="anim-fade-up max-w-[34rem] text-lg leading-relaxed text-muted xl:text-xl xl:leading-relaxed"
              style={delay(650)}
            >
              Computer Engineering student at <span className="text-fg">Universitas Brawijaya</span> and part
              of the <span className="text-fg">Full-Stack Developer cohort</span> at Asah led by Dicoding. I
              build for the web, with a focus on back-end systems, JavaScript and AI.
            </p>

            <div className="anim-fade-up flex flex-wrap items-center gap-3" style={delay(800)}>
              <a
                href="#journey"
                className="group inline-flex h-12 items-center gap-3 bg-accent pl-5 pr-4 text-sm font-medium text-accent-ink transition-colors duration-300 hover:bg-fg"
              >
                Explore my journey
                <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
              <AskTwinButton className="group inline-flex h-12 items-center gap-3 border border-line-strong px-5 text-sm font-medium transition-colors duration-300 hover:border-accent hover:text-accent">
                <SparkIcon className="size-4 transition-transform duration-500 ease-expo group-hover:rotate-90" />
                Ask my AI twin
              </AskTwinButton>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="grid size-12 place-items-center border border-line-strong text-muted transition-colors duration-300 hover:border-fg hover:text-fg"
              >
                <LinkedInIcon className="size-4" />
              </a>
            </div>
          </div>

          <div className="anim-fade-up lg:col-span-6 lg:col-start-7" style={delay(550)}>
            <Terminal timeZone={profile.location.timeZone} />
          </div>
        </div>
      </div>

      {/* Spec strip */}
      <div className="anim-fade-in border-t border-line bg-bg/60 backdrop-blur-sm" style={delay(1000)}>
        <dl className="shell grid grid-cols-2 lg:grid-cols-4">
          {about.now.map((item, i) => (
            <div
              key={item.label}
              className={`flex flex-col gap-2 py-6 ${i % 2 === 1 ? "border-l border-line pl-5" : "pr-5"} ${
                i >= 2 ? "border-t border-line lg:border-t-0" : ""
              } ${i > 0 ? "lg:border-l lg:border-line lg:pl-6" : ""}`}
            >
              <dt className="label">{item.label}</dt>
              <dd className="text-[15px] font-medium tracking-tight">{item.value}</dd>
              <dd className="text-[13px] text-muted">
                {item.label === "Based in" ? (
                  <>
                    <LocalTime timeZone={profile.location.timeZone} seconds />{" "}
                    {profile.location.timeZoneLabel} · {item.sub}
                  </>
                ) : (
                  item.sub
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
