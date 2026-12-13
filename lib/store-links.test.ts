import assert from 'node:assert/strict'
import test from 'node:test'
import {
  APP_STORE_URL,
  IOS_APP_STORE_APP_ID,
  PLAY_STORE_URL,
  openInAppProfileUrl,
  playStoreUrlForProfile,
  storeUrlForUserAgent,
  universalProfileUrl,
} from './store-links'

test('iPhone and iPad agents open the public Rayt Me App Store listing', () => {
  assert.equal(IOS_APP_STORE_APP_ID, '6821832114')
  assert.match(APP_STORE_URL, /id6821832114/)
  assert.equal(
    storeUrlForUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)'),
    APP_STORE_URL,
  )
  assert.equal(storeUrlForUserAgent('Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X)'), APP_STORE_URL)
})

test('Android agents stay on Google Play, not the App Store listing', () => {
  assert.equal(storeUrlForUserAgent('Mozilla/5.0 (Linux; Android 14)'), PLAY_STORE_URL)
  assert.doesNotMatch(PLAY_STORE_URL, /id6821832114/)
  assert.match(PLAY_STORE_URL, /id=com\.raytme\.app/)
  assert.doesNotMatch(PLAY_STORE_URL, /^https:\/\/play\.google\.com\/store\/?$/)
})

test('non-Android agents, including desktop, use the iOS listing only', () => {
  assert.equal(storeUrlForUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0)'), APP_STORE_URL)
  assert.equal(storeUrlForUserAgent(null), APP_STORE_URL)
})

test('profile share helpers keep the opaque id and open-in-app scheme', () => {
  assert.equal(openInAppProfileUrl('demo-omar'), 'raytme://profile/demo-omar')
  assert.equal(universalProfileUrl('demo-omar'), 'https://raytme.me/p/demo-omar')
  assert.match(playStoreUrlForProfile('demo-omar'), /utm_content%3Ddemo-omar|utm_content=demo-omar/)
  assert.equal(openInAppProfileUrl('bad/id'), null)
})

test('install handoff writes the universal profile URL when clipboard is available', async () => {
  const { prepareProfileInstallHandoff } = await import('./store-links')
  const writes: string[] = []
  const original = globalThis.navigator
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {
      clipboard: {
        writeText: async (value: string) => {
          writes.push(value)
        },
      },
    },
  })
  try {
    await prepareProfileInstallHandoff('demo-omar')
    assert.deepEqual(writes, ['https://raytme.me/p/demo-omar'])
  } finally {
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: original })
  }
})
