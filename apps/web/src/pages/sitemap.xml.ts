import { services } from '../data/services'
import { districts } from '../data/districts'
import { siteConfig } from '../data/site'

const urls = [
  '/',
  '/uslugi/',
  ...services.map((service) => `/uslugi/${service.slug}/`),
  '/rajony/',
  ...districts.map((district) => `/rajony/${district.slug}/`),
  '/pravovaya-informatsiya/politika-konfidentsialnosti/',
  '/pravovaya-informatsiya/publichnaya-oferta/',
  '/pravovaya-informatsiya/obrabotka-personalnyh-dannyh/',
]

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(
      (pathname) =>
        `  <url>\n    <loc>${new URL(pathname, siteConfig.baseUrl).toString()}</loc>\n  </url>`,
    )
    .join('\n')}\n</urlset>`

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  })
}
