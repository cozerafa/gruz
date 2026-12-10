import type {
  CalculatorLeadPayload,
  CallbackLeadPayload,
  LeadPayload,
  LeadRelayResponse,
  PreferredTime,
  RequestMeta,
} from './types'

const ALLOWED_PREFERRED_TIME = new Set<PreferredTime>(['morning', 'day', 'after_18_00'])
const DEFAULT_VALIDATION_MESSAGE = 'Проверьте обязательные поля'
const DEFAULT_UNAUTHORIZED_MESSAGE = 'Не удалось авторизоваться в CRM.'
const DEFAULT_UNAVAILABLE_MESSAGE = 'CRM временно недоступна.'
const DEFAULT_UNEXPECTED_MESSAGE = 'Не удалось обработать заявку.'
const CRM_TIMEOUT_MS = 8_000

const stripHtml = (value: string) => value.replace(/<[^>]*>/g, ' ')

const sanitizeString = (value: unknown, maxLength = 500) => {
  if (typeof value !== 'string') return null

  const cleaned = stripHtml(value).replace(/\s+/g, ' ').trim()

  return cleaned.length > 0 ? cleaned.slice(0, maxLength) : null
}

const sanitizePhone = (value: unknown) => {
  const cleaned = sanitizeString(value, 60)

  if (!cleaned) return null

  const digits = cleaned.replace(/\D/g, '')

  return digits.length >= 10 ? cleaned : null
}

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  Object.prototype.toString.call(value) === '[object Object]'

const cloneJsonObject = (value: unknown) => {
  if (!isPlainObject(value)) return null

  try {
    return JSON.parse(JSON.stringify(value)) as Record<string, unknown>
  } catch {
    return null
  }
}

const sanitizeRequestMeta = (value: unknown): RequestMeta | null => {
  if (!isPlainObject(value)) return null

  const record = value as Record<string, unknown>
  const pageUrl = sanitizeString(record.page_url, 700)
  const path = sanitizeString(record.path, 700)
  const formName = sanitizeString(record.form_name, 100)
  const transactionId = sanitizeString(record.transaction_id, 120)
  const blockId = sanitizeString(record.block_id, 120)

  if (!pageUrl || !path || !formName || !transactionId || !blockId) {
    return null
  }

  const result = {
    page_url: pageUrl,
    path,
    form_name: formName,
    transaction_id: transactionId,
    block_id: blockId,
    referer: sanitizeString(record.referer, 700),
    utm_source: sanitizeString(record.utm_source, 500),
    utm_medium: sanitizeString(record.utm_medium, 500),
    utm_campaign: sanitizeString(record.utm_campaign, 500),
    utm_content: sanitizeString(record.utm_content, 500),
    utm_term: sanitizeString(record.utm_term, 500),
    gclid: sanitizeString(record.gclid, 500),
    yclid: sanitizeString(record.yclid, 500),
  } satisfies RequestMeta

  return result
}

export const validateLeadPayload = (
  input: unknown,
): { ok: true; payload: LeadPayload } | { ok: false; message: string } => {
  if (!isPlainObject(input)) {
    return { ok: false, message: DEFAULT_VALIDATION_MESSAGE }
  }

  const record = input as Record<string, unknown>
  const leadType = sanitizeString(record.lead_type, 20)
  const fullName = sanitizeString(record.full_name, 160)
  const phone = sanitizePhone(record.phone)
  const requestMeta = sanitizeRequestMeta(record.request_meta)
  const comment = sanitizeString(record.comment, 2_000)
  const website = sanitizeString(record.website, 200)

  if (!leadType || !fullName || !phone || !requestMeta) {
    return { ok: false, message: DEFAULT_VALIDATION_MESSAGE }
  }

  if (leadType === 'calculator') {
    const address = sanitizeString(record.address, 300)
    const calculatorPayload = cloneJsonObject(record.calculator_payload)

    if (!address || !calculatorPayload) {
      return { ok: false, message: DEFAULT_VALIDATION_MESSAGE }
    }

    const payload: CalculatorLeadPayload = {
      lead_type: 'calculator',
      full_name: fullName,
      phone,
      address,
      comment,
      calculator_payload: calculatorPayload as CalculatorLeadPayload['calculator_payload'],
      request_meta: requestMeta,
      website,
    }

    return { ok: true, payload }
  }

  if (leadType === 'callback') {
    const preferredTime = sanitizeString(record.preferred_time, 50)
    const payload: CallbackLeadPayload = {
      lead_type: 'callback',
      full_name: fullName,
      phone,
      comment,
      preferred_time:
        preferredTime && ALLOWED_PREFERRED_TIME.has(preferredTime as PreferredTime)
          ? (preferredTime as PreferredTime)
          : null,
      request_meta: requestMeta,
      website,
    }

    return { ok: true, payload }
  }

  return { ok: false, message: DEFAULT_VALIDATION_MESSAGE }
}

const buildLeadResponse = (
  status: number,
  body: LeadRelayResponse,
): { status: number; body: LeadRelayResponse } => ({ status, body })

export const validationErrorResponse = (message = DEFAULT_VALIDATION_MESSAGE) =>
  buildLeadResponse(400, {
    ok: false,
    errorCode: 'VALIDATION_ERROR',
    message,
  })

export const unavailableResponse = (message = DEFAULT_UNAVAILABLE_MESSAGE) =>
  buildLeadResponse(503, {
    ok: false,
    errorCode: 'CRM_UNAVAILABLE',
    message,
  })

const unauthorizedResponse = (message = DEFAULT_UNAUTHORIZED_MESSAGE) =>
  buildLeadResponse(502, {
    ok: false,
    errorCode: 'UNAUTHORIZED',
    message,
  })

const unexpectedResponse = (message = DEFAULT_UNEXPECTED_MESSAGE) =>
  buildLeadResponse(502, {
    ok: false,
    errorCode: 'UNEXPECTED_ERROR',
    message,
  })

const responseMessage = (value: unknown, fallback: string) => {
  const message = sanitizeString(value, 500)

  return message ?? fallback
}

export const normalizeCrmResponse = async (response: Response) => {
  let data: Record<string, unknown> | null = null

  try {
    const text = await response.text()
    data = text ? (JSON.parse(text) as Record<string, unknown>) : null
  } catch {
    data = null
  }

  if (response.ok) {
    if (data?.ok === true) {
      return buildLeadResponse(200, {
        ok: true,
        duplicate: data.duplicate === true,
        message: responseMessage(
          data.message,
          data.duplicate === true ? 'Заявка уже принята' : 'Заявка принята',
        ),
        leadId: typeof data.lead_id === 'number' ? data.lead_id : null,
      })
    }

    if (data?.ok === false) {
      if (data.error_code === 'VALIDATION_ERROR') {
        return validationErrorResponse(responseMessage(data.message, DEFAULT_VALIDATION_MESSAGE))
      }

      return unexpectedResponse(responseMessage(data.message, DEFAULT_UNEXPECTED_MESSAGE))
    }

    return unexpectedResponse()
  }

  if (response.status === 400 || response.status === 422) {
    return validationErrorResponse(responseMessage(data?.message, DEFAULT_VALIDATION_MESSAGE))
  }

  if (response.status === 401 || response.status === 403) {
    return unauthorizedResponse(responseMessage(data?.message, DEFAULT_UNAUTHORIZED_MESSAGE))
  }

  if (response.status >= 500) {
    return unavailableResponse(responseMessage(data?.message, DEFAULT_UNAVAILABLE_MESSAGE))
  }

  return unexpectedResponse(responseMessage(data?.message, DEFAULT_UNEXPECTED_MESSAGE))
}

export const relayToCrm = async (payload: LeadPayload) => {
  const crmBaseUrl = process.env.CRM_API_BASE_URL?.trim()
  const crmSharedToken = process.env.CRM_SHARED_TOKEN?.trim()

  if (!crmBaseUrl || !crmSharedToken) {
    return unavailableResponse()
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), CRM_TIMEOUT_MS)

  try {
    const crmUrl = new URL('/api/public/leads', crmBaseUrl).toString()
    const response = await fetch(crmUrl, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${crmSharedToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    return await normalizeCrmResponse(response)
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      return unavailableResponse()
    }

    return unavailableResponse()
  } finally {
    clearTimeout(timeoutId)
  }
}
