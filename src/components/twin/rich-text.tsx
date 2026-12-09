import type { ReactNode } from "react";

/**
 * Minimal, safe Markdown renderer for chat replies: paragraphs, bullet / numbered lists,
 * **bold**, `code`, [links](https://…), bare URLs and email addresses. No raw HTML.
 */

type Block = { type: "p"; lines: string[] } | { type: "ul" | "ol"; items: string[] };

function parseBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  let paragraphOpen = false;

  for (const raw of text.split("\n")) {
    const line = raw.trimEnd();
    const bullet = /^\s*[-*•]\s+(.*)$/.exec(line);
    const numbered = /^\s*\d+[.)]\s+(.*)$/.exec(line);
    const last = blocks[blocks.length - 1];

    if (bullet || numbered) {
      const type = bullet ? "ul" : "ol";
      const item = (bullet ?? numbered)![1];
      if (last && last.type === type) last.items.push(item);
      else blocks.push({ type, items: [item] });
      paragraphOpen = false;
    } else if (!line.trim()) {
      paragraphOpen = false;
    } else {
      const content = line.replace(/^#{1,6}\s+/, ""); // headings render as plain lines
      if (paragraphOpen && last?.type === "p") last.lines.push(content);
      else blocks.push({ type: "p", lines: [content] });
      paragraphOpen = true;
    }
  }
  return blocks;
}

const INLINE =
  /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s)]+[^\s).,;:!?]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

function safeHref(href: string): string | null {
  if (/^https?:\/\//i.test(href) || /^mailto:/i.test(href)) return href;
  if (/^[\w.+-]+@[\w-]+(\.[\w-]+)+$/.test(href)) return `mailto:${href}`;
  return null;
}

function Anchor({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="break-words text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
    >
      {children}
    </a>
  );
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={key} className="font-semibold text-fg">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code key={key} className="bg-white/[0.07] px-1 py-px font-mono text-[0.88em]">
          {part.slice(1, -1)}
        </code>
      );
    }
    const md = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (md) {
      const href = safeHref(md[2]);
      return href ? (
        <Anchor key={key} href={href}>
          {md[1]}
        </Anchor>
      ) : (
        md[1]
      );
    }
    const href = /^https?:\/\//.test(part) || part.includes("@") ? safeHref(part) : null;
    if (href) {
      return (
        <Anchor key={key} href={href}>
          {part}
        </Anchor>
      );
    }
    return part;
  });
}

export function RichText({ text, after }: { text: string; after?: ReactNode }) {
  const blocks = parseBlocks(text);
  return (
    <div className="space-y-3">
      {blocks.map((block, b) => {
        const isLast = b === blocks.length - 1;
        if (block.type === "p") {
          return (
            <p key={b}>
              {block.lines.map((line, l) => (
                <span key={l}>
                  {l > 0 && <br />}
                  {renderInline(line, `${b}-${l}`)}
                </span>
              ))}
              {isLast && after}
            </p>
          );
        }
        const List = block.type === "ul" ? "ul" : "ol";
        return (
          <List key={b} className="space-y-1.5">
            {block.items.map((item, i) => (
              <li key={i} className="flex gap-2.5">
                <span
                  aria-hidden
                  className="mt-[0.55em] shrink-0 font-mono text-[10px] leading-none text-accent"
                >
                  {block.type === "ul" ? "■" : `${String(i + 1).padStart(2, "0")}`}
                </span>
                <span>
                  {renderInline(item, `${b}-${i}`)}
                  {isLast && i === block.items.length - 1 && after}
                </span>
              </li>
            ))}
          </List>
        );
      })}
      {blocks.length === 0 && after}
    </div>
  );
}
