import Link from 'next/link'
import { MarketingShell } from '@/components/product/marketing-shell'
import { MobileAppStoreCta } from '@/components/product/mobile-app-store-cta'
import { buttonVariants } from '@/components/ui/button'
import type { AiVisibilityPage } from '@/lib/ai-visibility-pages'
import { siteUrl } from '@/lib/site'
import { cn } from '@/lib/utils'

function faqJsonLd(page: AiVisibilityPage) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${siteUrl(page.path)}#faq`,
    mainEntity: page.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

/** Server-rendered AI-visibility article: copy in HTML + FAQPage JSON-LD. */
export function AiVisibilityArticle({ page }: { page: AiVisibilityPage }) {
  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(page)) }}
      />
      <article className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          RaytME
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {page.heading}
        </h1>
        {page.intro.trim() ? (
          <p className="mt-5 text-base leading-8 text-muted-foreground">{page.intro}</p>
        ) : null}

        <div className="mt-10 space-y-8">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-brand text-xl font-semibold text-foreground">{section.heading}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>

        <section id="faq" className="mt-12 border-t border-white/10 pt-10" aria-labelledby="ai-faq-heading">
          <h2 id="ai-faq-heading" className="font-brand text-xl font-semibold text-foreground">
            {page.locale === 'ar' ? 'أسئلة شائعة' : 'Frequently asked questions'}
          </h2>
          <div className="mt-6 space-y-6">
            {page.faq.map((item) => (
              <div key={item.q}>
                <h3 className="text-base font-semibold text-foreground">{item.q}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Link
            href="/#pricing"
            className={cn(buttonVariants({ className: 'rounded-full bg-white text-black hover:bg-white/90' }))}
          >
            {page.locale === 'ar' ? 'عرض الخطط' : 'See pricing'}
          </Link>
          <Link
            href="/"
            className={cn(buttonVariants({ variant: 'outline', className: 'rounded-full' }))}
          >
            {page.locale === 'ar' ? 'الصفحة الرئيسية' : 'RaytME home'}
          </Link>
        </div>

        <div className="mt-10">
          <MobileAppStoreCta />
        </div>
      </article>
    </MarketingShell>
  )
}
