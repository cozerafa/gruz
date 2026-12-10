export const HONEYPOT_FIELD_NAME = 'website' as const

export const LEAD_SUCCESS_MESSAGE =
  'Ваша заявка принята. Менеджер свяжется с вами в ближайшее время.'
export const LEAD_DUPLICATE_MESSAGE =
  'Ваша заявка уже принята. Менеджер свяжется с вами.'
export const LEAD_ERROR_MESSAGE =
  'Не удалось отправить заявку. Позвоните нам по телефону или напишите в WhatsApp.'

export type LeadType = 'calculator' | 'callback'
export type PreferredTime = 'morning' | 'day' | 'after_18_00'

export interface RequestMeta {
  page_url: string
  path: string
  form_name: string
  transaction_id: string
  block_id: string
  referer: string | null
  utm_source: string | null
  utm_medium: string | null
  utm_campaign: string | null
  utm_content: string | null
  utm_term: string | null
  gclid: string | null
  yclid: string | null
}

export interface CalculatorPayloadSnapshot {
  service_label: string
  workers: number
  vehicle: string
  hours: number
  floor: number
  elevator: boolean
  distance: number
  packing: boolean
  assembly: boolean
  heavy: boolean
  estimated_price: number
}

export interface LeadPayloadBase {
  lead_type: LeadType
  full_name: string
  phone: string
  comment?: string | null
  request_meta: RequestMeta
  website?: string | null
}

export interface CalculatorLeadPayload extends LeadPayloadBase {
  lead_type: 'calculator'
  address: string
  calculator_payload: CalculatorPayloadSnapshot
}

export interface CallbackLeadPayload extends LeadPayloadBase {
  lead_type: 'callback'
  preferred_time?: PreferredTime | null
}

export type LeadPayload = CalculatorLeadPayload | CallbackLeadPayload

export type LeadRelayResponse =
  | {
      ok: true
      duplicate: boolean
      message: string
      leadId?: number | null
    }
  | {
      ok: false
      errorCode:
        | 'VALIDATION_ERROR'
        | 'UNAUTHORIZED'
        | 'CRM_UNAVAILABLE'
        | 'UNEXPECTED_ERROR'
      message: string
    }

