import { localeAlternates } from '@/lib/locale-routes'
import { landingFaqForLocale } from '@/lib/landing-faq'
import type { Locale } from '@/lib/types'
import type { Metadata } from 'next'

import { SITE_ORIGIN, siteUrl } from '@/lib/site'
import { APP_STORE_URL, IOS_APP_STORE_APP_ID, PLAY_STORE_URL } from '@/lib/store-links'

const DEFAULT_TITLE = 'RaytME — Virtual Business Card & Professional Reputation'
const DEFAULT_DESCRIPTION =
  'Your RaytME profile is your virtual business card. Share it, connect instantly, and carry a portable professional reputation that stays current.'

/** Arabic home title/description (F5) — English home stays unchanged. */
const AR_HOME_TITLE = '‏RaytME — بطاقة أعمال رقمية وسمعة مهنية موثّقة'
const AR_HOME_DESCRIPTION =
  'ملفك على RaytME هو بطاقة أعمالك الرقمية: شاركه برمز QR، واحفظ جهات اتصالك، واحصل على تقييمات مهنية تبقى معك أينما عملت.'

const OG_IMAGE_PATH = '/icon.svg'

const ORGANIZATION_SAME_AS = [
  'https://www.linkedin.com/company/raytme2026',
  'https://www.instagram.com/rayt_me/',
  'https://www.facebook.com/raytmeapp/',
  'https://www.tiktok.com/@raytme.me',
  'https://apps.apple.com/app/rayt-me/id6821832114',
  PLAY_STORE_URL,
] as const

function defaultOpenGraphImages() {
  const url = siteUrl(OG_IMAGE_PATH)
  return [{ url, width: 512, height: 512, alt: 'RaytME' }]
}

export const SITE_SEO_KEYWORDS = [
  'virtual business card',
  'professional reputation',
  'professional ratings',
  'credibility score',
  'digital business card',
  'QR business card',
  'NFC business card',
  'RaytME',
  'rate.me',
  'بطاقة عمل رقمية',
  'سمعة مهنية',
  'تقييم مهني',
] as const

function googleSiteVerification(): string | undefined {
  const raw =
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
    process.env.GOOGLE_SITE_VERIFICATION?.trim()
  if (!raw) return undefined
  return raw.replace(/^google-site-verification=/i, '').trim()
}

/** Root metadata — safe defaults; optional GSC token via env only (no config file changes). */
export function buildRootMetadata(): Metadata {
  const google = googleSiteVerification()
  return {
    title: {
      default: DEFAULT_TITLE,
      template: '%s · RaytME',
    },
    description: DEFAULT_DESCRIPTION,
    metadataBase: new URL(SITE_ORIGIN),
    // No root alternates: pages without their own metadata must not inherit canonical "/".
    applicationName: 'RaytME',
    openGraph: {
      title: DEFAULT_TITLE,
      description: 'Your RaytME profile is your virtual business card — with a reputation that travels.',
      url: SITE_ORIGIN,
      siteName: 'RaytME',
      type: 'website',
      locale: 'en_US',
      alternateLocale: ['ar'],
      images: defaultOpenGraphImages(),
    },
    twitter: {
      card: 'summary_large_image',
      title: DEFAULT_TITLE,
      description: 'Your RaytME profile is your virtual business card — with a reputation that travels.',
      images: [siteUrl(OG_IMAGE_PATH)],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    keywords: [...SITE_SEO_KEYWORDS],
    generator: 'RaytME',
    category: 'business',
    itunes: {
      appId: IOS_APP_STORE_APP_ID,
    },
    ...(google ? { verification: { google } } : {}),
  }
}

/** Landing page metadata (canonical + OG URL); does not change on-page copy. */
export function buildHomePageMetadata(locale: Locale = 'en'): Metadata {
  const alternates = localeAlternates('/', locale)
  const title = locale === 'ar' ? AR_HOME_TITLE : DEFAULT_TITLE
  const description = locale === 'ar' ? AR_HOME_DESCRIPTION : DEFAULT_DESCRIPTION
  return {
    title: { absolute: title },
    description,
    alternates,
    openGraph: {
      url: alternates.canonical,
      locale: locale === 'ar' ? 'ar' : 'en_US',
      title,
      description,
      images: defaultOpenGraphImages(),
    },
  }
}

export function buildPublicPageMetadata(options: {
  title: string
  description: string
  path: `/${string}`
  /** Auth/funnel pages: keep links followable but out of the index. */
  noindex?: boolean
  locale?: Locale
}): Metadata {
  const locale = options.locale ?? 'en'
  const canonical = siteUrl(options.path)
  return {
    title: options.title,
    description: options.description,
    alternates: { canonical },
    ...(options.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: options.title,
      description: options.description,
      url: canonical,
      type: 'website',
      locale: locale === 'ar' ? 'ar' : 'en_US',
      images: defaultOpenGraphImages(),
    },
    twitter: {
      card: 'summary',
      title: options.title,
      description: options.description,
    },
  }
}

export function buildRootJsonLdGraph(locale: Locale = 'en') {
  const faqItems = landingFaqForLocale(locale)
  const homePath = locale === 'ar' ? '/ar' : '/'
  const homeUrl = siteUrl(homePath)
  // Prefer https://raytme.me/#faq (with slash) for the English home FAQ id.
  const faqId = locale === 'ar' ? `${homeUrl}#faq` : `${SITE_ORIGIN}/#faq`
  const pageTitle = locale === 'ar' ? AR_HOME_TITLE : DEFAULT_TITLE
  const pageDescription = locale === 'ar' ? AR_HOME_DESCRIPTION : DEFAULT_DESCRIPTION

  const faqPage = {
    '@type': 'FAQPage',
    '@id': faqId,
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        url: SITE_ORIGIN,
        name: 'RaytME',
        description: DEFAULT_DESCRIPTION,
        inLanguage: ['en', 'ar'],
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_ORIGIN}/#organization`,
        name: 'RaytME',
        legalName: 'RAYTME LLC',
        url: SITE_ORIGIN,
        description: 'Your virtual business card, with a portable professional reputation.',
        logo: {
          '@type': 'ImageObject',
          url: siteUrl(OG_IMAGE_PATH),
        },
        sameAs: [...ORGANIZATION_SAME_AS],
      },
      {
        '@type': 'WebPage',
        '@id': `${homeUrl}#webpage`,
        url: homeUrl,
        name: pageTitle,
        description: pageDescription,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        about: { '@id': `${SITE_ORIGIN}/#organization` },
        mainEntity: { '@id': faqId },
        inLanguage: locale === 'ar' ? 'ar' : 'en',
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: siteUrl(OG_IMAGE_PATH),
        },
        hasPart: [
          {
            '@type': 'WebPageElement',
            isAccessibleForFree: true,
            name: 'Pricing',
            url: `${homeUrl}#pricing`,
          },
          {
            '@type': 'WebPageElement',
            isAccessibleForFree: true,
            name: 'FAQ',
            url: faqId,
          },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_ORIGIN}/#app`,
        name: 'RaytME',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'iOS, Android, Web',
        offers: [
          { '@type': 'Offer', name: 'Basic', price: '0', priceCurrency: 'USD' },
          {
            '@type': 'Offer',
            name: 'Pro',
            price: '6',
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '6',
              priceCurrency: 'USD',
              unitText: 'per month',
            },
          },
          {
            '@type': 'Offer',
            name: 'Business',
            price: '5',
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '5',
              priceCurrency: 'USD',
              unitText: 'per employee per month',
            },
          },
        ],
        description:
          'A virtual business card and portable professional reputation profile you can share by link, QR, or email signature.',
        url: SITE_ORIGIN,
        downloadUrl: [APP_STORE_URL, PLAY_STORE_URL],
      },
      faqPage,
    ],
  }
}
