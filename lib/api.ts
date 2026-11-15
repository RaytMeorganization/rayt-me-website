import type { ApiEnvelope } from '@/lib/types'
import { API_URL, refreshSessionSingleFlight } from '@/lib/api-refresh'

export { API_URL, refreshSessionSingleFlight } from '@/lib/api-refresh'

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const GENERIC = 'Something went wrong. Try again.'
const TIMEOUT = 'The request took too long. Try again.'
const OFFLINE = 'Could not reach RaytME. Check your connection and try again.'
const SESSION = 'Please sign in again.'
const RATE_LIMIT = 'Too many requests. Wait a moment and try again.'

function isTechnicalErrorMessage(message: string) {
  const text = message.trim()
  if (!text) return true
  return (
    /internal server error/i.test(text) ||
    /can't reach database/i.test(text) ||
    /invalid `[^\n]{0,80}` invocation/i.test(text) ||
    /\bprisma\b/i.test(text) ||
    /request timed out after/i.test(text) ||
    /request failed \(\d{3}\)/i.test(text) ||
    /invalid api response( \(\d{3}\))?/i.test(text) ||
    /\berror\s*[:#-]?\s*(4012?|403|404|408|429|500|502|503)\b/i.test(text) ||
    /failed to fetch/i.test(text) ||
    /network request failed/i.test(text) ||
    /fst_err/i.test(text) ||
    /^unauthorized$/i.test(text) ||
    /authentication required/i.test(text)
  )
}

function sanitizeApiErrorMessage(message: string, status: number) {
  const raw = message.trim()
  if (status === 408) return TIMEOUT
  if (status === 0) return OFFLINE
  if (status === 429) return raw && !isTechnicalErrorMessage(raw) ? raw : RATE_LIMIT
  if (status === 401) {
    if (raw && !isTechnicalErrorMessage(raw)) return raw
    return SESSION
  }
  if ((status === 502 || status === 503) && raw && !isTechnicalErrorMessage(raw)) return raw
  if (status >= 500 || isTechnicalErrorMessage(raw) || !raw) return GENERIC
  return raw
}

export async function api<T>(
  path: string,
  init: RequestInit = {},
  options: { server?: boolean; retried?: boolean } = {},
): Promise<T> {
  const headers = new Headers(init.headers)
  if (init.body && !headers.has('content-type')) headers.set('content-type', 'application/json')
  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers,
      credentials: 'include',
      cache: options.server ? 'no-store' : init.cache,
    })
  } catch {
    throw new ApiError(OFFLINE, 0)
  }

  if (response.status === 401 && !options.server && !options.retried && path !== '/auth/refresh') {
    const okRefresh = await refreshSessionSingleFlight()
    if (okRefresh) return api<T>(path, init, { ...options, retried: true })
  }

  let body: ApiEnvelope<T> | null = null
  try {
    body = (await response.json()) as ApiEnvelope<T>
  } catch {
    throw new ApiError(sanitizeApiErrorMessage('Invalid API response', response.status), response.status)
  }
  if (!response.ok || !body.success) {
    const message = typeof body.error === 'string' ? body.error : body.error?.message
    throw new ApiError(sanitizeApiErrorMessage(message || '', response.status), response.status)
  }
  return body.data
}

export function errorMessage(error: unknown, fallback: string) {
  if (!(error instanceof Error) || !error.message.trim()) return fallback
  const status = error instanceof ApiError ? error.status : 500
  const cleaned = sanitizeApiErrorMessage(error.message, status)
  if (cleaned === GENERIC) return fallback
  return cleaned
}
