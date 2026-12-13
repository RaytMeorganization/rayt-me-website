import assert from 'node:assert/strict'
import test from 'node:test'
import {
  allMarketingPlanFeatureLines,
  MARKETING_PLAN_FEATURE_AR,
  MARKETING_PLAN_FEATURES,
} from './marketing-plan-features'

test('every marketing plan feature has Arabic copy', () => {
  for (const line of allMarketingPlanFeatureLines()) {
    assert.ok(MARKETING_PLAN_FEATURE_AR[line], `missing Arabic for: ${line}`)
  }
})

test('Basic, Pro, and Business lists match the published plan matrix', () => {
  assert.ok(MARKETING_PLAN_FEATURES.basic.includes('1 community'))
  assert.ok(MARKETING_PLAN_FEATURES.basic.includes('25 ratings given / month'))
  assert.ok(MARKETING_PLAN_FEATURES.basic.includes('5 standard card themes'))
  assert.ok(MARKETING_PLAN_FEATURES.basic.includes('Profile visitors once per month'))
  assert.equal(
    MARKETING_PLAN_FEATURES.basic.some(line => /anonymously|Admin dashboard|Custom AI/i.test(line)),
    false,
  )

  assert.ok(MARKETING_PLAN_FEATURES.pro.includes('60 ratings given / month'))
  assert.ok(MARKETING_PLAN_FEATURES.pro.includes('Up to 3 communities'))
  assert.ok(MARKETING_PLAN_FEATURES.pro.includes('Custom AI-generated card theme'))
  assert.equal(
    MARKETING_PLAN_FEATURES.pro.some(line => /anonymously|Admin dashboard|Custom development/i.test(line)),
    false,
  )

  assert.ok(MARKETING_PLAN_FEATURES.business.includes('50 ratings given per employee / month'))
  assert.ok(MARKETING_PLAN_FEATURES.business.includes('Admin dashboard to view and manage all employees'))
  assert.ok(MARKETING_PLAN_FEATURES.business.some(line => /Custom development on request/.test(line)))
  assert.ok(MARKETING_PLAN_FEATURES.business.includes('Unlimited profile visitors for every employee'))
  assert.equal(
    MARKETING_PLAN_FEATURES.business.some(line => /anonymously/i.test(line)),
    false,
  )
})
