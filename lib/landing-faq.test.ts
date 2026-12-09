import assert from 'node:assert/strict'
import test from 'node:test'
import { LANDING_FAQ_ITEMS, LANDING_FAQ_ITEMS_AR, landingFaqForLocale } from './landing-faq'

test('landing FAQ has 16 English and Arabic pairs for FAQPage', () => {
  assert.equal(LANDING_FAQ_ITEMS.length, 16)
  assert.equal(LANDING_FAQ_ITEMS_AR.length, 16)
  assert.equal(landingFaqForLocale('en')[0]?.q, 'What is RaytME?')
  assert.equal(landingFaqForLocale('ar')[0]?.q, 'ما هو RaytME؟')
})
