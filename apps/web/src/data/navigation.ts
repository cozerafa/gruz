export const navigation = {
  main: [
    { label: 'Услуги', href: '/uslugi/' },
    { label: 'Цены', href: '/#prices' },
    { label: 'Автопарк', href: '/#fleet' },
    { label: 'Отзывы', href: '/#reviews' },
    { label: 'Районы', href: '/rajony/' },
  ],
  footerQuickLinks: [
    { label: 'Услуги', href: '/uslugi/' },
    { label: 'Районы', href: '/rajony/' },
    { label: 'Цены', href: '/#prices' },
    { label: 'Калькулятор', href: '/#calculator' },
    { label: 'Контакты', href: '/#contacts' },
  ],
  legalLinks: [
    {
      label: 'Публичная оферта',
      href: '/pravovaya-informatsiya/publichnaya-oferta/',
    },
    {
      label: 'Политика конфиденциальности',
      href: '/pravovaya-informatsiya/politika-konfidentsialnosti/',
    },
    {
      label: 'Обработка персональных данных',
      href: '/pravovaya-informatsiya/obrabotka-personalnyh-dannyh/',
    },
  ],
} as const
