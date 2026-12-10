import {
  HONEYPOT_FIELD_NAME,
  LEAD_DUPLICATE_MESSAGE,
  LEAD_ERROR_MESSAGE,
  LEAD_SUCCESS_MESSAGE,
} from './types'
import type { LeadPayload, LeadRelayResponse, RequestMeta } from './types'

const TRACKING_STORAGE_KEY = 'nskpereezd:tracking'
const TRACKING_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'yclid',
] as const

type TrackingKey = (typeof TRACKING_KEYS)[number]
type TrackingSnapshot = Pick<RequestMeta, TrackingKey>

const isBrowser = () => typeof window !== 'undefined'

const emptyTrackingSnapshot = (): TrackingSnapshot => ({
  utm_source: null,
  utm_medium: null,
  utm_campaign: null,
  utm_content: null,
  utm_term: null,
  gclid: null,
  yclid: null,
})

const normalizeTrackingValue = (value: unknown) => {
  if (typeof value !== 'string') return null

  const trimmed = value.trim()

  return trimmed.length > 0 ? trimmed : null
}

const readTrackingFromSearch = (search: string): Partial<TrackingSnapshot> => {
  const params = new URLSearchParams(search)
  const result: Partial<TrackingSnapshot> = {}

  TRACKING_KEYS.forEach((key) => {
    const value = normalizeTrackingValue(params.get(key))

    if (value) {
      result[key] = value
    }
  })

  return result
}

const readStoredTracking = (): Partial<TrackingSnapshot> => {
  if (!isBrowser()) return {}

  try {
    const raw = window.sessionStorage.getItem(TRACKING_STORAGE_KEY)

    if (!raw) return {}

    const parsed = JSON.parse(raw) as Record<string, unknown>
    const result: Partial<TrackingSnapshot> = {}

    TRACKING_KEYS.forEach((key) => {
      const value = normalizeTrackingValue(parsed[key])

      if (value) {
        result[key] = value
      }
    })

    return result
  } catch {
    return {}
  }
}

const writeStoredTracking = (snapshot: Partial<TrackingSnapshot>) => {
  if (!isBrowser()) return

  try {
    window.sessionStorage.setItem(TRACKING_STORAGE_KEY, JSON.stringify(snapshot))
  } catch {
    // Ignore storage errors, submit should still continue.
  }
}

const finalizeTracking = (snapshot: Partial<TrackingSnapshot>): TrackingSnapshot => {
  const result = emptyTrackingSnapshot()

  TRACKING_KEYS.forEach((key) => {
    result[key] = snapshot[key] ?? null
  })

  return result
}

export const persistTrackingParams = () => {
  if (!isBrowser()) return emptyTrackingSnapshot()

  const stored = readStoredTracking()
  const current = readTrackingFromSearch(window.location.search)
  const merged = { ...stored, ...current }

  if (Object.keys(current).length > 0) {
    writeStoredTracking(merged)
  }

  return finalizeTracking(merged)
}

export const createTransactionId = (prefix = 'lead') => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`
  }

  return `${prefix}-${Date.now()}-${Math.round(Math.random() * 1_000_000_000)}`
}

export const buildRequestMeta = ({
  formName,
  blockId,
}: {
  formName: string
  blockId: string
}): RequestMeta => {
  const tracking = persistTrackingParams()
  const pagePath = `${window.location.pathname}${window.location.search}`

  return {
    page_url: `${window.location.origin}${pagePath}`,
    path: pagePath,
    form_name: formName,
    transaction_id: createTransactionId(formName),
    block_id: blockId,
    referer: normalizeTrackingValue(document.referrer),
    ...tracking,
  }
}

const isLeadRelayResponse = (value: unknown): value is LeadRelayResponse => {
  if (!value || typeof value !== 'object') return false

  const payload = value as Record<string, unknown>

  if (payload.ok === true) {
    return typeof payload.message === 'string' && typeof payload.duplicate === 'boolean'
  }

  if (payload.ok === false) {
    return typeof payload.message === 'string' && typeof payload.errorCode === 'string'
  }

  return false
}

const fallbackErrorResponse = (): LeadRelayResponse => ({
  ok: false,
  errorCode: 'CRM_UNAVAILABLE',
  message: LEAD_ERROR_MESSAGE,
})

export const submitLead = async (payload: LeadPayload): Promise<LeadRelayResponse> => {
  try {
    const response = await fetch('/api/leads/', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    const text = await response.text()
    const parsed = text ? (JSON.parse(text) as unknown) : null

    if (isLeadRelayResponse(parsed)) {
      return parsed
    }

    return {
      ok: false,
      errorCode: response.status >= 500 ? 'CRM_UNAVAILABLE' : 'UNEXPECTED_ERROR',
      message: LEAD_ERROR_MESSAGE,
    }
  } catch {
    return fallbackErrorResponse()
  }
}

export const getLeadUiMessage = (response: LeadRelayResponse) => {
  if (!response.ok) return LEAD_ERROR_MESSAGE

  return response.duplicate ? LEAD_DUPLICATE_MESSAGE : LEAD_SUCCESS_MESSAGE
}

export { HONEYPOT_FIELD_NAME }
