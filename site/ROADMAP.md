# 🗺 ROADMAP — ReDIzayn Tajikistan v4.0

План развития проекта. Текущая версия: **v3.0** (статичная, localStorage CMS).

---

## 🎯 1. Технический апгрейд (Infrastructure)

### Облачная база данных
**Проблема:** localStorage привязан к одному устройству — данные не синхронизируются между админами.

**Решение:**
- **Firebase Firestore** (рекомендуется) — бесплатный план до 50k операций/день
- **Supabase** — open-source альтернатива на PostgreSQL
- **Pocketbase** — self-hosted решение

**Что переносим:**
- Контент сайта (hero, услуги, портфолио, отзывы)
- Заявки с формы
- Авторизация админов
- Кастомные страницы

**Результат:** Изменения в админке видят все посетители, нет привязки к устройству.

### Telegram-уведомления
**Проблема:** Заявки только в localStorage — менеджер не получает их мгновенно.

**Решение:** Telegram Bot API
- Создать бота через @BotFather
- Сохранить токен в config
- Отправлять заявки в чат менеджера

**Пример:**
```javascript
fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({chat_id: CHAT_ID, text: msg})
});
```

---

## 🎨 2. Улучшение UX/UI

### Слайдер фото в портфолио
**Библиотека:** Swiper.js (CDN, ~30KB)
- Реальные фото проектов в модальном окне
- Свайп на мобильных
- Lightbox-режим

### Плавная фильтрация
- ✅ Уже добавлено в v3 (CSS transitions при смене категории)
- Расширить: FLIP-анимация для перестроения сетки

### Тёмная/Светлая тема
- Toggle в навигации
- CSS Custom Properties уже готовы
- Сохранение выбора в localStorage

---

## 🔍 3. SEO & Маркетинг

### Open Graph + Twitter Cards
✅ **Уже добавлено в v3** — теги OG, Twitter Card, Schema.org LocalBusiness.

### Раздел Блог/Новости
- Новая страница `blog.html` со списком постов
- Каждый пост — отдельный HTML-файл
- Категории, теги, дата публикации
- Лента кейсов улучшит индексацию

**Структура:**
```
blog/
├── index.html (список постов)
├── 2025-01-15-new-billboard.html
├── 2025-01-20-restaurant-rebrand.html
└── ...
```

### Микроразметка Article
JSON-LD для каждого поста (Schema.org Article).

---

## 🛠 4. Админ-панель 2.0

### Drag-and-drop загрузка изображений
**Сервис:** Cloudinary (бесплатно до 25 ГБ)
- Upload widget с превью
- Авто-оптимизация (WebP, размеры)
- Прямые ссылки на CDN

**Альтернативы:**
- ImgBB (бесплатно)
- Imgur API
- Firebase Storage

### Графики статистики
**Библиотека:** Chart.js (CDN, ~60KB)
- График заявок по дням / неделям
- Топ услуг (pie chart)
- Конверсия страниц
- Источники трафика

### WYSIWYG-редактор
Для блог-постов: TinyMCE / Quill.js / Tiptap.

### Многопользовательский доступ
- Роли: Админ, Редактор, Модератор
- Журнал действий (audit log)
- Восстановление удалённого

---

## 🚀 5. Производительность

- Lazy load изображений (`loading="lazy"`)
- WebP-формат для всех картинок
- Critical CSS inline в `<head>`
- Минификация CSS/JS
- HTTP/2 Push для critical resources
- Brotli compression вместо gzip

---

## 📱 6. Mobile-First

- AMP-версия (опционально)
- App-like навигация на мобильных
- Pull-to-refresh
- Web Share API для проектов
- Push-уведомления через FCM

---

## 🔐 7. Безопасность

- CAPTCHA на форме (hCaptcha / Cloudflare Turnstile)
- Rate limiting на API
- CSP headers
- 2FA для админов
- Honeypot против спам-ботов

---

## 📈 Приоритеты внедрения

**Phase 1 (v3.5):** Telegram Bot уведомления + CAPTCHA
**Phase 2 (v4.0):** Firebase БД + загрузка изображений
**Phase 3 (v4.5):** Блог + графики статистики
**Phase 4 (v5.0):** Мобильное приложение через Capacitor

---

## 📞 Контакты разработки

Для обсуждения roadmap:
- 📧 dev@redizayn.tj
- ✈️ @redizayn_tj
