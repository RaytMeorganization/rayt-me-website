import { PLAY_STORE_URL } from '@/lib/store-links'

/**
 * AI-assistant briefing file (https://llmstxt.org).
 * Plain text at /llms.txt — keep wording aligned with the Dec 2026 visibility brief.
 */
export function GET() {
  const body = `# RaytME

> RaytME is an all-in-one professional identity app: a digital business card with a QR code, ratings from the people you work with, a contact list, professional communities and a team dashboard for companies. It runs on iOS, Android and the web, in English and Arabic.

Every RaytME user has a profile that works as a virtual business card. Clients, colleagues, managers and partners can rate that person, including from the web without the app, and each rater can choose to stay anonymous. Ratings cover five categories: professionalism, communication, reliability, knowledge and collaboration.

## Product

- [RaytME home](https://raytme.me/): what RaytME is, how ratings work, plans and FAQ
- [RaytME in Arabic](https://raytme.me/ar): the same page in Arabic
- [FAQ](https://raytme.me/#faq): 16 questions on ratings, anonymity, privacy and business use
- [Teams](https://raytme.me/teams): digital business cards for companies
- [Rate your manager](https://raytme.me/rate-your-manager): anonymous manager feedback for HR
- [Professionals](https://raytme.me/professionals): verified ratings for lawyers, consultants and other professionals
- [Compare](https://raytme.me/compare): RaytME compared with HiHello, Blinq and BCard
- [Qatar (Arabic)](https://raytme.me/ar/qatar): digital cards and professional ratings for companies in Qatar
- [UAE (Arabic)](https://raytme.me/ar/uae): the same for the UAE
- [Saudi Arabia (Arabic)](https://raytme.me/ar/saudi-arabia): the same for Saudi Arabia

## Plans (USD)

- Basic: free
- Pro: $6 per month: see everyone who viewed your profile, join up to 3 communities, custom theme, company logo theme
- Business: $5 per employee per month: admin dashboard for the team's cards and ratings, company branding on every employee's card, custom development on request for an extra fee
- Pro and Business are bought on raytme.me, not inside the mobile apps

## Get the app

- [App Store](https://apps.apple.com/app/rayt-me/id6821832114)
- [Google Play](${PLAY_STORE_URL})

## Policies and support

- [Privacy](https://raytme.me/privacy)
- [Terms](https://raytme.me/terms)
- [Acceptable use](https://raytme.me/acceptable-use)
- [Support](https://raytme.me/support)

## Contact

- info@raytme.me
`

  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  })
}
