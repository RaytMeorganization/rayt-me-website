import type { MarketingPlanCode } from './plan-pricing'
import type { Locale } from './types'

const CARD_SHARING =
  'Card sharing via QR code, NFC tap, direct link, WhatsApp, email, email signature and Add to Contacts'

/** Marketing feature lines per plan. Included items only; prices stay in `@rayt-me/plan-pricing`. */
export const MARKETING_PLAN_FEATURES = {
  basic: [
    'Public digital business card (shareable web link)',
    CARD_SHARING,
    'Professional Snapshot',
    'Snapshot auto-fill from uploaded CV',
    'Unlimited ratings received',
    '5 standard card themes',
    'Profile visitors once per month',
    '25 ratings given / month',
    '1 community',
  ],
  pro: [
    'Public digital business card (shareable web link)',
    CARD_SHARING,
    'Professional Snapshot',
    'Snapshot auto-fill from uploaded CV',
    'Unlimited ratings received',
    'Additional premium card themes',
    'Unlimited profile visitors',
    '60 ratings given / month',
    'Up to 3 communities',
    'Custom AI-generated card theme',
    'Company logo and website link on the card',
    'Option to submit ratings anonymously',
  ],
  business: [
    'Public digital business card for every employee',
    CARD_SHARING,
    'Professional Snapshot',
    'Snapshot auto-fill from uploaded CV',
    'Unlimited ratings received',
    'Company-branded theme',
    'Unlimited profile visitors for every employee',
    '50 ratings given per employee / month',
    'Up to 3 communities per employee',
    'Custom AI-generated card theme',
    'Company logo and website link on every employee card, managed by admin',
    'Option to submit ratings anonymously',
    'Admin dashboard to view and manage all employees',
    'Employee performance overview: score progression, ratings received and given, and full rating details',
    'Complete team ratings history, filterable by period and by employee',
    'Custom development on request — additional fees apply (Contact us)',
  ],
} as const satisfies Record<MarketingPlanCode, readonly string[]>

export const MARKETING_PLAN_FEATURE_AR: Record<string, string> = {
  'Public digital business card (shareable web link)': 'بطاقة عمل رقمية عامة (رابط ويب قابل للمشاركة)',
  'Public digital business card for every employee': 'بطاقة عمل رقمية عامة لكل موظف',
  [CARD_SHARING]:
    'مشاركة البطاقة عبر رمز QR، ولمسة NFC، والرابط المباشر، وواتساب، والبريد، وتوقيع البريد، وإضافة إلى جهات الاتصال',
  'Professional Snapshot': 'الملخص المهني',
  'Snapshot auto-fill from uploaded CV': 'تعبئة الملخص تلقائياً من السيرة المرفوعة',
  'Unlimited ratings received': 'تقييمات مستلمة بلا حد',
  '5 standard card themes': '5 ثيمات قياسية للبطاقة',
  'Additional premium card themes': 'ثيمات إضافية مميزة',
  'Company-branded theme': 'ثيم بهوية الشركة',
  'Profile visitors once per month': 'زوار الملف مرة واحدة شهرياً',
  'Unlimited profile visitors': 'زوار الملف بلا حد',
  'Unlimited profile visitors for every employee': 'زوار الملف بلا حد لكل موظف',
  '25 ratings given / month': '25 تقييماً تمنحه / شهرياً',
  '60 ratings given / month': '60 تقييماً تمنحه / شهرياً',
  '50 ratings given per employee / month': '50 تقييماً يمنحها كل موظف / شهرياً',
  '1 community': 'مجتمع واحد',
  'Up to 3 communities': 'حتى 3 مجتمعات',
  'Up to 3 communities per employee': 'حتى 3 مجتمعات لكل موظف',
  'Custom AI-generated card theme': 'ثيم بطاقة مخصص بالذكاء الاصطناعي',
  'Company logo and website link on the card': 'شعار الشركة ورابط موقعها على البطاقة',
  'Company logo and website link on every employee card, managed by admin':
    'شعار الشركة ورابط موقعها على بطاقة كل موظف، بإدارة المسؤول',
  'Option to submit ratings anonymously': 'إمكانية إرسال التقييمات دون كشف الهوية',
  'Admin dashboard to view and manage all employees': 'لوحة إدارة لعرض جميع الموظفين وإدارتهم',
  'Employee performance overview: score progression, ratings received and given, and full rating details':
    'نظرة على أداء الموظفين: تطور الدرجة، والتقييمات المستلمة والممنوحة، وتفاصيل التقييم كاملة',
  'Complete team ratings history, filterable by period and by employee':
    'سجل تقييمات الفريق كاملاً، مع التصفية حسب الفترة والموظف',
  'Custom development on request — additional fees apply (Contact us)':
    'تطوير مخصص عند الطلب — برسوم إضافية (تواصل معنا)',
}

export function marketingPlanFeatures(code: MarketingPlanCode): readonly string[] {
  return MARKETING_PLAN_FEATURES[code]
}

export function marketingPlanFeatureLabel(feature: string, locale: Locale) {
  if (locale === 'ar') return MARKETING_PLAN_FEATURE_AR[feature] ?? feature
  return feature
}

export function allMarketingPlanFeatureLines() {
  return [...new Set((Object.values(MARKETING_PLAN_FEATURES) as readonly (readonly string[])[]).flat())]
}
