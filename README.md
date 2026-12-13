# Rayt Me Website

The Next.js marketing website and read-only public profile preview for Rayt Me.

## Responsibilities

- Product marketing, pricing and conversion
- English and Arabic with RTL support (localized routes); English-only AI marketing pages stay LTR
- SEO, structured metadata (JSON-LD), `/llms.txt`, and AI-visibility pages
- Public `/p/:id` business-card preview; Rate opens `/p/:id/rate` (email OTP + Turnstile)
- `/get-started` account/plan funnel (default Get Started CTA)
- Web sign-in, settings, verification, business/admin dashboards (when auth flags allow)
- Privacy and terms at `/privacy` and `/terms`
- App Store and Google Play calls to action

## Product boundary

Public `/p/:id` is a **card preview only**. The Rate CTA opens `/p/:id/rate` (email OTP + Cloudflare Turnstile web rating). The website must **never** offer professional snapshot or My List. Marketing demonstrations may illustrate these features but cannot write product data for them.

## Structure

```text
app/                    # App Router pages and metadata
components/rate-me/     # Landing / marketing sections
components/product/     # Public card, auth, dashboards, get-started, web rating
components/seo/         # JSON-LD helpers
components/legal/       # Legal document chrome
components/ui/          # Shared web primitives
lib/                    # API client, i18n, SEO, pricing, locale routes, funnels
public/                 # Local website assets
```

## Development

```bash
pnpm install   # required — fixes “Cannot find module 'next'” and Playwright types in the IDE
cp .env.example .env   # API_PROXY_TARGET=http://127.0.0.1:4000
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
```

Open **`Rayt-Me.code-workspace`** from the parent folder so this package’s `node_modules/typescript` is used (see `.vscode/settings.json`).

### Auth and Get Started

- Sign-up is **disabled by default** (`NEXT_PUBLIC_WEB_SIGN_UP_DISABLED=true` in `.env.example`). Set it to `false` to enable `/sign-up`.
- Waiting list is **off by default**. Set `NEXT_PUBLIC_WAITING_LIST=true` to send Get Started to `/wait`.
- Otherwise Get Started goes to **`/get-started`** by default.
- Optional: `NEXT_PUBLIC_WEB_SIGN_IN_DISABLED=true` hides sign-in CTAs and routes.

Stack: Next.js 16, React 19, TypeScript, Tailwind CSS 4 and pnpm.
