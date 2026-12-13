# Rayt Me Website Agent Guide

This repository is the Next.js marketing site, account dashboards, and privacy-safe public preview. Read `docs/PROJECT-INDEX.md` and `.cursor/rules` before changing product behavior.

## Hard boundary

- `/p/:id` is the public card. Rate CTA links to `/p/:id/rate` (email-verified web rating).
- Never add professional snapshot or My List to a public web profile.
- Marketing demos are illustrative and must not write real product data.
- Fetch public profiles only from the backend preview DTO; never access a database directly.

## Engineering

- Next.js 16 App Router and Server Components by default.
- Keep `app/page.tsx` thin; product components belong under `components/rate-me` and `components/product`.
- Localized routes need English and Arabic; set `lang` and `dir` together. English-only AI pages (`ENGLISH_ONLY_PATHS` in `lib/locale-routes.ts`: `/teams`, `/rate-your-manager`, `/professionals`, `/compare`) stay EN/LTR via `components/product/providers.tsx`.
- AI visibility routes, `/llms.txt`, and Organization `sameAs` (footer social links) are part of SEO — see `docs/AI_VISIBILITY_OPS.md` and `docs/SEO_AND_SEARCH_CONSOLE.md`.
- Preserve the existing ink, paper and emerald visual system.
- Fix TypeScript errors rather than suppressing them.
- Quality gate: `pnpm lint`, `pnpm typecheck`, and `pnpm build`; verify visual changes in a browser.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
