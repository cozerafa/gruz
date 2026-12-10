import { siteConfig } from './site'

export interface BreadcrumbItemData {
  label: string
  href: string
}

export interface MetaData {
  title: string
  description: string
  pathname: string
  image?: string
  noindex?: boolean
}

export const buildTitle = (title: string) =>
  title === siteConfig.defaultTitle ? title : `${title} | ${siteConfig.titleSuffix}`

export const absoluteUrl = (pathname: string) =>
  new URL(pathname, siteConfig.baseUrl).toString()

export const makeCanonical = (pathname: string) => absoluteUrl(pathname)

export const breadcrumbSchema = (items: BreadcrumbItemData[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.label,
    item: absoluteUrl(item.href),
  })),
})

export const localBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: siteConfig.legalName,
  url: siteConfig.baseUrl,
  description: siteConfig.businessDescription,
  telephone: siteConfig.phoneDisplay,
  email: siteConfig.email,
  areaServed: siteConfig.serviceArea,
  sameAs: [siteConfig.whatsapp, siteConfig.telegram],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'https://schema.org/Monday',
        'https://schema.org/Tuesday',
        'https://schema.org/Wednesday',
        'https://schema.org/Thursday',
        'https://schema.org/Friday',
        'https://schema.org/Saturday',
        'https://schema.org/Sunday',
      ],
      opens: '09:00',
      closes: '21:00',
    },
  ],
})

export const faqSchema = (items: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
})

export const serviceSchema = (name: string, description: string, areaServed?: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: name,
  name,
  description,
  provider: {
    '@type': 'LocalBusiness',
    name: siteConfig.legalName,
    telephone: siteConfig.phoneDisplay,
  },
  areaServed: areaServed ?? siteConfig.serviceArea,
})
