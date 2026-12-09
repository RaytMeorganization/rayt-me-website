import type { Locale } from '@/lib/types'

/** Public FAQ copy — shared by landing UI and JSON-LD for search engines. */
export const LANDING_FAQ_ITEMS = [
  {
    q: 'What is RaytME?',
    a: 'RaytME is a verified professional reputation platform and virtual business card. It converts real professional interactions into a credibility-weighted reputation score, shareable via QR code, NFC, link, or email signature.',
  },
  {
    q: 'How is the reputation score calculated?',
    a: 'Every rating updates your score using a weighted formula that accounts for relationship type, rating category, and how established your score already is — so a single rating on a brand-new profile moves the score more than one additional rating on a well-established profile. This keeps the score responsive early on and stable over time.',
  },
  {
    q: 'Why does RaytME not use a normal average?',
    a: 'A simple average treats every rating the same. RaytME weights honest, contextual feedback so a thoughtful rating counts more than noise.',
  },
  {
    q: 'Who can rate me?',
    a: "Anyone you've had a real professional interaction with — managers, clients, collaborators, vendors, or peers. Ratings are weighted differently depending on the nature of that relationship.",
  },
  {
    q: 'Can ratings be anonymous?',
    a: 'Pro and Business can submit ratings anonymously. Profile owners still control what is public, and the rating still counts toward the score.',
  },
  {
    q: 'How does RaytME prevent fake or manipulated ratings?',
    a: 'A built-in anti-manipulation engine detects patterns like rating rings, brigading, or low-context raters; relationship-type weighting naturally discounts unverified or low-trust inputs; and every account has a monthly cap on ratings given, so no one can flood the system with fake positive reviews.',
  },
  {
    q: 'Is RaytME only for certain industries or regions?',
    a: 'No. RaytME is built as a global platform for any professional, in any industry, anywhere in the world.',
  },
  {
    q: 'How do I share my RaytME profile?',
    a: 'Share it however fits the moment — QR code, NFC tap, a direct link, or an embedded email signature. No app download is required for the person viewing it.',
  },
  {
    q: 'Does RaytME sell my data?',
    a: 'No. RaytME does not sell user data or rating information.',
  },
  {
    q: 'What are the five rating categories?',
    a: 'Professionalism, Communication, Reliability, Knowledge, and Collaboration — giving a fuller picture than a single star rating.',
  },
  {
    q: 'How does my list work?',
    a: "You choose who to add — it's not automatic. Add anyone you meet with one tap, whether or not you rate them. Once added, they're organized by profession along with any rating you've given and where you met, so you can search your list anytime you need to find someone specific.",
  },
  {
    q: 'Can I hide my phone number?',
    a: 'Yes. Phone numbers stay private unless you choose to share them. Your virtual card can still be shared without exposing your number.',
  },
  {
    q: 'Can I dispute a rating?',
    a: 'Yes. Rated users can flag a rating for review and respond publicly.',
  },
  {
    q: 'What is Super Voter?',
    a: 'Super Voter is an earned standing for sustained credible rating behavior. It is never purchased.',
  },
  {
    q: 'Can I use RaytME without the app?',
    a: 'You can share and view a public card on the web. Rating, snapshots, and My List are available in the RaytME app.',
  },
  {
    q: 'Can businesses use RaytME?',
    a: 'Yes. Business plans give every employee a current virtual card and a reputation layer that travels with them.',
  },
] as const

/** Arabic FAQ — same 16 items as shown on /ar after landing copy translation. */
export const LANDING_FAQ_ITEMS_AR = [
  {
    q: 'ما هو RaytME؟',
    a: 'RaytME منصة سمعة مهنية موثّقة وبطاقة عمل رقمية. تحوّل التفاعلات المهنية الحقيقية إلى درجة سمعة مرجّحة بالمصداقية، يمكن مشاركتها عبر رمز QR أو NFC أو رابط أو توقيع البريد.',
  },
  {
    q: 'كيف تُحسب درجة السمعة؟',
    a: 'كل تقييم يحدّث درجتك بمعادلة مرجّحة تراعي نوع العلاقة وفئة التقييم ومدى استقرار درجتك الحالية — لذا يحرّك تقييم واحد ملفاً جديداً أكثر مما يحرّك تقييماً إضافياً على ملف راسخ. فتبقى الدرجة مستجيبة في البداية ومستقرة مع الوقت.',
  },
  {
    q: 'لماذا لا يستخدم RaytME متوسطاً عادياً؟',
    a: 'المتوسط البسيط يعامل كل تقييم بالمثل. RaytME يرجّح الملاحظات الصادقة المرتبطة بسياق، فيحسب التقييم المتأنّي أكثر من الضجيج.',
  },
  {
    q: 'من يمكنه تقييمي؟',
    a: 'أي شخص كانت لك معه علاقة مهنية حقيقية — مدير أو عميل أو متعاون أو مورّد أو زميل. وتُرجَّح التقييمات بحسب طبيعة تلك العلاقة.',
  },
  {
    q: 'هل يمكن أن تكون التقييمات مجهولة؟',
    a: 'يمكن لخطتي Pro وBusiness إرسال التقييمات دون كشف الهوية. ويبقى لصاحب الملف التحكم بما يظهر علناً، ويُحتسب التقييم في الدرجة.',
  },
  {
    q: 'كيف يمنع RaytME التقييمات المزيفة أو المتلاعب بها؟',
    a: 'محرك مدمج لمكافحة التلاعب يرصد أنماطاً مثل حلقات التقييم أو الهجوم المنسّق أو المقيّمين منخفضي السياق؛ وترجيح نوع العلاقة يخفّض تلقائياً المدخلات غير الموثّقة أو منخفضة الثقة؛ ولكل حساب سقف شهري للتقييمات الممنوحة، فلا يمكن إغراق النظام بتقييمات إيجابية مزيفة.',
  },
  {
    q: 'هل RaytME مخصص لقطاعات أو مناطق معيّنة فقط؟',
    a: 'لا. RaytME منصة عالمية لأي مهني، في أي قطاع، وفي أي مكان بالعالم.',
  },
  {
    q: 'كيف أشارِك ملف RaytME؟',
    a: 'شاركه بما يناسب اللحظة — رمز QR، أو لمسة NFC، أو رابط مباشر، أو توقيع بريد مضمّن. ولا يحتاج من يشاهده إلى تحميل التطبيق.',
  },
  {
    q: 'هل يبيع RaytME بياناتي؟',
    a: 'لا. RaytME لا يبيع بيانات المستخدمين ولا معلومات التقييم.',
  },
  {
    q: 'ما هي فئات التقييم الخمس؟',
    a: 'الاحترافية، والتواصل، والموثوقية، والمعرفة، والتعاون — لتعطيك صورة أوضح من نجمة واحدة.',
  },
  {
    q: 'كيف تعمل قائمتي؟',
    a: 'أنت من يختار من تضيفه — ليست تلقائية. أضف أي شخص تقابله بنقرة واحدة، سواء قيّمته أم لا. وبعد الإضافة يُرتَّبون حسب المهنة مع أي تقييم منحته ومكان اللقاء، لتبحث في قائمتك متى احتجت شخصاً محدداً.',
  },
  {
    q: 'هل يمكنني إخفاء رقم هاتفي؟',
    a: 'نعم. تبقى أرقام الهواتف خاصة ما لم تختر مشاركتها. ويمكن مشاركة بطاقتك الرقمية دون كشف رقمك.',
  },
  {
    q: 'هل يمكنني الاعتراض على تقييم؟',
    a: 'نعم. يمكن لصاحب التقييم الإبلاغ عنه للمراجعة والرد علناً.',
  },
  {
    q: 'ما هو Super Voter؟',
    a: 'Super Voter مكانة مكتسبة لسلوك تقييم موثوق ومستمر. ولا تُشترى أبداً.',
  },
  {
    q: 'هل يمكنني استخدام RaytME دون التطبيق؟',
    a: 'يمكنك مشاركة بطاقة عامة وعرضها على الويب. التقييم واللقطات وقائمتي متاحة في تطبيق RaytME.',
  },
  {
    q: 'هل يمكن للشركات استخدام RaytME؟',
    a: 'نعم. خطط الأعمال تمنح كل موظف بطاقة رقمية محدّثة وطبقة سمعة ترافقه.',
  },
] as const

export function landingFaqForLocale(locale: Locale = 'en') {
  return locale === 'ar' ? LANDING_FAQ_ITEMS_AR : LANDING_FAQ_ITEMS
}
