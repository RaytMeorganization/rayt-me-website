import { NextResponse } from 'next/server'

/** Universal Links for Rayt Me on https://raytme.me (not api.raytme.me). */
export function GET() {
  const teamId = process.env.APPLE_TEAM_ID?.trim()
  const details = teamId
    ? [
        {
          appID: `${teamId}.me.rate.rayt`,
          // Claim profile cards only — keep `/p/:id/rate` on the website.
          paths: ['/p/*', 'NOT /p/*/rate', 'NOT /p/*/rate/*'],
        },
      ]
    : []

  return NextResponse.json(
    {
      applinks: {
        apps: [],
        details,
      },
    },
    {
      headers: {
        'content-type': 'application/json',
        // Apple fetches AASA without redirects; keep it easily cacheable but refreshable.
        'cache-control': 'public, max-age=3600',
      },
    },
  )
}
