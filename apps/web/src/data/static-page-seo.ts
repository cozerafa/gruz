import type { MetaData } from './seo'

type StaticPageSeoKey =
  | 'home'
  | 'servicesHub'
  | 'districtsHub'
  | 'publicOffer'
  | 'privacyPolicy'
  | 'personalDataPolicy'

export const staticPageSeo = {
  home: {
    title: 'Переезды и грузчики в Новосибирске - от 400 ₽/час, выезд от 30 минут',
    description:
      'Квартирные и офисные переезды, грузчики, Газели, упаковка и вывоз мебели в Новосибирске. Честный расчёт, быстрый выезд и удобная связь по телефону и в WhatsApp.',
    pathname: '/',
  },
  servicesHub: {
    title: 'Услуги переезда и грузчиков в Новосибирске',
    description:
      'Все услуги NSK Pereezd: квартирные и офисные переезды, Газели, грузчики, упаковка вещей, сборка мебели, тяжёлые предметы и вывоз мусора.',
    pathname: '/uslugi/',
  },
  districtsHub: {
    title: 'Переезды и грузчики по районам Новосибирска',
    description:
      'Локальные страницы NSK Pereezd по районам Новосибирска: районные особенности, подача машины, удобный расчёт и ссылки на подходящие услуги.',
    pathname: '/rajony/',
  },
  publicOffer: {
    title: 'Публичная оферта',
    description:
      'Публичная оферта NSK Pereezd: условия оказания услуг, согласование состава работ, ориентиров по стоимости и порядок подтверждения заказа.',
    pathname: '/pravovaya-informatsiya/publichnaya-oferta/',
  },
  privacyPolicy: {
    title: 'Политика конфиденциальности',
    description:
      'Политика конфиденциальности NSK Pereezd: как сайт использует контактные данные и как связаться по вопросам персональной информации.',
    pathname: '/pravovaya-informatsiya/politika-konfidentsialnosti/',
  },
  personalDataPolicy: {
    title: 'Обработка персональных данных',
    description:
      'Правила обработки персональных данных в NSK Pereezd: состав данных, цели обработки и базовые условия хранения обращений клиентов.',
    pathname: '/pravovaya-informatsiya/obrabotka-personalnyh-dannyh/',
  },
} satisfies Record<StaticPageSeoKey, MetaData>
