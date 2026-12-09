# AI visibility ops (F7 / F8)

Code for F1–F6 and P1–P7 ships in the website. These two checklist items need human access to Cloudflare and search consoles.

## F7 — Cloudflare must not block AI crawlers

1. Open the Cloudflare dashboard for **raytme.me**.
2. Confirm **Block AI bots** (or equivalent bot fight / AI crawler block) is **off**.
3. Allow these user agents (or keep “allow all” if that is already the policy):
   - GPTBot
   - OAI-SearchBot
   - ChatGPT-User
   - ClaudeBot
   - Claude-SearchBot
   - Claude-User
   - PerplexityBot
   - Bingbot
4. Keep `https://raytme.me/robots.txt` allowing `/` (already shipped).
5. Capture a screenshot of the Cloudflare bot settings for the brief sign-off.

## F8 — Submit the sitemap

Property: `https://raytme.me`  
Sitemap URL: `https://raytme.me/sitemap.xml`  
Contact if a new property is needed: **info@raytme.me**

1. [Google Search Console](https://search.google.com/search-console) → Sitemaps → submit `https://raytme.me/sitemap.xml` → confirm **Success / Processed**.
2. [Bing Webmaster Tools](https://www.bing.com/webmasters) → Sitemaps → submit the same URL → confirm processed.
3. Optional HTML tag verification remains via `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (see `SEO_AND_SEARCH_CONSOLE.md`).

## Verify after deploy

```bash
curl -sS https://raytme.me/llms.txt | head
curl -sS https://raytme.me/ | grep -o 'FAQPage\|sameAs\|"Basic"' | head
curl -sS https://raytme.me/sitemap.xml | grep -E 'teams|compare|qatar'
```
