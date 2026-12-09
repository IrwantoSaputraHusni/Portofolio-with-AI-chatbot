import { about } from "@/data/profile";
import { Spotlight } from "../interactive";
import { Reveal } from "../motion";
import { Em, SectionLabel } from "../ui";

export function About() {
  const [lead, ...rest] = about.paragraphs;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative border-b border-line py-24 md:py-36"
    >
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <SectionLabel index="01">About me</SectionLabel>
            <p className="mt-6 hidden font-mono text-xs leading-relaxed text-subtle lg:block">
              Undergraduate
              <br />
              Computer Engineering
              <br />
              Universitas Brawijaya
            </p>
          </div>
        </div>

        <div className="lg:col-span-9">
          <Reveal>
            <h2
              id="about-title"
              className="text-[clamp(2.5rem,5.8vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
            >
              Curious by default.
              <br />
              <Em>Disciplined</Em> by choice.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-2 md:gap-x-10">
            <Reveal className="md:col-span-2">
              <p className="max-w-3xl text-xl leading-snug tracking-[-0.015em] text-fg/90 md:text-[1.65rem] md:leading-[1.35]">
                {lead}
              </p>
            </Reveal>
            {rest.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="leading-relaxed text-muted md:text-[17px]">{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 md:mt-20">
            <p className="label mb-5">How I work</p>
            <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
              {about.principles.map((item, i) => (
                <li key={item.title} className="bg-bg">
                  <Spotlight className="flex h-full flex-col justify-between gap-7 p-6 sm:min-h-[210px] sm:gap-10 md:p-7">
                    <span className="font-mono text-xs text-subtle">
                      <span className="text-accent">/</span> 0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-medium tracking-[-0.02em]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                    </div>
                  </Spotlight>
                </li>
              ))}
            </ul>
          </Reveal>

          <dl className="mt-16 grid grid-cols-2 gap-y-12 md:mt-20 md:grid-cols-4">
            {about.stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 0.06}
                className="flex flex-col-reverse justify-end gap-3 border-l border-line pl-5"
              >
                <dt className="max-w-[12rem] text-sm leading-snug text-muted">{s.label}</dt>
                <dd className="text-5xl font-semibold tabular-nums tracking-[-0.06em] md:text-6xl">
                  {s.value}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
