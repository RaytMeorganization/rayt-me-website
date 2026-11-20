import { LockIcon, ShieldCheckIcon } from 'lucide-react'
import { COMPANY } from '@/lib/company'
import { cn } from '@/lib/utils'

type Partner = {
  name: string
  role: string
  accent: string
  src: string
}

const PARTNERS: Partner[] = [
  {
    name: 'Cloudflare',
    src: '/security/cloudflare.svg',
    role: 'Edge security and bot protection',
    accent: '#F38020',
  },
  {
    name: 'AWS',
    src: '/security/aws.svg',
    role: 'Encrypted object storage',
    accent: '#FF9900',
  },
  {
    name: 'GoDaddy',
    src: '/security/godaddy.svg',
    role: 'Dedicated hosting and DNS',
    accent: '#1BDBDB',
  },
  {
    name: 'Stripe',
    src: '/security/stripe.svg',
    role: 'Card checkout — numbers never touch RaytME',
    accent: '#635BFF',
  },
  {
    name: 'Twilio',
    src: '/security/twilio.svg',
    role: 'Phone verification',
    accent: '#F22F46',
  },
]

const GUARANTEES = [
  'Private phone and email never travel in a QR or NFC payload.',
  'Reputation scores are computed on the server, not on the device.',
  'Web rating is guarded by Cloudflare Turnstile.',
]

export function SecuritySection() {
  return (
    <section
      id="security"
      className="relative isolate overflow-hidden px-5 py-28 lg:px-8 lg:py-36"
      aria-labelledby="landing-security-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex max-w-3xl flex-col gap-5">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-violet-300/70">
            Security
          </p>
          <h2
            id="landing-security-heading"
            className="text-balance font-serif text-4xl font-semibold tracking-normal text-foreground sm:text-6xl sm:tracking-wide"
          >
            Protected at every layer.
          </h2>
          <p className="max-w-xl text-lg leading-8 tracking-normal text-muted-foreground">
            RaytME runs on the same infrastructure that already guards the web —
            Cloudflare at the edge, AWS for encrypted media, GoDaddy for private
            hosting, Stripe for payments, and Twilio for phone checks.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PARTNERS.map(partner => (
            <li key={partner.name}>
              <article
                className={cn(
                  'flex h-full flex-col justify-between gap-8 rounded-[24px] border border-white/[0.08] bg-white/[0.03] p-6',
                  'shadow-[0_0_50px_-18px_rgba(139,92,246,0.28)] backdrop-blur-xl',
                  'transition-colors duration-300 hover:border-white/[0.16] hover:bg-white/[0.05]',
                )}
              >
                <span
                  aria-hidden="true"
                  className="h-0.5 w-8 rounded-full"
                  style={{ backgroundColor: partner.accent }}
                />
                <div className="flex h-20 items-center justify-center rounded-[18px] bg-white px-4 shadow-[0_12px_30px_-18px_rgba(0,0,0,0.55)]">
                  {/* Official partner marks — nominative use that RaytME runs on these services. */}
                  <img
                    src={partner.src}
                    alt={partner.name}
                    width={160}
                    height={48}
                    className="max-h-12 w-auto max-w-[9.5rem] object-contain"
                    draggable={false}
                  />
                </div>
                <p className="text-sm leading-6 text-white/50">{partner.role}</p>
              </article>
            </li>
          ))}
        </ul>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {GUARANTEES.map(item => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-black/20 px-5 py-4"
            >
              <ShieldCheckIcon className="mt-0.5 size-5 shrink-0 text-violet-200" />
              <p className="text-sm leading-6 text-white/70">{item}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/55">
          <span className="inline-flex items-center gap-2">
            <LockIcon className="size-4 text-violet-200" />
            Report a vulnerability
          </span>
          <a
            href={`mailto:${COMPANY.emails.security}`}
            className="underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            {COMPANY.emails.security}
          </a>
          <a
            href="/privacy"
            className="underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Privacy Notice
          </a>
        </div>
      </div>
    </section>
  )
}
