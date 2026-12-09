# Irwanto Saputra Husni — Portfolio

Personal portfolio site built with **Next.js 16** (App Router, Cache Components), **TypeScript**, **Tailwind CSS v4** and **Motion**.

## Run locally

```bash
npm install      # first time only
npm run dev      # http://localhost:3000
```

Production preview:

```bash
npm run build
npm start
```

## Editing content

All text, links and data live in one file: [`src/data/profile.ts`](src/data/profile.ts). No component changes are needed for routine updates.

| To…                       | Edit in `profile.ts`                                                    |
| ------------------------- | ----------------------------------------------------------------------- |
| Add your GitHub           | `profile.links.github` — appears in Work, Contact and Footer            |
| Add a portfolio project   | `projects` — set `status: "live"`, `href`, optional `repo` and `image`  |
| Add a project cover image | Put the file in `public/projects/` and set `image: "/projects/x.png"`   |
| Link a certificate        | `certifications[n].url` — the row becomes clickable                     |
| Add a career milestone    | `journey` — `status` is `"done"`, `"current"` or `"upcoming"`           |
| Update skills ticker      | `marqueeItems`                                                          |

The first project in `projects` is shown as the large featured card; the rest appear in a 3-column grid.

## Digital Twin (AI chat)

Visitors can chat with an AI "digital twin" that answers questions about your career. It opens from the
floating button (bottom-right), the hero's **Ask my AI twin** button, the `ask-twin --chat` line in the
hero terminal, and the contact section.

- **Provider:** [OpenRouter](https://openrouter.ai), model `openrouter/free` (a router that picks a free
  model at random for each request, so answer quality and speed vary).
- **API key:** read from `OPENROUTER_API_KEY` in the workspace-root `.env` (`../.env`, one level above this
  app), which `next.config.ts` loads at startup. The key stays on the server; it is never sent to the browser
  or written into the build output. Restart `npm run dev` after changing it.
- **What it knows:** its instructions are generated from `src/data/profile.ts`, so it always matches the site.
  To teach it something that isn't on the site (interests, goals, languages, availability…), add lines to
  `digitalTwin.extraKnowledge`. The intro text and suggested questions are in `digitalTwin` too.
- **Guardrails:** it answers only from those facts, says when it doesn't know and points to your email, makes
  no commitments on your behalf, refuses off-topic requests, and replies in the visitor's language.
- **Limits:** 12 messages per minute per visitor; the last 12 turns of a conversation are sent as context.
  If a free model is slow to start (18 s) or fails, the server automatically retries with another one (up to 3
  tries).
- **Optional:** set `OPENROUTER_MODEL` in `.env` to use a different OpenRouter model.

Code: `src/app/api/chat/route.ts` (server endpoint), `src/lib/twin-prompt.ts` (instructions),
`src/components/twin/` (chat UI).

## Structure

```
src/
  app/                 layout, page, icons, Open Graph image, 404
  components/
    sections/          hero, marquee, about, journey, expertise, work, contact, footer
    nav.tsx            sticky nav with active-section tracking + mobile menu
    terminal.tsx       animated terminal card in the hero
    timeline.tsx       scroll-linked career timeline
    interactive.tsx    live clock, cursor spotlight, copy-email button
    motion.tsx         reveal-on-scroll + scroll progress bar
    twin/              Digital Twin chat panel, launcher, Markdown renderer
  app/api/chat/        Digital Twin endpoint (OpenRouter proxy)
  lib/twin-prompt.ts   Digital Twin instructions, built from profile.ts
  data/profile.ts      ← all content
```

Animations respect the visitor's "reduce motion" setting.
