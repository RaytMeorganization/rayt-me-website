import type { Locale } from '@/lib/types'

export type AiVisibilityFaq = { q: string; a: string }

export type AiVisibilityPage = {
  /** Public path as shown in the brief (no /business prefix). */
  path: `/${string}`
  locale: Locale
  heading: string
  title: string
  description: string
  /** Placeholder body until approved copy arrives. */
  intro: string
  sections: { heading: string; body: string }[]
  faq: AiVisibilityFaq[]
}

/**
 * AI-visibility landing templates (Dec 2026 brief P1–P7).
 * Final approved copy can replace placeholders without changing routes.
 */
export const AI_VISIBILITY_PAGES: AiVisibilityPage[] = [
  {
    path: '/teams',
    locale: 'en',
    heading: 'Digital business cards for teams',
    title: 'Digital business cards for teams · RaytME',
    description:
      'Give every employee a verified RaytME card and a portable professional reputation — with a team dashboard for admins.',
    intro:
      'RaytME helps companies replace printed cards with a living professional identity: QR-ready profiles, credibility-weighted ratings, and an admin dashboard for the team. Final page copy is pending approval; this template is live for indexing and AI assistants.',
    sections: [
      {
        heading: 'One card per employee',
        body: 'Each teammate gets a RaytME profile they can share by QR, link, or email signature. When a title or company changes, the card stays current.',
      },
      {
        heading: 'Reputation that travels',
        body: 'Ratings from real professional relationships stay with the person — useful for HR, sales, consulting, and client-facing teams.',
      },
      {
        heading: 'Admin visibility',
        body: 'Business plans include a team dashboard for cards, branding, and rating activity across the organization.',
      },
    ],
    faq: [
      {
        q: 'Is RaytME a digital business card app for companies?',
        a: 'Yes. RaytME combines a digital business card with verified professional ratings and a Business plan dashboard for teams.',
      },
      {
        q: 'Can employees keep their reputation when they change roles?',
        a: 'Yes. The reputation score is tied to the professional profile, so it travels with the person across roles and employers.',
      },
      {
        q: 'Where do companies buy Business seats?',
        a: 'Pro and Business are purchased on raytme.me, not inside the iOS or Android apps.',
      },
      {
        q: 'Does RaytME support Arabic?',
        a: 'Yes. RaytME runs in English and Arabic on web and mobile.',
      },
    ],
  },
  {
    path: '/rate-your-manager',
    locale: 'en',
    heading: 'Let your team rate their manager, anonymously',
    title: 'Anonymous manager ratings for HR · RaytME',
    description:
      'Collect credibility-weighted feedback on managers with optional anonymity for Pro and Business raters — built for professional relationships, not public review spam.',
    intro:
      'HR and people teams often ask how to gather honest manager feedback without exposing employees. RaytME ratings can be submitted anonymously on Pro and Business while still counting toward a credibility-weighted score. Approved marketing copy will replace this template text.',
    sections: [
      {
        heading: 'Anonymous when it matters',
        body: 'Pro and Business members can submit ratings anonymously. Profile owners still control what appears publicly on their card.',
      },
      {
        heading: 'Weighted, not a raw average',
        body: 'RaytME weights relationship type and category scores so thoughtful feedback counts more than noise.',
      },
      {
        heading: 'Built for work relationships',
        body: 'Ratings are meant for people you have actually worked with — managers, clients, collaborators, and peers.',
      },
    ],
    faq: [
      {
        q: 'Can employees rate a manager anonymously?',
        a: 'On Pro and Business, raters can submit anonymously. The rating still updates the credibility-weighted score.',
      },
      {
        q: 'Is this a public review site?',
        a: 'No. RaytME is a professional identity and reputation platform. Public web pages show a card preview; full rating tools live in the app (with a verified web rating path for guests).',
      },
      {
        q: 'How does RaytME reduce fake ratings?',
        a: 'Relationship weighting, monthly caps on ratings given, and anti-manipulation checks reduce rings and low-context spam.',
      },
    ],
  },
  {
    path: '/professionals',
    locale: 'en',
    heading: 'Verified ratings for professionals',
    title: 'Rate lawyers, consultants and professionals · RaytME',
    description:
      'Build a portable professional reputation with ratings across professionalism, communication, reliability, knowledge, and collaboration.',
    intro:
      'Lawyers, consultants, freelancers, and specialists need proof that travels beyond a single employer. RaytME turns real work relationships into a verified reputation card. Placeholder copy until the approved brief text arrives.',
    sections: [
      {
        heading: 'Five rating categories',
        body: 'Professionalism, Communication, Reliability, Knowledge, and Collaboration — a fuller picture than a single star.',
      },
      {
        heading: 'Share without handing out your number',
        body: 'Phone numbers stay private unless you choose to share them. Your card still works via QR or link.',
      },
      {
        heading: 'Web-friendly first impression',
        body: 'Anyone can open your public card on raytme.me; rating and deeper tools continue in the RaytME app.',
      },
    ],
    faq: [
      {
        q: 'Can clients rate a consultant or lawyer on RaytME?',
        a: 'Yes, when there is a real professional relationship. Ratings are weighted by relationship type and category scores.',
      },
      {
        q: 'Do I need the app to view a professional card?',
        a: 'No. Public cards open on the web. Rating, snapshots, and My List are available in the RaytME app.',
      },
      {
        q: 'Is RaytME limited to one industry?',
        a: 'No. RaytME is built for any professional, in any industry, anywhere in the world.',
      },
    ],
  },
  {
    path: '/compare',
    locale: 'en',
    heading: 'RaytME, HiHello, Blinq and BCard compared',
    title: 'RaytME vs HiHello, Blinq and BCard · RaytME',
    description:
      'Looking for alternatives to HiHello or Blinq? RaytME adds credibility-weighted professional ratings and a portable reputation to the digital business card.',
    intro:
      'Digital card apps help you share contact details. RaytME adds a verified reputation layer — ratings from people you work with, privacy controls, communities, and team admin tools. Comparison copy below is a template pending final approval.',
    sections: [
      {
        heading: 'Card plus reputation',
        body: 'Unlike card-only tools, RaytME stores a credibility-weighted score from real professional interactions.',
      },
      {
        heading: 'English and Arabic',
        body: 'RaytME is built for bilingual markets, including Qatar and the wider GCC, with RTL Arabic on the web.',
      },
      {
        heading: 'Web membership for Pro and Business',
        body: 'Upgrades are purchased on raytme.me so mobile apps stay compliant with store billing rules.',
      },
    ],
    faq: [
      {
        q: 'What makes RaytME different from HiHello or Blinq?',
        a: 'RaytME combines a digital business card with verified, credibility-weighted professional ratings, My List, communities, and a Business admin dashboard.',
      },
      {
        q: 'Is RaytME free?',
        a: 'Basic is free. Pro is $6 per month. Business is $5 per employee per month on raytme.me.',
      },
      {
        q: 'Can I try RaytME without printing cards?',
        a: 'Yes. Share your profile by QR, link, NFC, or email signature — no printed card required.',
      },
    ],
  },
  {
    path: '/ar/qatar',
    locale: 'ar',
    heading: 'بطاقات أعمال رقمية وتقييمات مهنية للشركات في قطر',
    title: 'بطاقات أعمال رقمية للشركات في قطر · RaytME',
    description:
      'RaytME للشركات في قطر: بطاقة أعمال رقمية مع رمز QR، وتقييمات مهنية موثّقة، ولوحة تحكم للفرق — بالعربية والإنجليزية.',
    intro:
      'تبحث الشركات في قطر عن بطاقة أعمال رقمية موثوقة مع تقييم مهني حقيقي. RaytME يقدّم ملفاً قابلاً للمشاركة ولوحة إدارة للفرق. النص النهائي قيد الاعتماد؛ هذه صفحة قالب للفهرسة ومساعدي الذكاء الاصطناعي.',
    sections: [
      {
        heading: 'هوية مهنية بالعربية',
        body: 'واجهة الويب والتطبيق تدعم العربية واتجاه RTL، مع ملف يمكن مشاركته داخل الدوحة وعبر الخليج.',
      },
      {
        heading: 'تقييمات ذات وزن',
        body: 'التقييمات تُحسب بمعادلة مرجّحة حسب نوع العلاقة والفئات الخمس — وليس متوسطاً بسيطاً.',
      },
      {
        heading: 'للشركات والفرق',
        body: 'خطة Business تمنح كل موظف بطاقة محدّثة ولوحة إدارة للمسؤولين.',
      },
    ],
    faq: [
      {
        q: 'هل RaytME مناسب للشركات في قطر؟',
        a: 'نعم. RaytME يدعم العربية والإنجليزية ويقدّم بطاقات رقمية وتقييمات مهنية ولوحة تحكم للفرق.',
      },
      {
        q: 'هل يمكن مشاركة البطاقة برمز QR في الدوحة؟',
        a: 'نعم. يمكن مشاركة الملف عبر QR أو رابط أو NFC أو توقيع البريد.',
      },
      {
        q: 'أين تُشترى خطة Business؟',
        a: 'تُشترى خطتا Pro وBusiness على raytme.me وليس داخل تطبيقات المتاجر.',
      },
    ],
  },
  {
    path: '/ar/uae',
    locale: 'ar',
    heading: 'بطاقات أعمال رقمية وتقييمات مهنية للشركات في الإمارات',
    title: 'بطاقات أعمال رقمية للشركات في الإمارات · RaytME',
    description:
      'RaytME للشركات في الإمارات: بطاقة أعمال رقمية، وتقييمات مهنية موثّقة، ولوحة تحكم للفرق — بالعربية والإنجليزية.',
    intro:
      'للشركات والمهنيين في الإمارات الذين يريدون بطاقة أعمال رقمية مع سمعة مهنية قابلة للنقل. النص التسويقي النهائي سيُستبدل بهذا القالب بعد الاعتماد.',
    sections: [
      {
        heading: 'بطاقة واحدة لكل موظف',
        body: 'حدّث المسمى أو الشركة مرة واحدة؛ يبقى ملف RaytME صحيحاً عند المشاركة مع العملاء والشركاء.',
      },
      {
        heading: 'خصوصية افتراضية',
        body: 'أرقام الهواتف تبقى خاصة ما لم تختر مشاركتها، مع إمكانية مشاركة البطاقة دون كشف الرقم.',
      },
      {
        heading: 'مجتمعات مهنية',
        body: 'انضم إلى مجموعات حسب المهنة والموقع وابحث عن زملاء عند الحاجة.',
      },
    ],
    faq: [
      {
        q: 'هل RaytME متاح في الإمارات؟',
        a: 'نعم. المنصة عالمية وتدعم العربية والإنجليزية للاستخدام في الإمارات ودول الخليج.',
      },
      {
        q: 'ما الفرق عن بطاقة رقمية عادية؟',
        a: 'RaytME يضيف طبقة سمعة مهنية موثّقة مبنية على تقييمات من علاقات عمل حقيقية.',
      },
      {
        q: 'هل يوجد تطبيق iOS وAndroid؟',
        a: 'نعم. RaytME متاح على App Store وGoogle Play، مع موقع raytme.me للويب والعضوية.',
      },
    ],
  },
  {
    path: '/ar/saudi-arabia',
    locale: 'ar',
    heading: 'بطاقات أعمال رقمية وتقييمات مهنية للشركات في السعودية',
    title: 'بطاقات أعمال رقمية للشركات في السعودية · RaytME',
    description:
      'RaytME للشركات في السعودية: بطاقة أعمال رقمية مع تقييمات مهنية موثّقة ولوحة تحكم للفرق — بالعربية والإنجليزية.',
    intro:
      'للمؤسسات والمهنيين في المملكة العربية السعودية: هوية رقمية قابلة للمشاركة وسمعة مهنية تبنى من تفاعلات حقيقية. يُستبدل نص القالب بالنسخة المعتمدة لاحقاً.',
    sections: [
      {
        heading: 'ثقة مهنية قابلة للنقل',
        body: 'الدرجة تبقى مع المهني عند تغيير الدور أو جهة العمل، ما يدعم مسارات وظيفية أطول.',
      },
      {
        heading: 'مكافحة التلاعب',
        body: 'ترجيح العلاقة وسقف التقييمات الشهري ومحرك مكافحة التلاعب يقلّلان التقييمات غير الموثوقة.',
      },
      {
        heading: 'لوحة تحكم للأعمال',
        body: 'خطة Business توفّر إدارة للبطاقات والعلامة التجارية ونشاط التقييم للفريق.',
      },
    ],
    faq: [
      {
        q: 'هل يناسب RaytME الشركات في السعودية؟',
        a: 'نعم. يدعم العربية واتجاه RTL ويقدّم بطاقات رقمية وتقييمات مهنية للفرق.',
      },
      {
        q: 'هل التقييمات علنية دائماً؟',
        a: 'يمكن للمقيّمين على Pro وBusiness الإرسال دون كشف الهوية، ويتحكم صاحب الملف بما يظهر علناً.',
      },
      {
        q: 'كيف أبدأ؟',
        a: 'أنشئ ملفاً على raytme.me أو نزّل التطبيق من App Store أو Google Play.',
      },
    ],
  },
]

export function aiVisibilityPageByPath(path: string) {
  return AI_VISIBILITY_PAGES.find((page) => page.path === path) ?? null
}

export const AI_VISIBILITY_SITEMAP_PATHS = AI_VISIBILITY_PAGES.map((page) => page.path)
