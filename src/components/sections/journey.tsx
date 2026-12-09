import { journey } from "@/data/profile";
import { Reveal } from "../motion";
import { Timeline } from "../timeline";
import { Em, SectionLabel } from "../ui";

export function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="relative border-b border-line py-24 md:py-36"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <SectionLabel index="02">Career journey</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <Reveal>
              <h2
                id="journey-title"
                className="text-[clamp(2.5rem,5.8vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
              >
                The path so far —
                <br />
                <Em>and what&apos;s next.</Em>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
                From the first lecture to full-stack training: the milestones, credentials and chapters that
                shape how I build.
              </p>
            </Reveal>
          </div>
        </div>

        <Timeline items={journey} />
      </div>
    </section>
  );
}
