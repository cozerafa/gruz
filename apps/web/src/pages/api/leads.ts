import type { APIRoute } from 'astro'
import { relayToCrm, validateLeadPayload, validationErrorResponse } from '../../lib/leads/server'

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })

export const POST: APIRoute = async ({ request }) => {
  const contentType = request.headers.get('content-type') ?? ''

  if (!contentType.includes('application/json')) {
    const response = validationErrorResponse()

    return json(response.body, response.status)
  }

  let payload: unknown

  try {
    payload = await request.json()
  } catch {
    const response = validationErrorResponse()

    return json(response.body, response.status)
  }

  const validation = validateLeadPayload(payload)

  if (!validation.ok) {
    const response = validationErrorResponse(validation.message)

    return json(response.body, response.status)
  }

  const crmResponse = await relayToCrm(validation.payload)

  return json(crmResponse.body, crmResponse.status)
}

