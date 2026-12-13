# SEO strategy (Google Starter Guide alignment)

Based on [Google’s SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide). Technical SEO (metadata, crawl, structured data) is the baseline; marketing and AI-visibility pages continue to evolve with product copy — do not treat landing wording as frozen.

## Realistic timeline (from Google)

> “Some changes might take effect in a few hours, others could take several months… wait a few weeks to assess… **there's no guarantee** that any particular site will be added to Google's index.”

**Ranking the homepage in ~2 days is not something technical SEO can promise.** What we optimize for is: **crawl → index → correct title/snippet/FAQ rich results** after you verify Search Console and request indexing.

## What we implemented (starter guide → code)

| Starter guide topic | Implementation |
| --- | --- |
| Help Google find content | `app/sitemap.ts`, `app/robots.ts`, canonical URLs |
| Sitemap submit | Manual step in Search Console (`/sitemap.xml`) |
| Canonical / duplicate URLs | `buildHomePageMetadata()`, `buildPublicPageMetadata()`, `metadataBase` |
| Title links & snippets | Unique `title` + `description` per public route |
| Structured data | `RootJsonLd`: WebSite, Organization (`sameAs` from footer social + store URLs), WebPage, SoftwareApplication, FAQPage (`lib/landing-faq.ts`) |
| Breadcrumbs | `BreadcrumbJsonLd` on `/privacy`, `/terms` |
| Site identity | `app/manifest.ts`, favicons in `app/layout.tsx` |
| Social previews | Open Graph + Twitter images (`/icon.svg`) |
| AI / LLM briefing | `app/llms.txt/route.ts` → `/llms.txt` |
| AI-visibility pages | `/teams`, `/rate-your-manager`, `/professionals`, `/compare`, `/ar/qatar`, `/ar/uae`, `/ar/saudi-arabia` in sitemap (`lib/ai-visibility-pages.ts`) |
| EN-only marketing | `ENGLISH_ONLY_PATHS` stay EN/LTR via `providers.tsx` (language control can still send users to `/ar`) |
| Block private app areas | `robots.txt` disallows settings, dashboards, invite tokens |
| Monitor | Search Console + optional `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` |

## Your launch checklist (required for “working” SEO)

1. Deploy `main` with this code.
2. Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` → verify property in Search Console.
3. Submit `https://raytme.me/sitemap.xml`.
4. URL Inspection → `https://raytme.me/` → **Request indexing**.
5. After 48–72h, check `site:raytme.me` and GSC **Pages** / **Performance**.

## What still drives rankings

Google: **helpful, unique, people-first content** and **links from other sites**. Long-term growth = content + backlinks + GSC monitoring—not meta tags alone.

See also:

- [SEO_AND_SEARCH_CONSOLE.md](./SEO_AND_SEARCH_CONSOLE.md) — property setup and verification
- [AI_VISIBILITY_OPS.md](./AI_VISIBILITY_OPS.md) — Cloudflare AI bots + Bing/GSC sitemap ops
