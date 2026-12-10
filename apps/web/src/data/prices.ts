export interface PriceRow {
  service: string
  price: string
  unit: string
  note?: string
}

export interface PriceGroup {
  title: string
  rows: PriceRow[]
}

export const homePriceGroups: PriceGroup[] = [
  {
    title: 'Грузчики',
    rows: [
      { service: '1 грузчик', price: '400', unit: '₽/час', note: 'Минимум 2 часа' },
      { service: '2 грузчика', price: '800', unit: '₽/час', note: 'Самый популярный вариант' },
      { service: '3 грузчика', price: '1 200', unit: '₽/час', note: 'Для средних переездов' },
      { service: '4+ грузчиков', price: 'от 1 600', unit: '₽/час', note: 'Для крупных объектов' },
    ],
  },
  {
    title: 'Транспорт',
    rows: [
      { service: 'Газель 1.5т', price: '800', unit: '₽/час', note: 'До 9 м³' },
      { service: 'Газель 3т', price: '1 000', unit: '₽/час', note: 'До 16 м³' },
      { service: 'Газель 5т', price: '1 200', unit: '₽/час', note: 'До 25 м³' },
    ],
  },
  {
    title: 'Дополнительные услуги',
    rows: [
      { service: 'Сборка и разборка мебели', price: 'от 800', unit: '₽' },
      { service: 'Подъём без лифта', price: '100', unit: '₽/этаж' },
      { service: 'Упаковка вещей', price: 'от 500', unit: '₽' },
      { service: 'Перевозка тяжёлых предметов', price: 'от 1 500', unit: '₽' },
    ],
  },
  {
    title: 'Упаковочные материалы',
    rows: [
      { service: 'Коробка малая', price: '80', unit: '₽/шт' },
      { service: 'Коробка средняя', price: '120', unit: '₽/шт' },
      { service: 'Коробка большая', price: '150', unit: '₽/шт' },
      { service: 'Стрейч-плёнка', price: '200', unit: '₽/рулон' },
      { service: 'Пузырчатая плёнка', price: '300', unit: '₽/рулон' },
    ],
  },
]
