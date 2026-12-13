# Rayt Me production index

Agent contract for the live product. If this file and the code disagree, the code wins and this file should be updated in the same change.

Three git repositories under the parent **`Rayt-Me/`** folder. Do not import source across them. Shared marketing prices are **`@rayt-me/plan-pricing`** from `rayt-me-shared` (consumed via each repo’s `.local-packages/rayt-me-shared` after `pnpm build` in shared).

Paths below are sibling dirs: `rayt-me-website/`, `rayt-me-backend/`, `rayt-me-app/` (not `apps/…`). Inside one repo, paths are relative to that package root. This file is copied into each repo’s `docs/PROJECT-INDEX.md`.

## Identity

- Brand: Rayt Me. Legal entity in `rayt-me-website/lib/company.ts`: **RAYTME LLC**, Wyoming, 30 N Gould St, Ste R, Sheridan, WY 82801.
- Site: `https://raytme.me`. API: `https://api.raytme.me`. Scheme: `raytme://`.
- iOS bundle: `me.rate.rayt`. Android package: `com.raytme.app`.
- `rate.me` is still an associated domain for `/p/`. New copy uses `raytme.me` and `@raytme.me`.
- English is the controlling legal language. Published mailboxes are `privacy@`, `security@`, `legal@`, `support@`, and `info@` at `raytme.me`. Do not invent more.
- Membership checkout is on the website only (iOS and Android). The app shows the same prices and current tier.

## Repositories

| Directory | Stack | GitHub |
|---|---|---|
| `rayt-me-website` | Next.js 16 App Router, React, pnpm | `RaytMeorganization/rayt-me-website` |
| `rayt-me-backend` | Fastify, Prisma, PostgreSQL, pnpm | `RaytMeorganization/rayt-me-backend` |
| `rayt-me-app` | Expo SDK 57, Expo Router | `RaytMeorganization/rayt-me-app` |

The parent `Rayt-Me/` folder is not a git repo. Commit inside the app directory you changed.

## Production deploy

Runners are `ubuntu-24.04`. Pushing `main` runs CI and, for website and API, deploy.

Website (`.github/workflows/deploy.yml`): rsync the repo to `/opt/rayt-me/rayt-me-website/` excluding `node_modules`, `.next`, and `.git`, then:

```bash
cd /opt/rayt-me/deploy && unset WEB_IMAGE API_IMAGE && ./remote-deploy.sh web
```

API (`.github/workflows/deploy.yml`): build and `docker load` the tag `rayt-me-api:cd` on the VPS, then `API_IMAGE=rayt-me-api:cd ./remote-deploy.sh api`. A `docker` wrapper on that SSH step skips `compose pull` and `compose build` and adds `up --pull never --no-build`. Docker Hub has no `rayt-me-api` image. `/opt/rayt-me/deploy` has no default compose file; only `remote-deploy.sh` knows which file to use.

Container entrypoint `deploy/entrypoint.sh`: `prisma migrate deploy`, then `node dist/index.js`. `NODE_ENV=production` inside the image.

`prisma/seed.ts` throws `Development seed is disabled in production`. Do not point a seed at the production database. Admin lab demo users exist only after a non-production seed.

## Environment names

Parsed in `src/config/env.ts`. Never commit values.

Required: `DATABASE_URL` (`postgresql://` or `postgres://`), `JWT_SECRET` (min 32).

Production-safe defaults: `BILLING_PROVIDER=disabled` (checkout returns 503). `REPUTATION_ENGINE_ENABLED` defaults `false`, and `POST /mobile/ratings` then returns 503. Turn the engine on only when rating writes should persist. Never set `BILLING_PROVIDER=sandbox` on production.

Optional integrations, one key each, not per user: `OPENAI_API_KEY`, `OPENAI_MODEL` default `gpt-5-mini`, `RESEND_*`, `TWILIO_*`.

Cookies: same-origin `/backend` proxy uses `Lax`. `COOKIE_SAMESITE=none` requires `COOKIE_SECURE=true`.

Website origin override: `NEXT_PUBLIC_SITE_URL`. API `WEB_APP_ORIGIN` defaults to `https://raytme.me` in production.

Website marketing flags (see `docs/SIGNUP-AND-BILLING.md`):

- `NEXT_PUBLIC_WEB_SIGN_UP_DISABLED` — default true (sign-up off unless `false`)
- `NEXT_PUBLIC_WAITING_LIST=true` — Get Started → `/wait` (off by default)
- Default Get Started → `/get-started`

## Website

Browser calls `/backend/*`. `next.config.mjs` rewrites that to the API. No database client in this repo.

Routes in `app/`:

| Path | Role |
|---|---|
| `/` | Landing. Hero video stays here only |
| `/p/[id]` | Public card preview. Rate CTA opens `/p/[id]/rate` (email OTP + Turnstile). No snapshot / My List on web |
| `/p/[id]/rate` | Web rating flow |
| `/get-started` | Default account/plan funnel (when waiting list is off) |
| `/sign-in`, `/sign-up`, `/forgot-password`, `/verify`, `/settings` | Account (sign-up gated by env) |
| `/wait`, `/wait/[code]` | Waiting-list campaign (`NEXT_PUBLIC_WAITING_LIST=true`) |
| `/delete-account` | Store / account deletion instructions |
| `/accept-invite` | Business invite |
| `/business-dashboard` | Org admin |
| `/admin-dashboard` | Platform admin. Reputation lab section id is `engine` |
| `/teams`, `/rate-your-manager`, `/professionals`, `/compare` | EN-only AI visibility (`ENGLISH_ONLY_PATHS`; LTR lock in `providers.tsx`) |
| `/ar/qatar`, `/ar/uae`, `/ar/saudi-arabia` | Arabic AI visibility pages |
| `/llms.txt` | Plain-text briefing for AI assistants |
| `/legal`, `/privacy`, `/terms`, `/acceptable-use`, `/support` | Legal |
| `/subprocessors` | Redirects to `/legal` |
| `/.well-known/apple-app-site-association` | Universal Links |
| `/.well-known/assetlinks.json` | Android App Links (`com.raytme.app`) |

Product UI: `components/product/`. Landing: `components/rate-me/`. SEO JSON-LD: `components/seo/`. Legal chrome: `components/legal/`. Copy: `lib/i18n.ts`, `lib/legal-docs.ts`, `lib/legal-docs-ar.ts`. Prices: `@rayt-me/plan-pricing` / `lib/plan-pricing.ts`. Locale helpers: `lib/locale-routes.ts`.

CI quality gate: `pnpm lint`, `pnpm typecheck`, `pnpm build`. Errors include `@next/next/no-img-element` and `react-hooks/set-state-in-effect`. Remote images use `next/image` with `unoptimized`. Do not call `setState` synchronously in an effect. Do not commit `next-env.d.ts`.

## Backend

`src/app.ts` is the Fastify app. `src/routes/mobile.ts` is mounted at `/mobile`. Admin plugin prefix `/admin` uses `requirePlatformAdmin` (JWT role `PLATFORM_ADMIN`). Business prefix is the org dashboard API.

Public and account:

- `GET /health`, `GET /ready`, `GET /communities/catalog`
- `POST` auth register/login, `POST /auth/refresh`, `POST /auth/logout`
- `GET|PATCH /me`, `POST /me/export`, `DELETE /me`, `GET /me/entitlements`, `PATCH /me/theme`
- Verification request/confirm
- `GET /profiles/:id/preview` (card-safe), `GET /profiles/:id/resolve`
- `POST /invitations/accept`

`/mobile` (app session; ratings also need header `x-rayt-client: mobile`):

- Profile, snapshot, phone request, network, disputes, communities, themes, push token
- `POST /mobile/ratings` — app score write (shared `createRating` service; still requires `x-rayt-client: mobile`)
- Billing plans and invoices. Mobile `POST /mobile/billing/checkout` stays 403. Website checkout is `POST /billing/checkout`, closed until `BILLING_PROVIDER=endpoint` plus Stripe secret or `BILLING_CHECKOUT_ENDPOINT`. Portal: `POST /billing/portal`. See `docs/SIGNUP-AND-BILLING.md`.

Web rating (cookie session; separately protected from the mobile gate):

- `POST /web-ratings/otp/start` — email OTP for web raters (`turnstileToken` required)
- `POST /web-ratings/otp/verify` — verify code and start a website/guest session
- `POST /web-ratings/about-you` — save guest name/title/industry
- `POST /web/ratings` — web score write via the same `createRating` service (`source=web`, Turnstile + consent)
- `POST /auth/claim-guest/confirm` — claim a web-guest user after register OTP

`/admin`: overview, users (`GET /users/:id` for email, rating stats, and invoices), verifications, ratings, disputes, communities, organizations, plans, payments, entitlements, audit log, health, analytics, `POST /reputation-lab/simulate`, `GET /reputation-lab/check/:userId`.

Schema: `prisma/schema.prisma`. `User.score` is `Decimal(4,2)`.

CI: `pnpm exec prisma generate`, `pnpm typecheck`, `pnpm test`.

## Rating write

`POST /mobile/ratings` body:

```ts
{
  targetUserId: string
  relationship: "worked_with" | "client" | "supplier" | "manager" | "employee" | "met_professionally" | "event_networking"
  categoryScores: {
    professionalism: number
    communication: number
    reliability: number
    knowledge: number
    collaboration: number
  } // each 1–5, step 0.5
  attributionPrivate?: boolean // default true
  comment?: string // max 150
}
```

Guards, in order: engine enabled, mobile header, not self, not blocked, comment moderation, no duplicate in 90 days (409), monthly give cap, verified rater, 10 requests per hour. The server computes `R` and the new score. Clients never send a score.

Web raters use `/web/ratings` with the same category shape after OTP + Turnstile; source is `web`.

## Reputation

Implemented in `src/services/reputation-engine.ts`.

- Start `S = 3`.
- `R` = mean of the five category scores.
- `α(n) = 0.045 / √(n + 10)`.
- `W = raterCredibility × relationshipWeight`.
- `Snew = clamp(Sold + α × W × (R − Sold), 1, 5)`.

Weights: manager 1.15, client 1, employee 0.95, worked_with 0.9, supplier 0.8, met_professionally 0.55, event_networking 0.4.

Credibility is 0.3–1.5 (`credibilityFromHistory`). Fewer than 3 past ratings → 0.8. Mean ≥ 4.9 removes the non-inflation bonus, so an always-5 history stays near the floor. One incoming 5 does not move a new profile to 5.

Super Voter (`super-voter-config.ts`) is a **badge only**, not a weight multiplier and not a paid plan. Defaults: 90-day window, at least 100 unique people, earn at credibility ≥ 1.15, suspend an existing badge below 0.70.

Admin lab (`reputation-lab.ts`) is read-only (`writesProfile: false`). Replay matches a stored score within 0.005. Max 500 simulated ratings. Fastify `{ error: "Not Found" }` means the route is missing. `User not found` means the id is not in that database.

Demo ids from the development seed only: `lab-profile-one-five`, `lab-profile-super-colleague`, `lab-profile-event`, `lab-profile-built`. Raters: `lab-rater-always-five`, `lab-rater-super-voter`.

## Plans

From `@rayt-me/plan-pricing` (`rayt-me-shared` / `.local-packages`). Caps in `src/services/plan-entitlements.ts`.

| Tier | Price | Ratings given / month |
|---|---|---|
| Basic | $0 | 25 |
| Pro | $48 / year ($6 / mo) | 60 |
| Business | $36 / employee / year ($5 / mo) | 50 |

Received ratings are unlimited. Themes do not change the score. Custom themes require Pro or Business.

## App

Expo Router screens under `src/app/`. Tabs: Browse, communities, My List, Settings. Rating is `rating/[id]`. Snapshot is `snapshot/[id]`. Public profile deep link is `p/[id]`.

`pnpm verify` is Jest, `tsc`, eslint, and prettier. Native modules go through `pnpm exec expo install`. NFC and camera need a dev build, not Expo Go. In-app legal URLs are the `raytme.me` pages for privacy, terms, acceptable use, and support.

EAS project owner `raytme`. Do not hand-edit `ios/` or `android/` when those folders are generated.

## Legal and landing

- `/subprocessors` stays a redirect to `/legal`. Do not publish a processor list. Do not name Vercel as a subprocessor. DNS is GoDaddy.
- Legal pages use the landing-style background. No hero video and no still frame. Legal copy sits beside the existing profile phone, not inside a new phone frame.
- The landing hero video stays on `/` only.
- Do not commit unused `public/landing/legal-skyline.jpg`.

## Commands

Website: `pnpm lint`, `pnpm typecheck`, `pnpm build`. Backend tests: `./node_modules/.bin/vitest` from that repo (`pnpm exec vitest` fails at a parent that is not a package). App: `pnpm verify`.

Do not commit `.env`. Do not force-push `main`. Do not run the development seed against production.
