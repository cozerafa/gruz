import { siteConfig } from '../data/site'

const normalizeUrl = (value?: string) => {
  if (!value) return undefined

  try {
    return new URL(value).origin
  } catch {
    return value.trim().replace(/\/+$/, '')
  }
}

export function GET() {
  const configuredPublicUrl = normalizeUrl(import.meta.env.PUBLIC_SITE_URL)
  const isIndexable = !configuredPublicUrl || configuredPublicUrl === normalizeUrl(siteConfig.baseUrl)
  const body = isIndexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${siteConfig.baseUrl}/sitemap.xml\n`
    : 'User-agent: *\nDisallow: /\n'

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
