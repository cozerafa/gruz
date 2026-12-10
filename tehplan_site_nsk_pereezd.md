# Технический план реализации для сайта  
## Интеграция калькулятора и формы обратного звонка NSK Pereezd с CRM API

## 1. Цель плана

Реализовать на стороне сайта `nskpereezd.ru` безопасную отправку заявок в CRM API, находящуюся на другом сервере, без утечки секретов и без ломки текущей Astro-архитектуры.

На выходе сайт должен:
- отправлять calculator и callback лиды в CRM,
- передавать UTM и request context,
- поддерживать honeypot,
- показывать корректные loading/success/error состояния,
- не содержать CRM secret в браузере.

---

## 2. Целевой технический результат

На выходе должен работать следующий контур:

**Браузер → server-side handler сайта → CRM API → ответ → UI сайта**

Поддерживаемые формы:
- калькулятор
- обратный звонок

Так как сайт и CRM находятся на разных серверах, **рекомендуемый путь** — server-side relay на стороне сайта, а не прямой вызов CRM из браузера.

---

## 3. Общая последовательность реализации

Порядок внедрения:
1. Подготовка интеграционной схемы
2. Shared integration layer
3. Server-side relay / handler на сайте
4. Интеграция калькулятора
5. Реализация callback form
6. Honeypot и клиентская UX-валидация
7. UI-сценарии success/error
8. Frontend QA
9. Deploy
10. Production smoke test

---

## 4. Этап 0. Подготовка решений

### Задачи
- Утвердить способ вызова CRM:
  - через server-side handler сайта
- Утвердить формат frontend payload
- Утвердить поля калькулятора
- Утвердить поля callback form
- Утвердить env сайта для интеграции с CRM
- Утвердить поведение success/error UI

### Definition of Done
- нет неоднозначности, как сайт ходит в CRM
- нет риска утечки секрета в браузер

---

## 5. Этап 1. Shared integration layer

### Задачи
1. Создать общий helper отправки лидов
2. Создать helper сбора `request_meta`
3. Создать helper сбора UTM
4. Создать helper для honeypot
5. Создать единый типизированный payload builder

### Что должен уметь shared layer
- собирать:
  - `page_url`
  - `path`
  - `form_name`
  - `transaction_id`
  - `block_id`
  - `referer`
  - `utm_source`
  - `utm_medium`
  - `utm_campaign`
  - `utm_content`
  - `utm_term`
  - `gclid`
  - `yclid`
- собирать общий payload для:
  - `calculator`
  - `callback`

### Definition of Done
- логика payload и UTM не дублируется в нескольких компонентах
- есть единый контракт между формами и relay handler

---

## 6. Этап 2. Server-side relay на сайте

### Задачи
1. Реализовать server-side endpoint/handler на стороне сайта
2. Принимать запрос из браузера
3. Добавлять auth к CRM API
4. Проксировать запрос в CRM
5. Возвращать фронту нормализованный ответ

### Основная цель
Секретный CRM token должен жить только на стороне сайта, а не в браузере.

### Что должен делать relay
- принимать payload формы
- базово валидировать обязательные поля
- вызывать CRM API по HTTPS
- передавать auth header
- возвращать ответ сайта в UI

### Definition of Done
- браузер не видит CRM secret
- сайт умеет безопасно вызывать CRM на другом сервере

---

## 7. Этап 3. Интеграция калькулятора

### Задачи
1. Сохранить текущую логику расчёта
2. Добавить обязательные поля:
   - ФИО
   - телефон
   - адрес
3. Сформировать:
   - `lead_type = calculator`
   - `comment`
   - `calculator_payload`
   - `request_meta`
4. Подключить submit в relay handler
5. Реализовать loading/success/error UI

### Требования
- success показывать только после `ok: true`
- duplicate обрабатывать как мягкий успешный сценарий
- при ошибке показывать fallback message

### Definition of Done
- калькулятор реально создаёт lead через CRM API
- пользователь видит корректные состояния
- обязательные поля валидируются

---

## 8. Этап 4. Реализация callback form

### Задачи
1. Создать или подключить callback form
2. Поля:
   - ФИО
   - телефон
   - комментарий
   - `preferred_time` — опционально
3. Сформировать:
   - `lead_type = callback`
   - `request_meta`
4. Подключить submit в relay handler
5. Реализовать loading/success/error UI

### Definition of Done
- callback form отправляет lead в CRM
- success/error сценарии работают
- форма пригодна к размещению в нужных секциях сайта

---

## 9. Этап 5. Honeypot и клиентская валидация

### Задачи
1. Добавить honeypot-поле в calculator
2. Добавить honeypot-поле в callback
3. Добавить базовую UX-валидацию:
   - имя обязательно
   - телефон обязателен
   - адрес обязателен для calculator

### Важно
Клиентская валидация — только UX-слой.  
Окончательная валидация остаётся на CRM backend.

### Definition of Done
- формы не отправляют совсем пустые или очевидно некорректные значения
- honeypot попадает в payload

---

## 10. Этап 6. UX-сценарии

### Задачи
1. Реализовать loading state
2. Реализовать success state
3. Реализовать duplicate state
4. Реализовать error state

### Поведение
#### Success
Показывать:
**«Ваша заявка принята. Менеджер свяжется с вами в ближайшее время.»**

#### Duplicate
Можно показывать:
**«Ваша заявка уже принята. Менеджер свяжется с вами.»**

#### Error
Показывать:
**«Не удалось отправить заявку. Позвоните нам по телефону или напишите в WhatsApp.»**

### Definition of Done
- нет фальшивого success
- пользователь всегда получает понятную обратную связь

---

## 11. Этап 7. Frontend QA

### Проверки калькулятора
- success
- обязательные поля
- duplicate
- backend error
- сохранение UTM
- honeypot

### Проверки callback
- success
- обязательные поля
- backend error
- honeypot
- duplicate

### Общие проверки
- нет CRM secret в network/public bundle
- payload уходит в корректной структуре
- request_meta формируется одинаково и предсказуемо
- формы работают на mobile и desktop

### Definition of Done
- критические пользовательские сценарии проходят
- интеграция готова к staging/prod

---

## 12. Этап 8. Deploy и smoke test

### Задачи
1. Добавить env сайта
2. Развернуть server-side relay
3. Проверить связь с CRM API
4. Выполнить smoke test

### Smoke test
- calculator success
- callback success
- duplicate response
- CRM unavailable
- validation error
- honeypot scenario

### Definition of Done
- сайт стабильно отправляет лиды в CRM
- UI корректно обрабатывает ответы

---

## 13. ENV на стороне сайта

### Обязательные
- `CRM_API_BASE_URL` или эквивалент server-side
- `CRM_API_SHARED_TOKEN` или эквивалент server-side secret

### Публичные
- только то, что допустимо по правилам Astro/проекта
- секрет не должен попадать в public env

---

## 14. Риски и меры

### Риск 1. Секрет CRM утечёт в браузер
**Мера:** использовать server-side relay.

### Риск 2. Прямой вызов CRM упрётся в CORS и expose token
**Мера:** не использовать прямой browser → CRM вызов как основной путь.

### Риск 3. Разные формы начнут собирать разные UTM/meta
**Мера:** единый helper сбора payload.

### Риск 4. Фальшивый success при сбое CRM
**Мера:** success только после ответа `ok: true`.

---

## 15. Критерии готовности сайта

1. Есть общий integration layer
2. Есть server-side relay/handler
3. Калькулятор отправляет лид в CRM
4. Callback form отправляет лид в CRM
5. Формы передают UTM и request_meta
6. Есть honeypot
7. Есть корректные loading/success/error состояния
8. Секрет CRM не доступен в браузере
9. Решение не ломает текущую Astro-архитектуру

---

## 16. Следующий шаг после сайта-плана

После утверждения и реализации сайта-плана:
1. подготовить отдельный prompt для Codex по сайту
2. начать с relay handler и shared integration helper
3. затем подключить calculator и callback form
