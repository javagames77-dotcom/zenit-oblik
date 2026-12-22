// Зеніт-Авто · веб-кабінет · v1.4 (вхід, каркас, користувачі, завдання, push, фото й відео)
// Адреса сервера береться з shared/config.js (API_BASE «обліку»): …/webhook/zenit-oblik → …/webhook/zenit-crm
(function () {
  'use strict';
  const VER = '1.22';
  const CFG = window.ZA_CONFIG || {};
  const API = String(CFG.API_BASE || '').replace(/\/zenit-oblik\/?$/, '/zenit-crm');
  const esc = UI.esc;
  const LS = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  };

  // ---------- тексти UA / RU ----------
  const T = {
    uk: {
      cab: 'Кабінет', login_h: 'Вхід у кабінет', st1: 'Відкрийте застосунок Зеніт-Авто.облік на телефоні',
      st2: 'Шестерня → <b>Увійти на комп’ютері</b>', st3: 'Наведіть камеру на код праворуч', st4: 'Підтвердіть вхід на телефоні',
      no_app: 'Немає застосунку?', by_pw: 'Увійти за паролем', pw_for: 'для гостей і запасного входу адміністратора.',
      by_qr: 'Увійти через застосунок', wait: 'Чекаємо на скан', scanned: 'підтвердіть на телефоні', ok: 'Підтверджено — відкриваємо кабінет',
      denied: 'Вхід відхилено на телефоні', expired: 'Код застарів — оновлюємо', renew: 'Код оновиться через', paused: 'Код призупинено, щоб не навантажувати сервер.', resume: 'Показати новий код', pw_wait: 'Забагато спроб. Спробуйте через', sec: 'с', busy: 'Перевіряємо…', net: 'Немає зв’язку з сервером. Пробуємо ще…',
      login: 'Логін', login_ph: 'табельний або логін гостя', password: 'Пароль', enter: 'Увійти',
      alarms: 'Тривоги', g_sec: 'Безпека', chats: 'Чати', g_tasks: 'Завдання', g_people: 'Люди', g_rep: 'Звіти', summary: 'Зведення', g_admin: 'Адміністрування', g_mod: 'Модулі',
      home: 'Головна', my: 'Мої завдання', board: 'Дошка', new_t: 'Нове завдання', team: 'Моя команда', abs: 'Відсутності', ts: 'Табель',
      queues: 'Черги розробників', drv: 'Водії і склад', rules: 'Нагадування', users: 'Користувачі', dirs: 'Напрями і виконавці', soon: 'скоро',
      m_users: 'Користувачі (облік)', m_reg: 'Реєстр інфраструктури', m_log: 'Логістика', m_gps: 'GPS', m_photo: 'Фотографія',
      hello: 'Вітаємо', home_lead: 'Кабінет Зеніт-Авто: завдання, команда, відсутності й табель. Розділи з’являються поступово.',
      your_roles: 'Ваші ролі', next: 'Що з’явиться далі',
      t_tasks: 'Доручення й заявки', t_tasks_p: 'IT, АГЧ, ремонт машини: створити, взяти, здати, прийняти.',
      t_team: 'Моя команда', t_team_p: 'Хто на роботі, запізнення, відсутності — з «обліку».',
      t_abs: 'Табель', t_abs_p: 'Сітка «співробітник × день» за місяць з вивантаженням в Excel.',
      t_notif: 'Сповіщення', t_notif_p: 'Дзвіночок у кабінеті та Telegram.', h_mine: 'Мені в роботу', h_check: 'Чекають, щоб я прийняв', h_pool: 'Черга заявок', md_h: 'Фото й відео (Cloudinary)', md_files: 'Файлів у завданнях', md_todel: 'Чекають видалення', md_del30: 'Видалено за 30 днів', md_keep: 'Зберігати після закриття, днів', md_save: 'Зберегти', md_saved: 'Збережено', md_folder: 'папка', md_lead: 'Той самий Cloudinary, що в застосунку фотографа. Прибрані з завдань файли приховуються одразу, а з Cloudinary видаляються воркфлоу «06б».', push_h: 'Push-сповіщення', push_mine: 'Мої пристрої', push_pending: 'Чекають відправки', push_lasterr: 'Остання помилка', push_test: 'Надіслати тестове на мій телефон', push_refresh: 'Оновити', push_test_ok: 'Поставлено в чергу — прийде протягом хвилини', push_keys: 'Ключі', push_yes: 'створено', push_no: 'ще не створено', push_people: 'Людей підписано (пристроїв)', push_sent: 'Надіслано за добу', push_fail: 'помилок',
      push_lead: 'Ключі створюються тут, у браузері. Закритий ключ показується один раз — його треба вставити в n8n і більше ніде не зберігати.',
      push_gen: 'Створити ключі', push_regen: 'Створити нові ключі', push_regen_q: 'Нові ключі: усі телефони підпишуться заново автоматично, але старий ключ у n8n треба буде замінити. Продовжити?',
      push_copy_h: 'Закритий ключ — вставте в n8n', push_steps: '<li>n8n → Credentials → New → <b>Crypto</b></li><li>Назва: <b>ZA · Push</b></li><li>Поле <b>Private Key</b> — вставити ключ нижче → Save</li><li>Воркфлоу «ZA-CRM · 05 · Push»: у вузлі «Подпись» вибрати ZA · Push і ввімкнути воркфлоу</li>',
      push_copy: 'Скопіювати ключ', push_copied: 'Скопійовано', push_once: 'Після закриття сторінки ключ більше не показується. Загубили — створіть нові ключі.',
      profile: 'Профіль і налаштування', data: 'Мої дані', tab: 'Табельний', pos: 'Посада', branch: 'Філія', roles: 'Ролі',
      from_hr: 'Дані з кадрів. Змінити може лише адміністратор.', sessions: 'Мої входи', sess_lead: 'Комп’ютери, де ви зараз увійшли.',
      this_pc: 'цей комп’ютер', logout_one: 'Вийти', logout_all: 'Вийти скрізь', no_sess: 'Немає інших входів.',
      cab_t: 'Веб-кабінет', adm_t: 'Адмінка «облік»', in_at: 'увійшли', active: 'активність', by_password: 'за паролем',
      lang: 'Мова', theme: 'Тема', light: 'Світла', dark: 'Темна', logout: 'Вийти з кабінету', closed: 'Закрито входів: ',
      confirm_all: 'Вийти на всіх комп’ютерах, включно з цим?', yes: 'Так, вийти скрізь', cancel: 'Скасувати',
      r_emp: 'Співробітник', r_head: 'Керівник', r_driver: 'Водій', r_exec: 'Виконавець заявок', r_pm: 'ПМ', r_dev: 'Розробник',
      r_sb: 'СБ', r_lead: 'Керівництво', r_admin: 'Адмін', r_guest: 'Гість', r_hr: 'Кадри', err: 'Помилка'
    },
    ru: {
      cab: 'Кабинет', login_h: 'Вход в кабинет', st1: 'Откройте приложение Зеніт-Авто.облік на телефоне',
      st2: 'Шестерёнка → <b>Увійти на комп’ютері</b>', st3: 'Наведите камеру на код справа', st4: 'Подтвердите вход на телефоне',
      no_app: 'Нет приложения?', by_pw: 'Войти по паролю', pw_for: 'для гостей и запасного входа администратора.',
      by_qr: 'Войти через приложение', wait: 'Ждём скан', scanned: 'подтвердите на телефоне', ok: 'Подтверждено — открываем кабинет',
      denied: 'Вход отклонён на телефоне', expired: 'Код устарел — обновляем', renew: 'Код обновится через', paused: 'Код приостановлен, чтобы не нагружать сервер.', resume: 'Показать новый код', pw_wait: 'Слишком много попыток. Попробуйте через', sec: 'с', busy: 'Проверяем…', net: 'Нет связи с сервером. Пробуем ещё…',
      login: 'Логин', login_ph: 'табельный или логин гостя', password: 'Пароль', enter: 'Войти',
      alarms: 'Тревоги', g_sec: 'Безопасность', chats: 'Чаты', g_tasks: 'Задачи', g_people: 'Люди', g_rep: 'Отчёты', summary: 'Сводка', g_admin: 'Администрирование', g_mod: 'Модули',
      home: 'Главная', my: 'Мои задачи', board: 'Доска', new_t: 'Новая задача', team: 'Моя команда', abs: 'Отсутствия', ts: 'Табель',
      queues: 'Очереди разработчиков', drv: 'Водители и склад', rules: 'Напоминания', users: 'Пользователи', dirs: 'Направления и исполнители', soon: 'скоро',
      m_users: 'Пользователи (облік)', m_reg: 'Реестр инфраструктуры', m_log: 'Логистика', m_gps: 'GPS', m_photo: 'Фотография',
      hello: 'Здравствуйте', home_lead: 'Кабинет Зеніт-Авто: задачи, команда, отсутствия и табель. Разделы появляются постепенно.',
      your_roles: 'Ваши роли', next: 'Что появится дальше',
      t_tasks: 'Поручения и заявки', t_tasks_p: 'IT, АХО, ремонт машины: создать, взять, сдать, принять.',
      t_team: 'Моя команда', t_team_p: 'Кто на работе, опоздания, отсутствия — из «обліку».',
      t_abs: 'Табель', t_abs_p: 'Сетка «сотрудник × день» за месяц с выгрузкой в Excel.',
      t_notif: 'Уведомления', t_notif_p: 'Колокольчик в кабинете и Telegram.', h_mine: 'Мне в работу', h_check: 'Ждут, чтобы я принял', h_pool: 'Очередь заявок', md_h: 'Фото и видео (Cloudinary)', md_files: 'Файлов в задачах', md_todel: 'Ждут удаления', md_del30: 'Удалено за 30 дней', md_keep: 'Хранить после закрытия, дней', md_save: 'Сохранить', md_saved: 'Сохранено', md_folder: 'папка', md_lead: 'Тот же Cloudinary, что в приложении фотографа. Убранные из задач файлы скрываются сразу, а из Cloudinary удаляются воркфлоу «06б».', push_h: 'Push-уведомления', push_mine: 'Мои устройства', push_pending: 'Ждут отправки', push_lasterr: 'Последняя ошибка', push_test: 'Отправить тестовое на мой телефон', push_refresh: 'Обновить', push_test_ok: 'Поставлено в очередь — придёт в течение минуты', push_keys: 'Ключи', push_yes: 'созданы', push_no: 'ещё не созданы', push_people: 'Людей подписано (устройств)', push_sent: 'Отправлено за сутки', push_fail: 'ошибок',
      push_lead: 'Ключи создаются здесь, в браузере. Закрытый ключ показывается один раз — его нужно вставить в n8n и больше нигде не хранить.',
      push_gen: 'Создать ключи', push_regen: 'Создать новые ключи', push_regen_q: 'Новые ключи: все телефоны переподпишутся автоматически, но старый ключ в n8n нужно будет заменить. Продолжить?',
      push_copy_h: 'Закрытый ключ — вставьте в n8n', push_steps: '<li>n8n → Credentials → New → <b>Crypto</b></li><li>Имя: <b>ZA · Push</b></li><li>Поле <b>Private Key</b> — вставить ключ ниже → Save</li><li>Воркфлоу «ZA-CRM · 05 · Push»: в узле «Подпись» выбрать ZA · Push и включить воркфлоу</li>',
      push_copy: 'Скопировать ключ', push_copied: 'Скопировано', push_once: 'После закрытия страницы ключ больше не показывается. Потеряли — создайте новые ключи.',
      profile: 'Профиль и настройки', data: 'Мои данные', tab: 'Табельный', pos: 'Должность', branch: 'Филиал', roles: 'Роли',
      from_hr: 'Данные из кадров. Изменить может только администратор.', sessions: 'Мои входы', sess_lead: 'Компьютеры, где вы сейчас вошли.',
      this_pc: 'этот компьютер', logout_one: 'Выйти', logout_all: 'Выйти везде', no_sess: 'Нет других входов.',
      cab_t: 'Веб-кабинет', adm_t: 'Админка «облік»', in_at: 'вошли', active: 'активность', by_password: 'по паролю',
      lang: 'Язык', theme: 'Тема', light: 'Светлая', dark: 'Тёмная', logout: 'Выйти из кабинета', closed: 'Закрыто входов: ',
      confirm_all: 'Выйти на всех компьютерах, включая этот?', yes: 'Да, выйти везде', cancel: 'Отмена',
      r_emp: 'Сотрудник', r_head: 'Руководитель', r_driver: 'Водитель', r_exec: 'Исполнитель заявок', r_pm: 'ПМ', r_dev: 'Разработчик',
      r_sb: 'СБ', r_lead: 'Руководство', r_admin: 'Админ', r_guest: 'Гость', r_hr: 'Кадры', err: 'Ошибка'
    }
  };
  let lang = LS.get('zacrm-lang') || CFG.DEFAULT_LANG || 'uk';
  const t = k => (T[lang] && T[lang][k]) || T.uk[k] || k;
  const nm = u => (lang === 'ru' ? u.name_ru : u.name_uk) || u.name_uk || '';
  const fdt = s => { if (!s) return ''; const d = new Date(s); return d.toLocaleString(lang === 'ru' ? 'ru-RU' : 'uk-UA', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); };

  // ---------- іконки (лінійні SVG) ----------
  const P = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>', list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    board: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    team: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M17 11a3 3 0 1 0 0-6M21 20c0-2-1.5-4-4-4.5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', code: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>', up: '<path d="M12 19V5M5 12l7-7 7 7"/>', dn: '<path d="M12 5v14M19 12l-7 7-7-7"/>', tack: '<path d="M12 17v5M9 3h6l-1 6 4 4H6l4-4z"/>', queue: '<path d="M3 6h18M3 12h12M3 18h6"/>', msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', clip: '<path d="M21.4 11.1l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>', cal: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>', down: '<path d="M12 3v12M6 11l6 6 6-6M4 21h16"/>', grid: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
    users: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>', tag: '<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    truck: '<path d="M1 4h14v12H1zM15 9h4l3 3v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>', pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    cam: '<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>', ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
    bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>', check: '<path d="M5 12l5 5L20 7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>', moon: '<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',
    pc: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>', tool: '<path d="M14.7 6.3a4 4 0 0 0 5 5L22 14l-8 8-2.3-2.3a4 4 0 0 0-5-5L2 10l8-8 2.3 2.3a4 4 0 0 0 2.4 2z"/>',
    back: '<path d="M15 18l-6-6 6-6"/>', srv: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>', shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4M12 16h.01"/>'
  };
  const ic = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;

  // ---------- сервер ----------
  async function call(ep, body, token) {
    const h = { 'Content-Type': 'application/json' };
    if (token) h.Authorization = 'Bearer ' + token;
    const r = await fetch(API + '/' + ep, { method: 'POST', headers: h, body: JSON.stringify(body || {}) });
    let j = null; try { j = await r.json(); } catch (e) { j = null; }
    if (!j) throw Object.assign(new Error(t('net')), { status: r.status, net: true });
    if (!j.success) throw Object.assign(new Error(j.error || t('err')), { status: r.status });
    return j.data || {};
  }
  const web = async (action, body) => {
    try { return await call('web', Object.assign({ action }, body || {}), S.token); }
    catch (e) { if (e.status === 401 && S.token) { logoutLocal(); } throw e; }
  };

  // ---------- стан ----------
  const S = { token: LS.get('zacrm-token'), user: null, route: '' };
  function browserKey() {
    let k = LS.get('zacrm-bk');
    if (!k || k.length < 32) {
      const a = new Uint8Array(24); crypto.getRandomValues(a);
      k = Array.from(a, x => x.toString(16).padStart(2, '0')).join(''); LS.set('zacrm-bk', k);
    }
    return k;
  }
  function logoutLocal() { S.token = null; S.user = null; S.regRole = undefined; LS.set('zacrm-token', null); if (window.ZAChats) ZAChats.leave(); stopLogin(); renderLogin(); }
  const app = () => document.getElementById('app');
  const brand = (h) => `<a class="brand" href="#home"><img src="../shared/logo.svg" alt="Зеніт-Авто" style="height:${h || 36}px"><span class="wm">Зеніт-Авто<span>.облік</span></span></a>`;

  // ---------- вхід ----------
  // gen — номер поточного коду: відповіді для старого коду ігноруються, тому таймери не дублюються.
  // Захист від навантаження: опитування лише коли вкладка видима; після 10 автооновлень (~20 хв) без входу — пауза до кліку;
  // при помилках — пауза зі збільшенням 5 → 10 → 20 → 60 с.
  const L = { code: null, exp: 0, poll: null, tick: null, retry: null, mode: 'qr', busy: false, gen: 0, auto: 0, fails: 0, pw: false };
  const QR_MAX_AUTO = 10, PW_MAX = 3, PW_LOCK_SEC = 60;
  function stopLogin() { L.gen++; clearInterval(L.poll); clearInterval(L.tick); clearTimeout(L.retry); L.poll = L.tick = L.retry = null; L.code = null; }
  const onLoginPage = () => !!document.getElementById('qr');
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && onLoginPage() && L.mode === 'qr' && (!L.code || Date.now() >= L.exp)) { L.auto = 0; newCode(); } });
  const pwLock = () => Math.max(0, Math.ceil(((+LS.get('zacrm-pwlock') || 0) - Date.now()) / 1000));
  function renderLogin(err) {
    stopLogin();
    document.title = 'Зеніт-Авто — ' + t('login_h');
    app().innerHTML = `<div class="lg"><div class="lg-box">
      <div class="lg-l">${brand(34)}<h1>${t('login_h')}</h1>
        ${L.mode === 'qr' ? `<ol><li>${t('st1')}</li><li>${t('st2')}</li><li>${t('st3')}</li><li>${t('st4')}</li></ol>
          <div class="lg-alt">${t('no_app')} <button data-act="pw">${t('by_pw')}</button> — ${t('pw_for')}</div>`
        : `<form class="pw" id="pwf" autocomplete="on">
            <label class="f">${t('login')}<input class="in" name="login" placeholder="${t('login_ph')}" autocomplete="username" required></label>
            <label class="f">${t('password')}<input class="in" name="password" type="password" autocomplete="current-password" required></label>
            ${err ? `<div class="err">${esc(err)}</div>` : ''}
            <button class="btn pri" type="submit" id="pwb">${t('enter')}</button><div class="hint" id="pwl" style="font-size:13px"></div></form>
          <div class="lg-alt"><button data-act="qr">${t('by_qr')}</button></div>`}
        <div class="seg" style="align-self:flex-start">${['uk', 'ru'].map(l => `<button data-lang="${l}" aria-pressed="${l === lang}">${l === 'uk' ? 'УКР' : 'РУС'}</button>`).join('')}</div>
      </div>
      ${L.mode === 'qr' ? `<div class="lg-r"><div class="qrimg" id="qr"></div><div id="st" class="st st-w">${ic('clock')}${t('wait')}</div><div class="tmr" id="tmr"></div></div>` : ''}
    </div></div>`;
    const root = app();
    root.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { lang = b.dataset.lang; LS.set('zacrm-lang', lang); renderLogin(); });
    const pw = root.querySelector('[data-act=pw]'); if (pw) pw.onclick = () => { L.mode = 'pw'; renderLogin(); };
    const qr = root.querySelector('[data-act=qr]'); if (qr) qr.onclick = () => { L.mode = 'qr'; renderLogin(); };
    const f = root.querySelector('#pwf');
    if (f) {
      const btn = f.querySelector('#pwb'), note = f.querySelector('#pwl');
      const lockUi = () => { const s = pwLock(); btn.disabled = s > 0 || L.pw; note.textContent = s > 0 ? `${t('pw_wait')} ${s} ${t('sec')}` : '';
        clearTimeout(L.retry); if (s > 0) L.retry = setTimeout(lockUi, 1000); };
      lockUi();
      f.onsubmit = async e => {
        e.preventDefault(); if (L.pw || pwLock() > 0) return;
        L.pw = true; btn.disabled = true; btn.textContent = t('busy');
        try { const d = await call('auth', { action: 'login', login: f.login.value.trim(), password: f.password.value }); LS.set('zacrm-pwfails', null); signedIn(d); }
        catch (x) {
          if (!x.net && x.status && x.status < 500) { const n = (+LS.get('zacrm-pwfails') || 0) + 1;
            if (n >= PW_MAX) { LS.set('zacrm-pwlock', String(Date.now() + PW_LOCK_SEC * 1000 * Math.min(8, 2 ** Math.floor(n / PW_MAX - 1)))); }
            LS.set('zacrm-pwfails', String(n)); }
          L.pw = false; renderLogin(x.message);
        } finally { L.pw = false; }
      };
    }
    if (L.mode === 'qr') newCode();
  }
  function setState(cls, icon, text) { const el = document.getElementById('st'); if (el) { el.className = 'st ' + cls; el.innerHTML = ic(icon) + esc(text); } }
  function pauseQr() {
    stopLogin(); const box = document.getElementById('qr'); if (!box) return;
    box.innerHTML = `<button class="btn pri" id="qrgo" style="margin:auto">${t('resume')}</button>`; box.querySelector('#qrgo').onclick = () => { L.auto = 0; newCode(); };
    setState('st-w', 'clock', t('paused')); const el = document.getElementById('tmr'); if (el) el.textContent = '';
  }
  function retryLater(e) {
    stopLogin(); L.fails++;
    setState('st-er', 'x', e && !e.net && e.message ? e.message : t('net'));
    const g = L.gen; L.retry = setTimeout(() => { if (g === L.gen && onLoginPage()) newCode(); }, Math.min(60000, 5000 * 2 ** (L.fails - 1)));
  }
  async function newCode() {
    stopLogin(); if (!onLoginPage() || L.mode !== 'qr') return;
    if (document.visibilityState !== 'visible') return;              // прихована вкладка — код візьмемо, коли її відкриють
    if (L.auto >= QR_MAX_AUTO) return pauseQr();
    L.auto++; const g = L.gen;
    try {
      const d = await call('auth', { action: 'qr_new', target: 'cabinet', browser_key: browserKey() });
      if (g !== L.gen) return;                                       // поки чекали, почався інший цикл — цей відкидаємо
      const box = document.getElementById('qr'); if (!box) return;
      L.fails = 0; L.code = d.code; L.exp = Date.now() + (d.expires_in || 120) * 1000;
      box.innerHTML = UI.qrSvg(d.qr, { margin: 1 }); box.dataset.code = d.code;
      setState('st-w', 'clock', t('wait'));
      L.tick = setInterval(tick, 1000); tick();
      L.poll = setInterval(poll, 2000);
    } catch (e) { if (g === L.gen) retryLater(e); }
  }
  function tick() {
    if (!onLoginPage()) return stopLogin();
    const s = Math.max(0, Math.round((L.exp - Date.now()) / 1000)); const el = document.getElementById('tmr');
    if (el) el.textContent = `${t('renew')} ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    if (s <= 0) newCode();
  }
  async function poll() {
    if (!L.code || L.busy || document.visibilityState !== 'visible') return;
    const g = L.gen, code = L.code; L.busy = true;
    try {
      const d = await call('auth', { action: 'qr_wait', code, browser_key: browserKey() });
      if (g !== L.gen) return;
      if (d.state === 'scanned') { L.auto = 0; setState('st-s', 'phone', `${d.name_uk || ''} — ${t('scanned')}`); }
      else if (d.state === 'expired') { setState('st-w', 'clock', t('expired')); newCode(); }
      else if (d.state === 'denied') { stopLogin(); setState('st-er', 'x', t('denied')); const g2 = L.gen; L.retry = setTimeout(() => { if (g2 === L.gen) newCode(); }, 4000); }
      else if (d.state === 'ok') { stopLogin(); setState('st-ok', 'check', t('ok')); setTimeout(() => signedIn(d), 600); }
    } catch (e) {
      if (g !== L.gen) return;
      if (e.status === 410 || e.status === 404) newCode(); else retryLater(e);
    } finally { L.busy = false; }
  }
  function signedIn(d) {
    S.token = d.token; S.user = d.user; LS.set('zacrm-token', d.token); L.auto = 0; L.fails = 0;
    if (d.user && d.user.lang && !LS.get('zacrm-lang')) lang = d.user.lang;
    L.mode = 'qr'; location.hash = '#home'; renderShell();
  }

  // ---------- каркас ----------
  const has = r => S.user && (S.user.roles || []).includes(r);
  const MOD = [
    ['m_users', 'users', '../admin/index.html', () => has('admin') || has('hr') || has('sb')],
    ['m_reg', 'srv', '../registry/', () => !!S.regRole],   // реєстр: роль видає «Керівництво» в самому реєстрі
    ['m_log', 'truck', 'https://zenith-to.onrender.com/logist.html', () => true],
    ['m_gps', 'pin', 'https://zenit-lmm.extranet.club/admin/index.html', () => has('admin') || has('lead') || has('sb') || has('head')],
    ['m_photo', 'cam', 'https://zenith-to.onrender.com/admin.html', () => true]
  ];
  function side() {
    const r = S.route;
    const it = (id, icon, label, on, cnt) => on ? `<a class="si ${r === id || (id === 'my' && r.startsWith('task-')) || (id === 'team' && (r.startsWith('person-') || r.startsWith('team-'))) || (id === 'chats' && r.startsWith('chat-')) ? 'on' : ''}" href="#${id}">${ic(icon)}<span>${t(label)}</span>${cnt ? `<span class="r" data-cnt="${cnt}"></span>` : ''}</a>`
      : `<span class="si off">${ic(icon)}<span>${t(label)}</span><span class="r">${t('soon')}</span></span>`;
    return `<nav class="side">
      ${it('home', 'home', 'home', true)}
      <div class="sg">${t('g_tasks')}</div>${it('my', 'list', 'my', true, 'my')}${it('board', 'board', 'board', true)}${window.ZAChats && !has('guest') ? it('chats', 'msg', 'chats', true, 'chats') : ''}${it('new', 'plus', 'new_t', true)}
      ${has('head') || has('lead') || has('admin') || has('hr') || has('pm') ? `<div class="sg">${t('g_people')}</div>${it('team', 'team', 'team', true, 'abs')}${window.ZADrivers && ZADrivers.can(has) ? it('drv', 'truck', 'drv', true) : ''}` : ''}
      ${has('head') || has('lead') || has('admin') ? `<div class="sg">${t('g_rep')}</div>${it('summary', 'chart', 'summary', true)}` : ''}
      ${window.ZAAlarms && ZAAlarms.can(has) ? `<div class="sg">${t('g_sec')}</div>${it('alarms', 'shield', 'alarms', true, 'alarms')}` : ''}
      ${has('admin') ? `<div class="sg">${t('g_admin')}</div>${it('users', 'users', 'users', true)}${it('dirs', 'tag', 'dirs', true)}${it('rules', 'bell', 'rules', true)}` : ''}
      <div class="sg">${t('g_mod')}</div>
      ${MOD.filter(m => m[3]()).map(m => `<a class="si" href="${m[2]}" target="_blank" rel="noopener">${ic(m[1])}<span>${t(m[0])}</span>${ic('ext').replace('class="ico"', 'class="ico ext"')}</a>`).join('')}
      <div style="margin-top:auto;padding:16px 14px 0;font-size:12px;color:var(--mu)">v${VER}</div>
    </nav>`;
  }
  function initials(u) { return (nm(u).split(/\s+/).slice(0, 2).map(x => x[0] || '').join('') || '?').toUpperCase(); }
  function rolesTxt(u) { return (u.roles || []).map(r => `<span class="pill p-mu">${esc(t('r_' + r))}</span>`).join(''); }

  async function renderShell() {
    stopLogin();
    if (window.ZAChats) ZAChats.leave();
    if (!S.token) return renderLogin();
    if (!S.user) {
      try { S.user = (await web('me')).user; } catch (e) { if (!S.token) return; app().innerHTML = `<div class="lg"><div class="err">${esc(e.message)}</div></div>`; return; }
    }
    if (S.regRole === undefined && !has('guest')) {        // один запит за вхід: чи є роль у реєстрі
      S.regRole = null;
      web('reg_me').then(d => { S.regRole = d.role || null; const nav = document.querySelector('nav.side'); if (S.regRole && S.token && nav) nav.outerHTML = side(); }).catch(() => {});
    }
    S.route = (location.hash || '#home').slice(1) || 'home';
    if (S.route === 'queues') S.route = 'team-queues'; if (S.route === 'abs') S.route = 'team-abs'; if (S.route === 'ts') S.route = 'team-ts';
    if (!/^(task|person|new)-\d+$/.test(S.route) && !/^chat-(e-)?\d+$/.test(S.route) && !/^team-(queues|ts|abs|tasks)$/.test(S.route) && !['home', 'profile', 'my', 'board', 'chats', 'queues', 'new', 'team', 'abs', 'ts', 'summary'].concat(has('admin') ? ['users', 'dirs', 'rules'] : []).concat(window.ZAAlarms && ZAAlarms.can(has) ? ['alarms'] : []).concat(window.ZADrivers && ZADrivers.can(has) ? ['drv'] : []).includes(S.route)) S.route = 'home';
    const u = S.user;
    document.title = 'Зеніт-Авто — ' + t('cab');
    app().innerHTML = `<header class="hdr">${brand()}<div class="sp"></div>
        <button class="ib" id="bell" title="${t('t_notif')}">${ic('bell')}<span class="cnt" id="bc" style="display:none"></span></button>
        <div class="who"><div class="av">${esc(initials(u))}</div><div><b>${esc(nm(u))}</b><span>${esc((lang === 'ru' ? u.pos_ru : u.pos_uk) || u.company || '')}</span></div></div>
        <a class="ib" href="#profile" title="${t('profile')}">${ic('gear')}</a></header>
      <div class="layout">${side()}<main class="main" id="main"></main></div>`;
    const m = document.getElementById('main');
    if (S.route === 'profile') return renderProfile(m);
    const TK = window.ZATasks ? ZATasks.api({ web, esc, ic, lang: () => lang, has, refreshCounts, me: () => S.user && S.user.id }) : null;
    document.getElementById('bell').onclick = e => { if (TK) TK.bell(e.currentTarget); };
    refreshCounts();
    if (window.ZAChats && (S.route === 'chats' || S.route.startsWith('chat-'))) return ZAChats.mount(m, chatCtx(), S.route);
    if (S.route === 'users' && window.ZAUsers) return ZAUsers.mount(m, { web, esc, ic, lang: () => lang, tr: t });
    if (TK && S.route === 'my') return TK.my(m);
    if (TK && S.route === 'board') return TK.board(m);
    if (TK && S.route === 'new') return TK.create(m);
    if (TK && S.route.startsWith('new-')) return TK.create(m, +S.route.slice(4));
    if (TK && S.route.startsWith('task-')) return TK.card(m, +S.route.slice(5));
    const TM = window.ZATeam ? ZATeam.api({ web, esc, ic, lang: () => lang, refreshCounts, has,
      tabel: el => window.ZATabel && ZATabel.mount(el, { web, esc, ic, lang: () => lang }, { embedded: true }),
      tasksTable: (el, f) => TK && TK.table(el, f) }) : null;
    if (TM && S.route === 'team') return TM.team(m, 'list');
    if (TM && S.route.startsWith('team-')) return TM.team(m, S.route.slice(5));
    if (TM && S.route === 'abs') return TM.absences(m);
    if (S.route === 'alarms' && window.ZAAlarms) return ZAAlarms.mount(m, { web, esc, ic, lang: () => lang, setCount: alarmBadge });
    if (S.route === 'summary' && window.ZASummary) return ZASummary.mount(m, { web, esc, ic, lang: () => lang });
    if (S.route === 'rules' && window.ZARules) return ZARules.mount(m, { web, esc, ic, lang: () => lang });
    if (S.route === 'drv' && window.ZADrivers) return ZADrivers.mount(m, { web, esc, ic, lang: () => lang });
    if (S.route === 'dirs' && window.ZADirs) return ZADirs.mount(m, { web, esc, ic, lang: () => lang });
    if (S.route === 'ts' && window.ZATabel) return ZATabel.mount(m, { web, esc, ic, lang: () => lang });
    if (TM && S.route.startsWith('person-')) return TM.person(m, +S.route.slice(7));
    renderHome(m);
  }
  // чати: лічильник у меню, Ctrl+K — «кому написати» з будь-якої сторінки
  function setUnread(n) { const el = document.querySelector('[data-cnt=chats]'); if (el) el.textContent = n ? (n > 99 ? '99+' : n) : ''; }
  const chatCtx = () => ({ web, lang: () => lang, me: () => S.user && S.user.id, has, setUnread });
  async function chatCount() { if (!S.token || !S.user || !window.ZAChats || !S.user.id || has('guest')) return; try { setUnread((await web('chat_poll', {})).unread); } catch (e) {} }
  setInterval(() => { if (document.visibilityState === 'visible' && !(S.route === 'chats' || S.route.startsWith('chat-'))) chatCount(); }, 30000);
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K' || e.code === 'KeyK') && S.token && S.user && S.user.id && !has('guest') && window.ZAChats) {
      if (document.querySelector('.zch-ov')) return; e.preventDefault(); ZAChats.find(chatCtx());
    }
  });
  function alarmBadge(n, high) { const el = document.querySelector('[data-cnt=alarms]'); if (el) { el.textContent = n || ''; if (high !== undefined) el.style.color = high ? 'var(--er)' : ''; } }
  async function alarmCount() { if (!window.ZAAlarms || !S.user || !ZAAlarms.can(has)) return; try { const d = await web('alarm_count'); alarmBadge(d.new, d.high); } catch (e) {} }
  let CNT = {};
  async function refreshCounts() {
    chatCount(); alarmCount();
    try { CNT = await web('task_counts'); } catch (e) { return; }
    const bc = document.getElementById('bc'); if (bc) { bc.textContent = CNT.notif > 99 ? '99+' : CNT.notif; bc.style.display = CNT.notif ? '' : 'none'; }
    const my = document.querySelector('[data-cnt=my]'); if (my) my.textContent = (CNT.mine + CNT.check + (CNT.approve || 0)) || '';
    const ab = document.querySelector('[data-cnt=abs]'); if (ab && (has('head') || has('admin') || has('hr'))) { web('absence_reqs').then(d => { ab.textContent = (d.items || []).length || ''; }).catch(() => {}); }
    document.querySelectorAll('[data-hc]').forEach(el => { el.textContent = CNT[el.dataset.hc] || 0; });
  }
  function renderHome(m) {
    const u = S.user;
    const tiles = [['mine', 'h_mine', 'list'], ['check', 'h_check', 'check']].concat(has('exec') ? [['pool', 'h_pool', 'tool']] : []);
    m.innerHTML = `<h1>${t('hello')}, ${esc(nm(u).split(/\s+/)[1] || nm(u))}</h1><p class="lead">${t('home_lead')}</p>
      <div class="pills"><b style="margin-right:6px">${t('your_roles')}:</b>${rolesTxt(u)}</div>
      <div class="grid">${tiles.map(x => `<a class="card tile" href="#my" style="text-decoration:none;color:inherit">${ic(x[2])}<p>${t(x[1])}</p><b style="font-size:30px" data-hc="${x[0]}">…</b></a>`).join('')}
        <a class="card tile" href="#new" style="text-decoration:none;color:inherit;justify-content:center;align-items:flex-start">${ic('plus')}<b>${t('new_t')}</b></a></div>
      <h2 style="margin:8px 0 0;font-size:18px">${t('next')}</h2>
      <div class="grid">${[['t_abs', 'cal']].map(x =>
        `<div class="card tile">${ic(x[1])}<b>${t(x[0])}</b><p>${t(x[0] + '_p')}</p></div>`).join('')}</div>`;
    refreshCounts();
  }
  async function renderProfile(m) {
    const u = S.user;
    m.innerHTML = `<h1>${t('profile')}</h1>
      <section class="card sec"><h2>${t('data')}</h2>
        <div class="kv"><span>ПІБ</span><b>${esc(nm(u))}</b>
          ${u.tab ? `<span>${t('tab')}</span><span class="mono" style="color:var(--ink)">${esc(u.tab)}</span>` : ''}
          ${u.pos_uk ? `<span>${t('pos')}</span><span style="color:var(--ink)">${esc(lang === 'ru' ? u.pos_ru : u.pos_uk)}</span>` : ''}
          ${u.branch_uk ? `<span>${t('branch')}</span><span style="color:var(--ink)">${esc(lang === 'ru' ? u.branch_ru : u.branch_uk)}</span>` : ''}
          <span>${t('roles')}</span><div class="pills">${rolesTxt(u)}</div></div>
        <p style="margin:0;color:var(--mu);font-size:13px">${t('from_hr')}</p></section>
      ${u.kind === 'emp' ? `<section class="card sec" id="sess"><h2>${t('sessions')}</h2><p style="margin:0;color:var(--mu)">${t('sess_lead')}</p><div id="sl">…</div></section>` : ''}
      <section class="card sec"><h2>${t('lang')} · ${t('theme')}</h2>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          <div class="seg">${['uk', 'ru'].map(l => `<button data-lang="${l}" aria-pressed="${l === lang}">${l === 'uk' ? 'УКР' : 'РУС'}</button>`).join('')}</div>
          <div class="seg">${['light', 'dark'].map(x => `<button data-theme="${x}" aria-pressed="${UI.theme.get() === x}">${t(x)}</button>`).join('')}</div>
        </div></section>
      ${has('admin') ? `<section class="card sec" id="push"><h2>${t('push_h')}</h2><div id="pb">…</div></section>` : ''}
      ${has('admin') ? `<section class="card sec" id="media"><h2>${t('md_h')}</h2><div id="mdb">…</div></section>` : ''}
      <div><button class="btn" id="lo">${t('logout')}</button></div>`;
    m.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { lang = b.dataset.lang; LS.set('zacrm-lang', lang); renderShell(); });
    m.querySelectorAll('[data-theme]').forEach(b => b.onclick = () => { UI.theme.set(b.dataset.theme); renderShell(); });
    m.querySelector('#lo').onclick = async () => { try { await web('logout'); } catch (e) {} logoutLocal(); };
    if (u.kind === 'emp') loadSessions();
    if (has('admin')) { loadPush(); loadMediaCfg(); }
  }
  async function loadSessions() {
    const box = document.getElementById('sl'); if (!box) return;
    try {
      const items = (await web('my_sessions')).items || [];
      box.innerHTML = (items.length ? items.map(s => `<div class="sess">${ic(s.target === 'cabinet' ? 'home' : 'users')}
          <div class="t"><b>${s.target === 'cabinet' ? t('cab_t') : t('adm_t')}${s.current ? ` <span class="pill p-ok">${t('this_pc')}</span>` : ''}${s.via === 'password' ? ` <span class="pill p-wa">${t('by_password')}</span>` : ''}</b>
          <span>${esc(s.device || '')}${s.ip ? ' · ' + esc(s.ip) : ''} · ${t('in_at')} ${fdt(s.created)} · ${t('active')} ${fdt(s.last)}</span></div>
          <button class="btn sm" data-id="${esc(s.id)}">${t('logout_one')}</button></div>`).join('') : `<p>${t('no_sess')}</p>`)
        + (items.length > 1 ? `<div><button class="btn sm" id="all">${t('logout_all')}</button></div>` : '');
      box.querySelectorAll('[data-id]').forEach(b => b.onclick = async () => {
        const cur = items.find(x => x.id === b.dataset.id && x.current);
        try { const d = await web('session_revoke', { id: b.dataset.id }); UI.toast(t('closed') + d.closed); } catch (e) { return UI.toast(e.message); }
        if (cur) logoutLocal(); else loadSessions();
      });
      const all = box.querySelector('#all');
      if (all) all.onclick = () => UI.modal(`<h2>${t('logout_all')}</h2><p>${t('confirm_all')}</p><div class="acts"><button class="btn" data-close>${t('cancel')}</button><button class="btn pri" id="y">${t('yes')}</button></div>`,
        (el, close) => { el.querySelector('#y').onclick = async () => { close(); try { await web('session_revoke', { all: true }); } catch (e) {} logoutLocal(); }; });
    } catch (e) { box.innerHTML = `<div class="err">${esc(e.message)}</div>`; }
  }

  // ---------- push: ключі (адмін) ----------
  async function loadPush() {
    const box = document.getElementById('pb'); if (!box) return;
    let d; try { d = await web('push_status'); } catch (e) { box.innerHTML = `<div class="err">${esc(e.message)}</div>`; return; }
    box.innerHTML = `<div class="kv"><span>${t('push_keys')}</span><b>${d.public ? t('push_yes') : t('push_no')}</b>
        <span>${t('push_people')}</span><span style="color:var(--ink)">${d.people || 0} (${d.subs || 0})</span>
        <span>${t('push_sent')}</span><span style="color:var(--ink)">${d.sent_24h || 0}${d.failed_24h ? ` · <span style="color:var(--er)">${t('push_fail')}: ${d.failed_24h}</span>` : ''}</span>
        <span>${t('push_mine')}</span><span style="color:var(--ink)">${d.my_subs || 0}</span>
        ${d.pending ? `<span>${t('push_pending')}</span><span style="color:var(--ink)">${d.pending}</span>` : ''}
        ${d.last_error ? `<span>${t('push_lasterr')}</span><span style="color:var(--er)">${esc(d.last_error)}</span>` : ''}</div>
      <p style="margin:0;color:var(--mu);font-size:14px">${t('push_lead')}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap">${d.public ? `<button class="btn pri" id="pt">${t('push_test')}</button><button class="btn" id="pr">${t('push_refresh')}</button>` : ''}
        <button class="btn ${d.public ? '' : 'pri'}" id="pg">${d.public ? t('push_regen') : t('push_gen')}</button></div><div id="pk"></div>`;
    const pt = box.querySelector('#pt'); if (pt) pt.onclick = async () => { try { await web('push_test'); UI.toast(t('push_test_ok')); setTimeout(loadPush, 65000); } catch (e) { UI.toast(e.message); } };
    const pr = box.querySelector('#pr'); if (pr) pr.onclick = () => loadPush();
    box.querySelector('#pg').onclick = async () => {
      if (d.public && !confirm(t('push_regen_q'))) return;
      try {
        const s = crypto.subtle;
        const kp = await s.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
        const p8 = new Uint8Array(await s.exportKey('pkcs8', kp.privateKey)), raw = new Uint8Array(await s.exportKey('raw', kp.publicKey));
        const b64 = u => btoa(String.fromCharCode.apply(null, Array.from(u)));
        const pem = '-----BEGIN PRIVATE KEY-----\n' + b64(p8).match(/.{1,64}/g).join('\n') + '\n-----END PRIVATE KEY-----';
        const pub = b64(raw).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        await web('push_setup', { public: pub });
        await loadPush();
        document.getElementById('pk').innerHTML = `<div class="card" style="padding:14px;margin-top:12px;background:var(--wa-bg);display:flex;flex-direction:column;gap:10px">
          <b>${t('push_copy_h')}</b><ol style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:4px">${t('push_steps')}</ol>
          <textarea class="in mono" readonly rows="6" style="height:auto;padding:10px;font-size:12px">${esc(pem)}</textarea>
          <div><button class="btn pri" id="pc">${t('push_copy')}</button></div><p style="margin:0;font-size:13px">${t('push_once')}</p></div>`;
        document.getElementById('pc').onclick = () => UI.copy(pem, t('push_copied'));
      } catch (e) { UI.toast(e.message); }
    };
  }
  // ---------- фото й відео: Cloudinary (адмін) ----------
  async function loadMediaCfg() {
    const box = document.getElementById('mdb'); if (!box) return;
    let d; try { d = await web('media_status'); } catch (e) { box.innerHTML = `<div class="err">${esc(e.message)}</div>`; return; }
    box.innerHTML = `<div class="kv"><span>${t('md_files')}</span><span style="color:var(--ink)">${d.files} · ${d.mb} МБ</span>
        <span>${t('md_todel')}</span><span style="color:var(--ink)">${d.to_delete}</span><span>${t('md_del30')}</span><span style="color:var(--ink)">${d.deleted_30d}</span>
        ${d.last_error ? `<span>${t('push_lasterr')}</span><span style="color:var(--er)">${esc(d.last_error)}</span>` : ''}</div>
      <div class="kv"><span>Cloudinary</span><span style="color:var(--ink)">${esc(d.cloud || '')} · ${esc(d.preset || '')} · ${t('md_folder')} ${esc(d.folder)}</span><span>${t('md_keep')}</span><span style="color:var(--ink)">${d.keep_days}</span></div>
      <p style="margin:0;color:var(--mu);font-size:14px">${t('md_lead')}</p>`;

  }
  // ---------- старт ----------
  UI.theme.init();
  window.addEventListener('hashchange', () => { if (S.token) renderShell(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !S.token && L.mode === 'qr' && Date.now() > L.exp) newCode(); });
  S.token ? renderShell() : renderLogin();
})();
