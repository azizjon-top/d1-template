// ═══════════════════════════════════════════════
//  ReDIzayn Tajikistan — Shared App JS (v2 Fixed)
// ═══════════════════════════════════════════════

const KEY = 'rdz_content';
const PAGES_KEY = 'rdz_pages';
const SUBS_KEY = 'rdz_subs';

// ── DEFAULT DATA ────────────────────────────────
const DEFAULTS = {
  hero: {
    badge: 'Реклама под ключ — от идеи до производства',
    line1: 'Ваш бренд —', line2: 'наш дизайн.', line3: 'Ваш успех.',
    subtitle: 'Берём компанию и создаём <b>полную рекламную экосистему</b> — от визиток до билбордов, брендинг авто, корпоративная одежда, digital и print.',
    btn1: 'Начать проект', btn2: 'Наши работы',
    stat1n: '200+', stat1l: 'Проектов завершено',
    stat2n: '5★', stat2l: 'Средний рейтинг',
    stat3n: '3 дня', stat3l: 'Минимальный срок',
    stat4n: '8', stat4l: 'Направлений услуг'
  },
  ticker: ['Визитки','Баннеры','Билборды','Брендинг авто','Корпоративная одежда','Логотипы','Вывески','Полиграфия','Digital-реклама','SMM','Сувениры','Упаковка'],
  services: [
    { icon:'🪪', title:'Полиграфия & Принты', desc:'Визитки, флаеры, буклеты, каталоги, плакаты. Дизайн и печать под ключ.', features:['Дизайн-разработка','Цифровая и офсетная печать','Ламинация','Любые тиражи'], price:'аз 50 Сомонӣ', tags:['Визитки','Флаеры','Каталоги'] },
    { icon:'🏙', title:'Наружная реклама', desc:'Билборды, ситилайты, вывески, баннеры. Проектируем, согласовываем, монтируем.', features:['Дизайн-проект','Согласование','Производство','Монтаж'], price:'аз 500 Сомонӣ', tags:['Билборды','Баннеры','Вывески'] },
    { icon:'🚗', title:'Брендинг транспорта', desc:'Полная оклейка и частичный брендинг автомобилей. Ваши авто — движущаяся реклама.', features:['Дизайн брендирования','Оклейка премиум-плёнкой','Гарантия 2 года','Флот любого размера'], price:'аз 300 Сомонӣ', tags:['Оклейка','Плоттер','Печать'] },
    { icon:'👕', title:'Корпоративная одежда', desc:'Футболки, худи, поло с вашим логотипом. Шелкография, вышивка, DTF-печать.', features:['Шелкография','Вышивка','DTF-печать','Сложные принты'], price:'аз 30 Сомонӣ', tags:['Футболки','Вышивка','Мерч'] },
    { icon:'💎', title:'Брендинг & Айдентика', desc:'Логотип, фирменный стиль, брендбук. Целостный образ компании.', features:['Разработка логотипа','Фирменный стиль','Брендбук','Гайдлайн'], price:'аз 800 Сомонӣ', tags:['Логотип','Брендбук','Гайдлайн'] },
    { icon:'📱', title:'Digital & SMM', desc:'Баннеры для соцсетей, таргетированная реклама, контент для Instagram и Telegram.', features:['Контент-стратегия','Дизайн публикаций','Настройка таргета','Аналитика'], price:'аз 200 Сомонӣ', tags:['Instagram','Telegram','Таргет'] },
    { icon:'🎁', title:'Сувениры & Подарки', desc:'Брендированные ежедневники, кружки, ручки, пакеты. Лучший корпоративный подарок.', features:['Широкий ассортимент','Фирменная упаковка','Любые тиражи','Доставка по РТ'], price:'аз 20 Сомонӣ', tags:['Сувениры','Упаковка','Сет'] },
    { icon:'🖥', title:'Веб-дизайн & Сайты', desc:'Landing-page, корпоративные сайты, интернет-магазины. Красиво, быстро, конвертирует.', features:['UX/UI дизайн','Адаптивная верстка','SEO-оптимизация','CMS и поддержка'], price:'аз 1 500 Сомонӣ', tags:['Landing','CMS','UI/UX'] },
  ],
  process: [
    { title:'Бриф & Анализ', desc:'Изучаем ваш бизнес, конкурентов, аудиторию. Фиксируем задачи и KPI.', icon:'📋' },
    { title:'Концепция', desc:'Разрабатываем несколько вариантов концепции. Мудборд и скетчи.', icon:'💡' },
    { title:'Дизайн', desc:'Создаём макеты всех материалов. Правки без ограничений.', icon:'🎨' },
    { title:'Производство', desc:'Передаём в печать или производство. Контроль качества.', icon:'🏭' },
    { title:'Сдача', desc:'Доставляем или монтируем. Исходники + брендбук. Поддержка.', icon:'✅' },
  ],
  portfolio: [
    { category:'Брендинг', name:'Кафе «Самарқанд»', desc:'Фирменный стиль + меню + вывеска + одежда', color:'linear-gradient(135deg,#9b30ff,#3b00ff)', filter:'Брендинг', large:true, details:'Полная разработка айдентики для ресторана в Душанбе. Логотип, меню, вывески, корпоративная одежда, упаковка. Рост узнаваемости +40%.' },
    { category:'Наружка', name:'Билборд TelecomTJ', desc:'3×6м, двусторонний, LED-подсветка', color:'linear-gradient(135deg,#cc00ff,#ff9900)', filter:'Наружка', large:false, details:'Двусторонний билборд для телекоммуникационной компании. Монтаж в центре Душанбе на пр. Рудаки.' },
    { category:'Одежда', name:'ProStaff Wear TJ', desc:'Корпоративный мерч + вышивка 200 единиц', color:'linear-gradient(135deg,#ffcc00,#ff4500)', filter:'Одежда', large:false, details:'Корпоративная форма для строительной компании. Тираж 200 единиц за 5 дней.' },
    { category:'Авто', name:'Точик Карго', desc:'Оклейка флотилии 12 автомобилей', color:'linear-gradient(160deg,#3b00ff,#9b30ff,#cc00ff)', filter:'Авто', large:false, details:'Полный брендинг автопарка. 12 газелей + 3 грузовика. Плёнка 3M.' },
    { category:'Digital', name:'BioFood Tajikistan', desc:'SMM-стратегия + таргетированная реклама', color:'linear-gradient(135deg,#cc00ff,#3b00ff)', filter:'Digital', large:false, details:'Instagram, Telegram, таргет. ROAS 4.2x.' },
    { category:'Полиграфия', name:'Клиника «Шифо»', desc:'Буклеты + визитки + флаеры + плакаты А1', color:'linear-gradient(135deg,#ff9900,#cc00ff)', filter:'Полиграфия', large:false, details:'Полный пакет полиграфии. 1000 визиток, 500 флаеров, 100 буклетов, 20 плакатов А1.' },
  ],
  why: {
    desc:'Мы не просто рисуем красивые картинки. Каждое решение обосновано маркетингово и направлено на рост вашего бизнеса.',
    features:[
      { icon:'⚡', title:'Скорость', desc:'Первые концепции за 24 часа. Финальный продукт в 3–14 дней.' },
      { icon:'🔄', title:'Правки без лимита', desc:'Работаем до результата. Не считаем правки.' },
      { icon:'🎯', title:'Одна точка входа', desc:'Один менеджер ведёт весь проект от начала до конца.' },
      { icon:'📦', title:'Всё под ключ', desc:'Дизайн → Производство → Монтаж → Исходники.' },
      { icon:'🛡', title:'Гарантия качества', desc:'Даём гарантию на все работы. Если не так — исправим бесплатно.' },
      { icon:'💰', title:'Честная цена', desc:'Прозрачная смета без скрытых платежей.' },
    ]
  },
  pricing: [
    { tier:'Старт', name:'Базовый', desc:'Для малого бизнеса Таджикистана.', price:'аз 500', unit:'Сомонӣ', from:'за единицу / от 1 позиции', features:['Разработка логотипа','Визитки (100 шт.)','1 баннер или флаер','2 правки включено','Исходники PDF/PNG'], off:['Брендбук','Приоритет','Персональный менеджер'], featured:false, badge:'' },
    { tier:'Бизнес', name:'Комплект', desc:'Полный комплект фирменного стиля.', price:'аз 3 000', unit:'Сомонӣ', from:'за пакет / полный фирм.стиль', features:['Логотип + Брендбук','Полиграфия (5 видов)','Вывеска или баннер','SMM-шаблоны (10 шт.)','Правки без лимита','Исходники AI/PSD/PDF'], off:['Брендинг авто','Персональный менеджер'], featured:true, badge:'ПОПУЛЯРНЫЙ' },
    { tier:'Максимум', name:'Под ключ', desc:'Полная рекламная экосистема.', price:'Фардӣ', unit:'', from:'рассчитываем по вашему бизнесу', features:['Всё из пакета Комплект','Брендинг авто + одежда','Билборды + наружная реклама','Digital-реклама и SMM','Личный аккаунт-менеджер','Приоритетный монтаж','Поддержка 6 месяцев'], off:[], featured:false, badge:'' },
  ],
  testimonials: [
    { text:'Заказали полный брендинг для нашего ресторана в Душанбе — от вывески до меню и одежды персонала. Всё быстро, качество отличное. Теперь нас узнают по всему городу!', name:'Фаррух Рахимов', company:'Ресторан «Самарқанд»', initials:'ФР', stars:5 },
    { text:'Оклеили весь наш автопарк — 8 машин. Работа выполнена аккуратно, плёнка держится второй год. Клиенты говорят, что узнали нас с дороги.', name:'Бахром Назаров', company:'ТОО «Точик Карго»', initials:'БН', stars:5 },
    { text:'Сделали фирменный стиль, вывеску и баннеры за 7 дней. Думали — невозможно. ReDIzayn доказали обратное!', name:'Мадина Юсупова', company:'Beauty Studio Madina', initials:'МЮ', stars:5 },
    { text:'Заказывали полиграфию для клиники — визитки, флаеры, таблички. Качество отличное, всё в срок. Уже второй раз работаем.', name:'Давлат Каримов', company:'Клиника «Шифо»', initials:'ДК', stars:5 },
  ],
  team: [
    { name:'Акбар Рахимов', role:'Генеральный директор', icon:'👨‍💼', desc:'10 лет в рекламной индустрии. Стратег и визионер.' },
    { name:'Зарина Хасанова', role:'Арт-директор', icon:'👩‍🎨', desc:'Дипломированный дизайнер. Авторский подход к каждому проекту.' },
    { name:'Тимур Юсупов', role:'Руководитель производства', icon:'👨‍🏭', desc:'7 лет опыта в полиграфии и производстве рекламных конструкций.' },
    { name:'Нилуфар Атаева', role:'SMM & Digital', icon:'👩‍💻', desc:'Специалист по digital-маркетингу и продвижению в соцсетях.' },
  ],
  contact: { phone:'+992 XX XXX-XX-XX', telegram:'@redizayn_tj', email:'info@redizayn.tj', address:'г. Душанбе, ул. Рудаки, 1', workHours:'Пн–Пт: 9:00–18:00, Сб: 10:00–15:00', formTitle:'Заявка на проект', formSub:'Расскажите о задаче — предложим решение и стоимость', subtitle:'Заполните форму или свяжитесь напрямую. Отвечаем в течение 30 минут.' },
  footer: { desc:'Реклама под ключ — от идеи до воплощения. Делаем бренды Таджикистана заметными и запоминающимися.', copy:'© 2025 ReDIzayn Tajikistan. Все права защищены.', socials:[{ icon:'📸', label:'Instagram', url:'https://instagram.com/redizayn_tj' },{ icon:'✈️', label:'Telegram', url:'https://t.me/redizayn_tj' },{ icon:'💬', label:'WhatsApp', url:'https://wa.me/992' },{ icon:'▶️', label:'YouTube', url:'#' }] },
  faq: [
    { q:'Сколько стоит разработка логотипа?', a:'Стоимость зависит от сложности. Базовый логотип — от 300 Сомонӣ, с брендбуком — от 800 Сомонӣ. Точную цену рассчитаем после брифинга.' },
    { q:'Как долго длится разработка?', a:'Простые материалы — 1–3 дня. Логотип и фирменный стиль — 7–14 дней. Полный пакет — от 3 недель.' },
    { q:'Работаете ли вы по всему Таджикистану?', a:'Да! Цифровые материалы — по всей стране. Производство и монтаж — в Душанбе и по согласованию в других городах.' },
    { q:'Какие файлы я получу на выходе?', a:'Все исходники в векторных форматах AI и PDF, растровые PNG/JPEG в высоком разрешении. Для печати — файлы с метками обрезки.' },
    { q:'Можно ли внести правки после утверждения?', a:'Все правки до утверждения финального макета включены в стоимость. После — обсуждаются индивидуально.' },
    { q:'Принимаете ли предоплату?', a:'Да, работаем по схеме 50% предоплата + 50% по завершении.' },
  ],
};

// ── DATA ACCESS ──────────────────────────────────
function getData() {
  try {
    const s = localStorage.getItem(KEY);
    return s ? JSON.parse(s) : JSON.parse(JSON.stringify(DEFAULTS));
  } catch(e) {
    return JSON.parse(JSON.stringify(DEFAULTS));
  }
}
function get(k) {
  try { const d = getData(); return (d[k] !== undefined && d[k] !== null) ? d[k] : (DEFAULTS[k] || {}); }
  catch(e) { return DEFAULTS[k] || {}; }
}
function getArr(k) {
  try { const d = getData(); return Array.isArray(d[k]) ? d[k] : (DEFAULTS[k] || []); }
  catch(e) { return DEFAULTS[k] || []; }
}

// ── CURSOR ───────────────────────────────────────
function initCursor() {
  // Skip if touch-only device
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) {
    return;
  }
  const cur = document.getElementById('cur');
  const ring = document.getElementById('cur-ring');
  if (!cur || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;
  cur.style.display = 'block';
  ring.style.display = 'block';

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cur.style.left = mx + 'px'; cur.style.top = my + 'px';
  }, { passive: true });

  (function anim() {
    rx += (mx - rx) * .14; ry += (my - ry) * .14;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(anim);
  })();

  const targets = 'a, button, [onclick], .card, .svc-card, .port-item, .pitem, .pcard, .tcard, .faq-q, .citem, .wf, .ql, .dc, .soc-card, .team-card, .flt, .sf-btn, .star, .mcls, .pview, .port-vw, .pvw, .btn, .nav-logo, .hbg, .fw-btn, .ni';

  document.addEventListener('mouseover', e => {
    if (e.target.closest && e.target.closest(targets)) {
      cur.style.width = '20px'; cur.style.height = '20px';
      ring.style.width = '52px'; ring.style.height = '52px';
    }
  }, { passive: true });
  document.addEventListener('mouseout', e => {
    if (e.target.closest && e.target.closest(targets)) {
      cur.style.width = '12px'; cur.style.height = '12px';
      ring.style.width = '36px'; ring.style.height = '36px';
    }
  }, { passive: true });
}

// ── NAVIGATION ────────────────────────────────────
function renderNav(activePage) {
  const navEl = document.getElementById('nav');
  const mobEl = document.getElementById('mob');
  if (!navEl) return;
  const pages = [
    { href:'index.html', label:'Главная', key:'index' },
    { href:'uslugi.html', label:'Услуги', key:'uslugi' },
    { href:'portfolio.html', label:'Портфолио', key:'portfolio' },
    { href:'o-nas.html', label:'О нас', key:'o-nas' },
    { href:'tseny.html', label:'Цены', key:'tseny' },
    { href:'kontakty.html', label:'Контакты', key:'kontakty' },
  ];

  try {
    const customPages = JSON.parse(localStorage.getItem(PAGES_KEY) || '[]');
    customPages.filter(p => p.showInNav).forEach(p => {
      pages.push({ href: p.slug + '.html', label: p.navLabel || p.title, key: p.slug });
    });
  } catch(e) {}

  navEl.innerHTML = `
    <a href="index.html" class="nav-logo" aria-label="ReDIzayn Tajikistan">
      <img src="logo-r.jpg" alt="" class="logo-img" width="38" height="38">
      <span class="logo-t"><span class="lt1">Re</span><span class="lt2">D</span><span class="lt3">I</span><span class="lt4">zayn</span></span>
    </a>
    <ul class="nav-links">
      ${pages.map(p => `<li><a href="${p.href}"${p.key === activePage ? ' class="ac"' : ''}>${p.label}</a></li>`).join('')}
      <li><a href="kontakty.html" class="nav-cta">Заказать</a></li>
    </ul>
    <button class="hbg" id="hbg" onclick="toggleMob()" aria-label="Меню" aria-expanded="false"><span></span><span></span><span></span></button>`;

  if (mobEl) {
    mobEl.innerHTML = pages.map(p => `<a href="${p.href}" onclick="closeMob()"${p.key === activePage ? ' class="ac"' : ''}>${p.label}</a>`).join('') +
      `<a href="kontakty.html" onclick="closeMob()" style="color:var(--m);border-color:rgba(204,0,255,.2);margin-top:.5rem">📞 Заказать</a>
       <a href="admin.html" style="color:var(--mu);font-size:.85rem;margin-top:1rem">⚙️ Панель управления</a>`;
  }
}

// ── FOOTER ────────────────────────────────────────
function renderFooter() {
  const el = document.getElementById('footer');
  if (!el) return;
  const foot = get('footer');
  const con = get('contact');
  el.innerHTML = `
    <div class="foot-top">
      <div class="foot-brand">
        <a href="index.html" class="nav-logo" aria-label="ReDIzayn Tajikistan">
          <img src="logo-full.jpg" alt="ReDIzayn Tajikistan" class="logo-img-full" width="180" height="auto" loading="lazy">
        </a>
        <p>${foot.desc || ''}</p>
        <div class="foot-soc">${(foot.socials||[]).map(s=>`<a href="${s.url||'#'}" class="soc-btn" title="${s.label||''}" target="_blank" rel="noopener" aria-label="${s.label||''}">${s.icon||''}</a>`).join('')}</div>
      </div>
      <div class="foot-col"><h4>Услуги</h4><ul>
        <li><a href="uslugi.html">Полиграфия</a></li><li><a href="uslugi.html">Наружная реклама</a></li>
        <li><a href="uslugi.html">Брендинг авто</a></li><li><a href="uslugi.html">Корп. одежда</a></li>
        <li><a href="uslugi.html">Digital & SMM</a></li><li><a href="uslugi.html">Веб-сайты</a></li>
      </ul></div>
      <div class="foot-col"><h4>Компания</h4><ul>
        <li><a href="o-nas.html">О нас</a></li><li><a href="portfolio.html">Портфолио</a></li>
        <li><a href="tseny.html">Тарифы</a></li><li><a href="kontakty.html">Контакты</a></li>
        <li><a href="admin.html">Панель управления</a></li>
      </ul></div>
      <div class="foot-col"><h4>Контакты</h4><ul>
        <li><a href="tel:${con.phone||''}">${con.phone||''}</a></li>
        <li><a href="mailto:${con.email||''}">${con.email||''}</a></li>
        <li><a href="https://t.me/${(con.telegram||'').replace('@','')}" target="_blank" rel="noopener">${con.telegram||''}</a></li>
        <li><span style="color:var(--mu)">г. Душанбе, Таджикистан</span></li>
      </ul></div>
    </div>
    <div class="foot-bot">
      <div class="foot-copy">${foot.copy||''}</div>
      <div class="foot-legal"><a href="#">Конфиденциальность</a><a href="#">Условия</a></div>
    </div>`;
}

// ── FLOATING WIDGET ───────────────────────────────
function renderFW() {
  const el = document.getElementById('fw');
  if (!el) return;
  const con = get('contact');
  const tgUser = (con.telegram || '').replace('@', '');
  const waNum = (con.phone || '').replace(/\D/g, '');
  el.innerHTML = `
    <div class="fw-items" id="fw-items">
      <div class="fw-item"><span class="fw-lbl">Позвонить</span><a class="fw-btn fw-ph" href="tel:${con.phone||''}" title="Телефон">📞</a></div>
      <div class="fw-item"><span class="fw-lbl">WhatsApp</span><a class="fw-btn fw-wa" href="https://wa.me/${waNum}" target="_blank" rel="noopener">💬</a></div>
      <div class="fw-item"><span class="fw-lbl">Telegram</span><a class="fw-btn fw-tg" href="https://t.me/${tgUser}" target="_blank" rel="noopener">✈️</a></div>
    </div>
    <button class="fw-btn fw-main" onclick="toggleFW()" id="fw-main" title="Связаться">💬</button>`;
}

// ── TICKER ────────────────────────────────────────
function renderTicker(id) {
  const el = document.getElementById(id || 'tick-track');
  if (!el) return;
  const ticks = getArr('ticker');
  if (!ticks.length) return;
  const dbl = [...ticks, ...ticks];
  el.innerHTML = dbl.map(t => `<span class="tick-item" onclick="orderService('${String(t).replace(/'/g, "\\'")}')"><span class="dot"></span>${t}</span>`).join('');
}

// ── SCROLL FX & REVEAL ────────────────────────────
function initScrollFX() {
  window.addEventListener('scroll', () => {
    const s = window.scrollY;
    const n = document.getElementById('nav'); if (n) n.classList.toggle('sc', s > 60);
    const p = document.getElementById('prog');
    if (p) {
      const max = document.body.scrollHeight - window.innerHeight;
      p.style.width = (max > 0 ? (s / max * 100) : 0) + '%';
    }
    const b = document.getElementById('btt'); if (b) b.classList.toggle('show', s > 400);
  }, { passive: true });

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior:'smooth', block:'start' }); }
  });
}

function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
  }, { threshold: .07 });
  document.querySelectorAll('.rv').forEach(el => obs.observe(el));

  const cntObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      if (target && !el.dataset.counted) {
        el.dataset.counted = '1';
        let v = 0; const step = target / 60;
        const tm = setInterval(() => {
          v += step;
          if (v >= target) { el.textContent = target + suffix; clearInterval(tm); }
          else el.textContent = Math.floor(v) + suffix;
        }, 25);
      }
      cntObs.unobserve(el);
    });
  }, { threshold: .5 });
  document.querySelectorAll('[data-target]').forEach(el => cntObs.observe(el));
}

// ── MOBILE MENU ───────────────────────────────────
function toggleMob() {
  const ids = ['hbg', 'mob', 'mob-ov'];
  ids.forEach(id => { const el = document.getElementById(id); if (el) el.classList.toggle('open'); });
}
function closeMob() {
  const ids = ['hbg', 'mob', 'mob-ov'];
  ids.forEach(id => { const el = document.getElementById(id); if (el) el.classList.remove('open'); });
}

// ── FLOATING WIDGET TOGGLE ────────────────────────
let fwOpen = false;
function toggleFW() {
  fwOpen = !fwOpen;
  const items = document.getElementById('fw-items');
  const btn = document.getElementById('fw-main');
  if (items) items.classList.toggle('open', fwOpen);
  if (btn) {
    btn.innerHTML = fwOpen ? '✕' : '💬';
    btn.style.transform = fwOpen ? 'rotate(45deg)' : '';
  }
}

// ── TOAST ─────────────────────────────────────────
function toast(msg, type) {
  const w = document.getElementById('toasts');
  if (!w) return;
  const el = document.createElement('div');
  el.className = 'toast' + (type ? ' ' + type : '');
  const icon = type === 'ok' ? '✅' : type === 'er' ? '❌' : '💬';
  el.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  w.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => { if(el.parentNode) el.remove(); }, 400); }, 3200);
}

// ── MODAL ─────────────────────────────────────────
function openModal(html) {
  const m = document.getElementById('modal');
  const b = document.getElementById('mbody');
  if (!m || !b) return;
  b.innerHTML = html;
  m.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  const m = document.getElementById('modal');
  if (m) m.classList.remove('open');
  document.body.style.overflow = '';
}

// ── UTILITIES ─────────────────────────────────────
function orderService(name) {
  window.location.href = 'kontakty.html?service=' + encodeURIComponent(name);
}
function copyText(text, msg) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => toast('📋 ' + (msg || 'Скопировано!'), 'ok'));
  } else {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); document.body.removeChild(ta);
    toast('📋 ' + (msg || 'Скопировано!'), 'ok');
  }
}
function scrollTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
function goto(id) { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior:'smooth', block:'start' }); }

// ── PAGE GENERATOR ────────────────────────────────
function generatePageHTML(page) {
  const sections = page.sections || [];
  const sectionsHTML = sections.map(sec => {
    switch(sec.type) {
      case 'hero': return `
<div class="page-hero">
  <div class="ph-grid"></div><div class="ph-glow pg1"></div><div class="ph-glow pg2"></div>
  <div class="ph-content">
    <div class="ph-breadcrumb"><a href="index.html">Главная</a> › <span>${esc(sec.title||page.title)}</span></div>
    ${sec.label?`<div class="ph-label">${esc(sec.label)}</div>`:''}
    <h1 class="ph-title">${sec.line1||''}<br><span class="acc">${sec.line2||''}</span></h1>
    ${sec.subtitle?`<p class="ph-sub">${esc(sec.subtitle)}</p>`:''}
  </div>
</div>`;
      case 'text': return `
<section>
  ${sec.title?`<h2 class="sec-title rv">${esc(sec.title)}</h2>`:''}
  <div class="rv" style="color:var(--mu);font-size:.95rem;line-height:1.8;max-width:800px">${sec.content||''}</div>
</section>`;
      case 'cards': return `
<section class="${sec.dark?'sec-dark':''}">
  ${sec.title?`<div class="sec-label">${esc(sec.label||'')}</div><h2 class="sec-title rv">${esc(sec.title)}</h2>`:''}
  ${sec.subtitle?`<p class="sec-desc rv">${esc(sec.subtitle)}</p>`:''}
  <div class="gauto">${(sec.items||[]).map(item=>`
    <div class="card rv" style="padding:1.8rem">
      <div style="font-size:2rem;margin-bottom:.8rem">${item.icon||'📌'}</div>
      <h3 style="font-family:Oswald,sans-serif;font-size:1.1rem;color:#fff;margin-bottom:.5rem">${esc(item.title||'')}</h3>
      <p style="color:var(--mu);font-size:.85rem;line-height:1.6">${esc(item.desc||'')}</p>
    </div>`).join('')}
  </div>
</section>`;
      case 'cta': return `
<div class="cta-wrap">
  <div class="cta-section rv">
    <h2>${esc(sec.title||'Готовы начать?')}</h2>
    <p>${esc(sec.desc||'Оставьте заявку — обсудим ваш проект.')}</p>
    <a href="${esc(sec.btnHref||'kontakty.html')}" class="btn-p">${esc(sec.btnText||'Связаться с нами')}</a>
  </div>
</div>`;
      case 'services': return `<section class="sec-dark" id="services-sec"><div class="sec-label">Наши услуги</div><h2 class="sec-title rv">Что мы <span class="acc">предлагаем</span></h2><div class="gauto" id="pg-svc-grid"></div></section>`;
      case 'portfolio': return `<section id="portfolio-sec"><div class="sec-label">Наши работы</div><h2 class="sec-title rv">Портфолио <span class="acc">проектов</span></h2><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px;background:rgba(155,48,255,.08);border-radius:8px;overflow:hidden" id="pg-port-grid"></div></section>`;
      case 'testimonials': return `<section class="sec-dark"><div class="sec-label">Клиенты</div><h2 class="sec-title rv">Отзывы <span class="acc">клиентов</span></h2><div class="gauto" id="pg-test-grid"></div></section>`;
      case 'form': return `
<section class="sec-dark">
  <div style="max-width:600px;margin:0 auto">
    <h2 class="sec-title rv sec-center">${esc(sec.title||'Оставить заявку')}</h2>
    <p class="sec-desc rv sec-center">${esc(sec.subtitle||'')}</p>
    <div class="form-wrap rv">
      <div class="fr2"><div class="fg"><label class="fl">Имя *</label><input class="fi" id="pg-name" placeholder="Ваше имя"></div><div class="fg"><label class="fl">Телефон *</label><input class="fi" id="pg-phone" type="tel" placeholder="+992..."></div></div>
      <div class="fg"><label class="fl">Сообщение *</label><textarea class="fta" id="pg-msg" rows="4" placeholder="Опишите задачу..."></textarea></div>
      <button class="fsub" onclick="pgSubmit()"><span>🚀</span><span>Отправить</span></button>
      <div id="pg-ok" style="display:none;text-align:center;padding:1.5rem;color:var(--ok)">✅ Заявка отправлена!</div>
    </div>
  </div>
</section>`;
      case 'divider': return `<div class="sec-divider"></div>`;
      default: return '';
    }
  }).join('\n');

  const hasServices = sections.some(s => s.type === 'services');
  const hasPortfolio = sections.some(s => s.type === 'portfolio');
  const hasTestimonials = sections.some(s => s.type === 'testimonials');
  const hasForm = sections.some(s => s.type === 'form');

  const dynamicJS = `
${hasServices ? `
const _svcs=getArr('services');const _sg=document.getElementById('pg-svc-grid');
if(_sg)_sg.innerHTML=_svcs.map(s=>\`<div class="card rv" style="padding:1.8rem;cursor:none"><div style="font-size:2rem;margin-bottom:.8rem">\${s.icon}</div><h3 style="font-family:Oswald,sans-serif;font-size:1.1rem;color:#fff;margin-bottom:.5rem">\${s.title}</h3><p style="color:var(--mu);font-size:.84rem;line-height:1.6">\${s.desc}</p><div style="margin-top:.8rem;font-size:.8rem;color:var(--p);font-weight:700">\${s.price||''}</div></div>\`).join('');` : ''}
${hasPortfolio ? `
const _ports=getArr('portfolio');const _pg=document.getElementById('pg-port-grid');
if(_pg)_pg.innerHTML=_ports.map(p=>\`<div style="aspect-ratio:4/3;position:relative;overflow:hidden"><div style="position:absolute;inset:0;background:\${p.color};opacity:.15"></div><div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:1.5rem;text-align:center"><div style="font-size:.68rem;letter-spacing:.12em;text-transform:uppercase;color:var(--p);font-weight:700;margin-bottom:.5rem">\${p.category}</div><div style="font-family:Oswald,sans-serif;font-size:1.2rem;font-weight:600;color:#fff">\${p.name}</div></div></div>\`).join('');` : ''}
${hasTestimonials ? `
const _tests=getArr('testimonials');const _tg=document.getElementById('pg-test-grid');
if(_tg)_tg.innerHTML=_tests.map(t=>\`<div class="card rv" style="padding:1.8rem"><div style="color:var(--y);margin-bottom:.8rem">\${'★'.repeat(t.stars||5)}</div><p style="color:var(--tx);font-size:.88rem;line-height:1.7;margin-bottom:1.2rem">\${t.text}</p><div style="display:flex;align-items:center;gap:.7rem"><div style="width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,var(--m),var(--b));display:flex;align-items:center;justify-content:center;font-family:Oswald,sans-serif;font-weight:700;color:#fff;font-size:.8rem;flex-shrink:0">\${t.initials}</div><div><div style="font-weight:700;color:#fff;font-size:.86rem">\${t.name}</div><div style="font-size:.74rem;color:var(--mu)">\${t.company}</div></div></div></div>\`).join('');` : ''}
${hasForm ? `
function pgSubmit(){
  const n=document.getElementById('pg-name'),p=document.getElementById('pg-phone'),m=document.getElementById('pg-msg');
  if(!n.value.trim()||!p.value.trim()||!m.value.trim()){toast('Заполните все поля','er');return;}
  try{const s=JSON.parse(localStorage.getItem('rdz_subs')||'[]');s.unshift({id:Date.now(),name:n.value,phone:p.value,message:m.value,date:new Date().toISOString(),status:'new',source:'${esc(page.title)}'});localStorage.setItem('rdz_subs',JSON.stringify(s.slice(0,100)));}catch(e){}
  document.querySelector('.form-wrap').innerHTML='<div style="text-align:center;padding:2rem;color:var(--ok)"><div style="font-size:3rem;margin-bottom:1rem">✅</div><h3 style="font-family:Oswald,sans-serif;color:#fff;margin-bottom:.5rem">Заявка отправлена!</h3><p style="color:var(--mu)">Мы свяжемся с вами в течение 30 минут.</p></div>';
}` : ''}
`;

  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(page.title)} — ReDIzayn Tajikistan</title>
<meta name="description" content="${esc(page.metaDesc||page.title)}">
<meta name="theme-color" content="#9b30ff">
<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="stylesheet" href="style.css">
</head>
<body>
<div id="prog"></div>
<div class="cur" id="cur"></div><div class="cur-ring" id="cur-ring"></div>
<button id="btt" onclick="scrollTop()">↑</button>
<div id="toasts"></div>
<div id="modal" onclick="if(this===event.target)closeModal()"><div class="mbox" id="mbox"><button class="mcls" onclick="closeModal()">✕</button><div id="mbody"></div></div></div>
<div id="fw"></div>
<div class="mob-ov" id="mob-ov" onclick="closeMob()"></div>
<div class="mob" id="mob"></div>
<nav id="nav"></nav>

${sectionsHTML}

<footer id="footer"></footer>
<script src="app.js"><\/script>
<script>
function render(){
  renderNav('${esc(page.slug)}');
  renderFooter();
  renderFW();
  renderTicker();
  ${dynamicJS}
  initReveal();
}
render();
<\/script>
</body>
</html>`;
}

function esc(s) {
  if (!s && s !== 0) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ── STORAGE SYNC ─────────────────────────────────
window.addEventListener('storage', e => {
  if (e.key === KEY) {
    renderNav && typeof renderNav === 'function' && renderNav();
    renderFooter && typeof renderFooter === 'function' && renderFooter();
    renderFW && typeof renderFW === 'function' && renderFW();
  }
});

// ── SERVICE WORKER ────────────────────────────────
if ('serviceWorker' in navigator && location.protocol !== 'file:' && !location.pathname.includes('admin')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

// ── INIT ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initScrollFX();
  const mobOv = document.getElementById('mob-ov');
  if (mobOv) mobOv.addEventListener('click', closeMob);
  const modal = document.getElementById('modal');
  if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); if (fwOpen) toggleFW(); }
    if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); toast('💡 Ctrl+S доступен только в панели управления', 'ok'); }
  });
  document.addEventListener('click', e => {
    const fw = document.getElementById('fw');
    if (fwOpen && fw && !fw.contains(e.target)) {
      fwOpen = false;
      const items = document.getElementById('fw-items');
      const btn = document.getElementById('fw-main');
      if (items) items.classList.remove('open');
      if (btn) { btn.innerHTML = '💬'; btn.style.transform = ''; }
    }
  });
});
