/** Public iOS App Store listing. Used only for Apple devices / App Store CTAs. */
export const IOS_APP_STORE_APP_ID = '6821832114'
export const IOS_APP_STORE_LISTING = `https://apps.apple.com/app/rayt-me/id${IOS_APP_STORE_APP_ID}`

/** Public Google Play listing for `com.raytme.app`. */
export const ANDROID_PLAY_PACKAGE = 'com.raytme.app'
export const ANDROID_PLAY_LISTING =
  `https://play.google.com/store/apps/details?id=${ANDROID_PLAY_PACKAGE}&hl=en`

const PROFILE_ID = /^[A-Za-z0-9_-]{3,128}$/

function iosStoreUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_APP_STORE_URL?.trim()
  if (fromEnv && fromEnv !== 'https://apps.apple.com/' && fromEnv !== 'https://apps.apple.com') {
    return fromEnv
  }
  return IOS_APP_STORE_LISTING
}

function androidStoreUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_PLAY_STORE_URL?.trim()
  // Reject bare Play homepage / missing package so Docker defaults cannot break CTAs.
  if (
    fromEnv &&
    fromEnv !== 'https://play.google.com/store' &&
    fromEnv !== 'https://play.google.com/store/' &&
    fromEnv.includes(`id=${ANDROID_PLAY_PACKAGE}`)
  ) {
    return fromEnv
  }
  return ANDROID_PLAY_LISTING
}

const IOS = iosStoreUrl()
const ANDROID = androidStoreUrl()

export function storeUrlForUserAgent(userAgent: string | null | undefined): string {
  const ua = userAgent ?? ''
  if (/iPhone|iPad|iPod/i.test(ua)) return IOS
  if (/Android/i.test(ua)) return ANDROID
  return IOS
}

/** Custom-scheme open used when the app is already installed. */
export function openInAppProfileUrl(profileId: string): string | null {
  const id = profileId.trim()
  if (!PROFILE_ID.test(id)) return null
  return `raytme://profile/${encodeURIComponent(id)}`
}

/** Canonical HTTPS Universal / App Link for a shared profile. */
export function universalProfileUrl(profileId: string, siteOrigin = 'https://raytme.me'): string | null {
  const id = profileId.trim()
  if (!PROFILE_ID.test(id)) return null
  return `${siteOrigin.replace(/\/$/, '')}/p/${encodeURIComponent(id)}`
}

/**
 * Play Store listing with an install referrer so a future native referrer read
 * can resume into the shared profile after install.
 */
export function playStoreUrlForProfile(profileId: string): string {
  const id = profileId.trim()
  const referrer = encodeURIComponent(
    PROFILE_ID.test(id)
      ? `utm_source=raytme&utm_medium=profile_share&utm_content=${id}`
      : 'utm_source=raytme&utm_medium=profile_share',
  )
  const base = ANDROID
  return `${base}${base.includes('?') ? '&' : '?'}referrer=${referrer}`
}

export function appStoreUrlForProfile(_profileId?: string): string {
  return IOS
}

/**
 * Before sending someone to the store, put the Universal Link on the clipboard so
 * the first app open can resume into that profile after install + login/signup.
 */
export async function prepareProfileInstallHandoff(profileId: string): Promise<void> {
  const url = universalProfileUrl(profileId)
  if (!url || typeof navigator === 'undefined' || !navigator.clipboard?.writeText) return
  try {
    await navigator.clipboard.writeText(url)
  } catch {
    // Clipboard may be blocked; Play referrer / re-opening the link still work.
  }
}

export { IOS as APP_STORE_URL, ANDROID as PLAY_STORE_URL }
