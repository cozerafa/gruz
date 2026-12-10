export const siteConfig = {
  name: 'NSK Pereezd',
  domain: 'nskpereezd.ru',
  baseUrl: 'https://nskpereezd.ru',
  legalName: 'NSK Pereezd',
  titleSuffix: 'NSK Pereezd',
  defaultTitle: 'Переезды и грузчики в Новосибирске',
  defaultDescription:
    'NSK Pereezd — квартирные и офисные переезды, грузчики, Газели и упаковка в Новосибирске. Честные тарифы, аккуратная работа, удобная структура услуг.',
  businessDescription:
    'NSK Pereezd — квартирные и офисные переезды, грузчики, Газели, упаковка и вывоз мебели в Новосибирске.',
  phoneDisplay: '+7 983 301-82-21',
  phoneHref: 'tel:+79833018221',
  email: 'info@nskpereezd.ru',
  emailHref: 'mailto:info@nskpereezd.ru',
  telegram: 'https://t.me/nskpereezd',
  whatsapp: 'https://wa.me/79833018221',
  workingHours: 'Ежедневно 9:00 - 21:00',
  city: 'Новосибирск',
  serviceArea: 'Новосибирск и область',
  addressLocality: 'Новосибирск',
  ogImage: '/og-default.svg',
  legacyRouteMap: {
    '/apartment-moving': '/uslugi/kvartirnyj-pereezd/',
    '/office-moving': '/uslugi/ofisnyj-pereezd/',
    '/truck-rental': '/uslugi/arenda-gazeli/',
    '/loaders': '/uslugi/gruzchiki/',
    '/furniture-assembly': '/uslugi/sborka-mebeli/',
    '/heavy-items': '/uslugi/perevozka-tyazhelyh-predmetov/',
    '/packing': '/uslugi/upakovka-veshchej/',
    '/urgent-moving': '/uslugi/srochnyj-pereezd/',
    '/trash-removal': '/uslugi/vyvoz-musora/',
  },
} as const

export type SiteConfig = typeof siteConfig
