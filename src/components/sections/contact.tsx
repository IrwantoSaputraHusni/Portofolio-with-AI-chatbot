import type { ComponentType, SVGProps } from "react";
import { profile } from "@/data/profile";
import { ArrowUpRight, GitHubIcon, InstagramIcon, LinkedInIcon, MailIcon, SparkIcon } from "../icons";
import { CopyEmail } from "../interactive";
import { Reveal } from "../motion";
import { AskTwinButton } from "../twin/ask-twin-button";
import { Corners, Em, SectionLabel, StatusDot } from "../ui";

type Channel = {
  label: string;
  handle: string;
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export function Contact() {
  const channels: Channel[] = [
    { label: "LinkedIn", handle: "Irwanto Saputra Husni", href: profile.links.linkedin, Icon: LinkedInIcon },
    {
      label: "Instagram",
      handle: profile.links.instagramHandle,
      href: profile.links.instagram,
      Icon: InstagramIcon,
    },
    ...(profile.links.github
      ? [{ label: "GitHub", handle: "View repositories", href: profile.links.github, Icon: GitHubIcon }]
      : []),
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden border-b border-line py-24 md:py-40"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_100%,#000_20%,transparent_70%)]" />
        <div className="absolute -bottom-72 left-1/2 h-[520px] w-[1100px] -translate-x-1/2 rounded-full bg-accent/[0.11] blur-[150px]" />
      </div>

      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <SectionLabel index="05">Contact</SectionLabel>
          <p className="flex items-center gap-3 font-mono text-xs text-muted">
            <StatusDot />
            Inbox open — say hello
          </p>
        </div>

        <Reveal>
          <h2
            id="contact-title"
            className="mt-12 text-[clamp(3rem,9.4vw,9rem)] font-semibold leading-[0.88] tracking-[-0.06em] md:mt-16"
          >
            Let&apos;s build
            <br />
            something <Em className="pr-[0.04em]">together.</Em>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">
              Whether it&apos;s a project, a team or a conversation about tech, my inbox is open. I&apos;m
              always keen to connect with people who share a growth mindset.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className="relative">
              <Corners />
              <div className="flex items-stretch border border-line-strong bg-elev/80 p-1.5 backdrop-blur">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex min-w-0 flex-1 items-center gap-4 px-3 transition-colors duration-300 hover:text-accent sm:px-4"
                >
                  <MailIcon className="hidden size-5 shrink-0 text-muted transition-colors group-hover:text-accent sm:block" />
                  <span className="truncate text-[clamp(0.95rem,2.4vw,1.6rem)] font-medium tracking-[-0.03em]">
                    {profile.email}
                  </span>
                </a>
                <CopyEmail email={profile.email} />
              </div>
            </div>

            <ul className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2">
              {channels.map(({ label, handle, href, Icon }) => (
                <li key={label} className="bg-bg">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 p-5 transition-colors duration-300 hover:bg-elev"
                  >
                    <span className="flex items-center gap-4">
                      <span className="grid size-10 place-items-center border border-line text-muted transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
                        <Icon className="size-4" />
                      </span>
                      <span>
                        <span className="block text-[15px] font-medium">{label}</span>
                        <span className="block text-sm text-muted">{handle}</span>
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>

            <AskTwinButton className="group mt-6 flex w-full items-center justify-between gap-4 border border-accent/30 bg-accent-soft p-5 text-left transition-colors duration-300 hover:border-accent/70">
              <span className="flex items-center gap-4">
                <span className="grid size-10 shrink-0 place-items-center bg-accent text-accent-ink">
                  <SparkIcon className="size-4 transition-transform duration-500 ease-expo group-hover:rotate-90" />
                </span>
                <span>
                  <span className="block text-[15px] font-medium">Prefer an instant answer?</span>
                  <span className="block text-sm text-muted">
                    Ask my AI digital twin about my studies, skills and journey.
                  </span>
                </span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </AskTwinButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
