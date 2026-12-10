export interface Review {
  name: string
  location: string
  rating: number
  text: string
  date: string
  serviceSlugs: string[]
}

export const reviews: Review[] = [
  {
    name: 'Алексей Иванов',
    location: 'Академгородок',
    rating: 5,
    text: 'Переезжали из 2-комнатной квартиры. Бригада приехала вовремя, всё упаковали, разобрали и собрали мебель без проблем.',
    date: '15 октября 2024',
    serviceSlugs: ['kvartirnyj-pereezd'],
  },
  {
    name: 'Мария Петрова',
    location: 'Центральный район',
    rating: 5,
    text: 'Офисный переезд организовали в выходной день. Документы и технику упаковали аккуратно, простой бизнеса был минимальным.',
    date: '28 сентября 2024',
    serviceSlugs: ['ofisnyj-pereezd'],
  },
  {
    name: 'Дмитрий Смирнов',
    location: 'Калининский район',
    rating: 5,
    text: 'Заказывал грузчиков для выгрузки стройматериалов. Приехали быстро, работали слаженно и без скрытых доплат.',
    date: '5 ноября 2024',
    serviceSlugs: ['gruzchiki', 'vyvoz-musora'],
  },
  {
    name: 'Елена Соколова',
    location: 'Октябрьский район',
    rating: 5,
    text: 'Перевозили пианино на высокий этаж без лифта. Сработали спокойно и профессионально, инструмент довезли без повреждений.',
    date: '12 августа 2024',
    serviceSlugs: ['perevozka-tyazhelyh-predmetov'],
  },
  {
    name: 'Ольга Морозова',
    location: 'Ленинский район',
    rating: 5,
    text: 'Семейный переезд из 3-комнатной квартиры прошёл без стресса. Особенно понравилась аккуратность с хрупкими вещами.',
    date: '20 сентября 2024',
    serviceSlugs: ['kvartirnyj-pereezd', 'upakovka-veshchej'],
  },
  {
    name: 'Сергей Волков',
    location: 'Заельцовский район',
    rating: 5,
    text: 'Брали Газель с грузчиками для переезда офиса. Команда сработала чётко, машину подали вовремя, маршрут согласовали заранее.',
    date: '3 октября 2024',
    serviceSlugs: ['arenda-gazeli', 'ofisnyj-pereezd'],
  },
]
