import { marqueeItems } from "@/data/profile";

function Star() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-[0.55em] shrink-0 text-accent">
      <path
        fill="currentColor"
        d="M12 0c.4 6.4 5.6 11.6 12 12-6.4.4-11.6 5.6-12 12-.4-6.4-5.6-11.6-12-12C6.4 11.6 11.6 6.4 12 0Z"
      />
    </svg>
  );
}

export function Marquee() {
  return (
    <section
      aria-label="Skills and focus areas"
      className="marquee relative overflow-hidden border-b border-line bg-elev"
    >
      <div className="anim-marquee flex w-max py-7 md:py-9">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {marqueeItems.map((item, i) => (
              <li
                key={item}
                className="flex items-center gap-10 pr-10 text-[clamp(1.6rem,3.4vw,3rem)] leading-none tracking-[-0.035em]"
              >
                <span
                  className={
                    i % 2 === 0
                      ? "font-semibold text-fg"
                      : "font-serif font-normal italic tracking-[-0.01em] text-muted"
                  }
                >
                  {item}
                </span>
                <Star />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-elev to-transparent md:w-40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-elev to-transparent md:w-40"
      />
    </section>
  );
}
