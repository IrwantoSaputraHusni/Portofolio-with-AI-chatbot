import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export const metadata = {
  title: "404 — Not found",
};

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-screen flex-col justify-between overflow-hidden">
      <div aria-hidden className="bg-grid mask-radial absolute inset-0 -z-10 opacity-70" />
      <div className="shell flex items-center justify-between border-b border-line py-5">
        <p className="label">( Error — 404 )</p>
        <p className="label">Route not found</p>
      </div>

      <div className="shell py-20">
        <p className="font-mono text-sm text-accent">❯ cd ./this-page</p>
        <p className="mt-2 font-mono text-sm text-muted">zsh: no such file or directory</p>
        <h1 className="mt-10 text-[clamp(3rem,10vw,9rem)] font-semibold leading-[0.88] tracking-[-0.06em]">
          This page
          <br />
          hasn&apos;t <em className="font-serif font-normal italic text-accent">shipped</em> yet.
        </h1>
        <Link
          href="/"
          className="group mt-12 inline-flex h-12 items-center gap-3 bg-accent px-5 text-sm font-medium text-accent-ink transition-colors hover:bg-fg"
        >
          Back to the homepage
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="shell border-t border-line py-5">
        <p className="label">© Irwanto Saputra Husni</p>
      </div>
    </main>
  );
}
