// Зеніт-Авто · CRM · мессенджер (спільне для веб-кабінету й застосунку) · v1.0
// Список чатів, чат (текст, фото/відео, голосові, файли, відповідь, «зробити завданням»), пошук «кому написати», групи, картка людини.
// Хост дає api(action, body) → data, режим 'pc' | 'mobile', lang() і колбеки навігації.
(function () {
  'use strict';
  const TX = {
    uk: {
      chats: 'Чати', write: 'Написати', search_ph: 'Людина, посада, відділ…', search_big: 'Ім’я, посада, відділ, філія або таб. №',
      all: 'Усі', unread: 'Непрочитані', groups: 'Групи', empty_list: 'Чатів ще немає. Натисніть «Написати» і знайдіть колегу.',
      who_write: 'Кому написати?', recent: 'Нещодавні', quick: 'Швидко знайти', by_branch: 'За філіями', boss: 'Мій керівник', team: 'Моя команда',
      people: 'Люди', nobody: 'Нікого не знайдено. Спробуйте інакше: прізвище, посаду або табельний.', in_now: 'Зараз на роботі', all_br: 'Усі філії',
      new_group: 'Нова група', msg_ph: 'Повідомлення…', send: 'Надіслати', today: 'Сьогодні', yesterday: 'Вчора',
      st_in: 'на роботі', st_from: 'з', st_lunch: 'на обіді', st_duty: 'службовий вихід', st_out: 'пішов', st_at: 'о', st_off: 'вихідний',
      st_notyet: 'ще не прийшов', st_none: 'не відмітився', till: 'до', voice: 'Голосове', photo: 'Фото / відео', file: 'Файл', deleted: 'Повідомлення видалено',
      edited: 'змінено', reply: 'Відповісти', copy: 'Копіювати', edit: 'Редагувати', del: 'Видалити', del_q: 'Видалити повідомлення для всіх?',
      to_task: 'Зробити завданням', task_made: 'Завдання створено', open_task: 'Відкрити', members: 'Учасники', n_members: 'учасників',
      mute: 'Вимкнути сповіщення', unmute: 'Увімкнути сповіщення', leave: 'Вийти з групи', leave_q: 'Вийти з групи?', manage: 'Керувати групою',
      about: 'Чим займається', about_ph: 'Наприклад: зарплата, відпускні', about_none: 'не вказано', save: 'Зберегти', cancel: 'Скасувати', saved: 'Збережено',
      bossl: 'Керівник', tab: 'Таб. №', files: 'Файли й фото', tasks: 'Спільні завдання', no_app: 'Ще не встановив застосунок — побачить повідомлення пізніше',
      g_title: 'Назва групи', g_add_now: 'Додати одразу', g_branch: 'Уся філія', g_team: 'Моя команда', g_find: 'Знайти співробітника', g_create: 'Створити групу',
      g_save: 'Зберегти зміни', g_rule: 'Групи створюють керівники й адміністратори. Особистий чат — будь-хто.', g_people: 'осіб', remove: 'Прибрати', owner: 'власник', g_admin: 'адмін',
      tt_type: 'Вид завдання', tt_title: 'Назва завдання', tt_exec: 'Кому доручити', tt_kind: 'Що саме', tt_from: 'До завдання додасться текст повідомлення і посилання на чат',
      t_it: 'Заявка IT', t_aho: 'Заявка АГЧ', t_car: 'Ремонт машини', t_dev: 'Доробка 1С / сайту', t_order: 'Доручення', k_bug: 'Помилка', k_improve: 'Доробка', k_feature: 'Нова функція',
      create: 'Створити завдання', rec: 'Запис…', rec_err: 'Немає доступу до мікрофона', up_err: 'Не вдалося завантажити', wait_up: 'Зачекайте, файли завантажуються',
      more: 'Показати раніші', new_msgs: 'Нові повідомлення', copied: 'Скопійовано', keys: '↑ ↓ — вибір · Enter — відкрити чат · Esc — закрити',
      group: 'Група', you: 'Ви', attach: 'Прикріпити', mic: 'Записати голосове', back: 'Назад', close: 'Закрити', info: 'Про чат', loading: 'Завантаження…',
      pick_chat: 'Оберіть чат ліворуч або натисніть «Написати».', write_to: 'Написати', search_in: 'Пошук у чаті', none_in: 'Нічого не знайдено'
    },
    ru: {
      chats: 'Чаты', write: 'Написать', search_ph: 'Человек, должность, отдел…', search_big: 'Имя, должность, отдел, филиал или таб. №',
      all: 'Все', unread: 'Непрочитанные', groups: 'Группы', empty_list: 'Чатов пока нет. Нажмите «Написать» и найдите коллегу.',
      who_write: 'Кому написать?', recent: 'Недавние', quick: 'Быстро найти', by_branch: 'По филиалам', boss: 'Мой руководитель', team: 'Моя команда',
      people: 'Люди', nobody: 'Никого не нашли. Попробуйте иначе: фамилию, должность или табельный.', in_now: 'Сейчас на работе', all_br: 'Все филиалы',
      new_group: 'Новая группа', msg_ph: 'Сообщение…', send: 'Отправить', today: 'Сегодня', yesterday: 'Вчера',
      st_in: 'на работе', st_from: 'с', st_lunch: 'на обеде', st_duty: 'служебный выход', st_out: 'ушёл', st_at: 'в', st_off: 'выходной',
      st_notyet: 'ещё не пришёл', st_none: 'не отметился', till: 'до', voice: 'Голосовое', photo: 'Фото / видео', file: 'Файл', deleted: 'Сообщение удалено',
      edited: 'изменено', reply: 'Ответить', copy: 'Копировать', edit: 'Редактировать', del: 'Удалить', del_q: 'Удалить сообщение для всех?',
      to_task: 'Сделать задачей', task_made: 'Задача создана', open_task: 'Открыть', members: 'Участники', n_members: 'участников',
      mute: 'Выключить уведомления', unmute: 'Включить уведомления', leave: 'Выйти из группы', leave_q: 'Выйти из группы?', manage: 'Управлять группой',
      about: 'Чем занимается', about_ph: 'Например: зарплата, отпускные', about_none: 'не указано', save: 'Сохранить', cancel: 'Отмена', saved: 'Сохранено',
      bossl: 'Руководитель', tab: 'Таб. №', files: 'Файлы и фото', tasks: 'Общие задачи', no_app: 'Ещё не установил приложение — увидит сообщение позже',
      g_title: 'Название группы', g_add_now: 'Добавить сразу', g_branch: 'Весь филиал', g_team: 'Моя команда', g_find: 'Найти сотрудника', g_create: 'Создать группу',
      g_save: 'Сохранить изменения', g_rule: 'Группы создают руководители и администраторы. Личный чат — любой.', g_people: 'чел.', remove: 'Убрать', owner: 'владелец', g_admin: 'админ',
      tt_type: 'Вид задачи', tt_title: 'Название задачи', tt_exec: 'Кому поручить', tt_kind: 'Что именно', tt_from: 'К задаче добавится текст сообщения и ссылка на чат',
      t_it: 'Заявка IT', t_aho: 'Заявка АХО', t_car: 'Ремонт машины', t_dev: 'Доработка 1С / сайта', t_order: 'Поручение', k_bug: 'Ошибка', k_improve: 'Доработка', k_feature: 'Новая функция',
      create: 'Создать задачу', rec: 'Запись…', rec_err: 'Нет доступа к микрофону', up_err: 'Не удалось загрузить', wait_up: 'Подождите, файлы загружаются',
      more: 'Показать ранние', new_msgs: 'Новые сообщения', copied: 'Скопировано', keys: '↑ ↓ — выбор · Enter — открыть чат · Esc — закрыть',
      group: 'Группа', you: 'Вы', attach: 'Прикрепить', mic: 'Записать голосовое', back: 'Назад', close: 'Закрыть', info: 'О чате', loading: 'Загрузка…',
      pick_chat: 'Выберите чат слева или нажмите «Написать».', write_to: 'Написать', search_in: 'Поиск в чате', none_in: 'Ничего не найдено'
    }
  };
  let LANG = () => 'uk';
  const t = k => (TX[LANG()] || TX.uk)[k] || TX.uk[k] || k;
  const ru = () => LANG() === 'ru';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const nm = p => p ? ((ru() && p.name_ru) || p.name || '') : '';
  const pos = p => p ? ((ru() && p.pos_ru) || p.pos || '') : '';
  const br = p => p ? ((ru() && p.branch_ru) || p.branch || '') : '';
  const short = p => { const a = nm(p).split(/\s+/); return a[0] + (a[1] ? ' ' + a[1] : ''); };
  const COLORS = ['#BE185D', '#0369A1', '#4D7C0F', '#6D28D9', '#0F766E', '#9A3412', '#2350B8', '#5B36B8', '#A16207', '#155E75'];
  const ini = s => (String(s || '?').split(/\s+/).slice(0, 2).map(x => x[0] || '').join('') || '?').toUpperCase();
  const av = (id, name, size, group) => `<span class="zch-av${group ? ' g' : ''}" style="${size ? `width:${size}px;height:${size}px;font-size:${Math.round(size / 3.2)}px;` : ''}${group ? '' : `background:${COLORS[(id || 0) % COLORS.length]}`}">${group ? IC('users', Math.round((size || 44) / 2)) : esc(ini(name))}</span>`;

  const PATHS = {
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>', clip: '<path d="M21.4 11.1l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', back: '<path d="M15 18l-6-6 6-6"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>', more: '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6 6 0 0 1 3.5 5.5"/>', chev: '<path d="M9 6l6 6-6 6"/>',
    task: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-6"/>', bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    muted: '<path d="M11 5 6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6"/>', reply: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 5 5v6"/>', copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>', check: '<path d="M5 12l5 5L20 7"/>',
    dcheck: '<path d="m2 13 4 4 8-9M10 16l1 1 8-9"/>', file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>', down: '<path d="M12 3v12M6 11l6 6 6-6M4 21h16"/>',
    building: '<path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/>', play: '<path d="M7 4v16l13-8z" fill="currentColor"/>',
    pause: '<path d="M7 4h4v16H7zM13 4h4v16h-4z" fill="currentColor"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>', logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'
  };
  const IC = (n, s) => `<svg viewBox="0 0 24 24" width="${s || 20}" height="${s || 20}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">${PATHS[n] || ''}</svg>`;

  // ---------- стилі ----------
  const css = document.createElement('style');
  css.textContent = `
.zch-ov [hidden],.zch-chat [hidden],.zch-pp [hidden]{display:none!important}
.zch-av{width:44px;height:44px;border-radius:50%;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;flex:none;position:relative}
.zch-av.g{border-radius:12px;background:var(--or-soft);color:var(--or-ink)}
.zch-dot{position:absolute;right:-1px;bottom:-1px;width:12px;height:12px;border-radius:50%;background:#22A04B;border:2px solid var(--card)}
.zch-cnt{background:var(--or);color:#1B1B1B;border-radius:999px;min-width:20px;padding:0 6px;line-height:20px;text-align:center;font-size:11.5px;font-weight:800;display:inline-block}
.zch-row{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:10px;align-items:center;padding:10px 12px;border-radius:12px;text-decoration:none;color:var(--ink);background:none;border:0;width:100%;text-align:left;font:inherit;cursor:pointer}
.zch-row:hover{background:var(--bg)}.zch-row.on{background:var(--or-soft)}
.zch-row b{font-size:15px;display:flex;align-items:center;gap:6px;min-width:0}.zch-row b span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.zch-sub{font-size:13px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}
.zch-r{display:flex;flex-direction:column;align-items:flex-end;gap:4px;font-size:12px;color:var(--mu)}
.zch-chips{display:flex;gap:6px;flex-wrap:wrap}.zch-chip{height:34px;padding:0 12px;border-radius:999px;border:1px solid var(--bd);background:var(--card);color:var(--ink);font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.zch-chip.on{background:var(--ink);color:var(--card);border-color:var(--ink)}
.zch-srch{display:flex;align-items:center;gap:8px;height:42px;padding:0 12px;background:var(--bg);border:1px solid var(--bd);border-radius:12px;color:var(--mu)}
.zch-srch input{border:0;outline:0;background:none;font:inherit;font-size:15px;flex:1;min-width:0;color:var(--ink)}
.zch-srch kbd{font:inherit;font-size:11.5px;border:1px solid var(--bd);border-radius:6px;padding:1px 6px;background:var(--card)}
.zch-h2{margin:6px 0 2px;font-size:12px;font-weight:800;color:var(--mu);text-transform:uppercase;letter-spacing:.05em}
.zch-st{font-size:12.5px}.zch-st.s-in{color:var(--ok)}.zch-st.s-away{color:var(--wa)}.zch-st.s-off{color:var(--mu)}
.zch-mk{background:var(--or-soft);color:inherit;border-radius:3px}
.zch-wbtn{width:44px;height:44px;border-radius:12px;border:1px solid var(--bd);background:var(--card);color:var(--ink);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex:none}
.zch-wbtn.pri{background:var(--or);border-color:var(--or);color:#1B1B1B}
.zch-box{background:var(--card);border:1px solid var(--bd);border-radius:16px;overflow:hidden;display:flex;flex-direction:column}
.zch-box>*+*{border-top:1px solid var(--bd)}
.zch-recent{display:grid;grid-template-columns:repeat(auto-fill,minmax(72px,1fr));gap:6px}
.zch-recent button{display:flex;flex-direction:column;align-items:center;gap:5px;font:inherit;font-size:12px;background:none;border:0;color:var(--ink);cursor:pointer;padding:4px 0;text-align:center}
/* чат */
.zch-chat{display:flex;flex-direction:column;min-height:0;min-width:0;height:100%;background:var(--bg)}
.zch-hd{display:flex;align-items:center;gap:10px;padding:10px 14px;background:var(--card);border-bottom:1px solid var(--bd);flex:none}
.zch-hd .tt{flex:1;min-width:0;display:flex;flex-direction:column;cursor:pointer}.zch-hd .tt b{font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.zch-ib{width:40px;height:40px;border:0;background:none;color:var(--ink);display:inline-flex;align-items:center;justify-content:center;border-radius:10px;cursor:pointer;flex:none}.zch-ib:hover{background:var(--bg)}
.zch-feed{flex:1;overflow-y:auto;padding:14px 16px;display:flex;flex-direction:column;gap:6px;min-height:0}
.zch-day{align-self:center;font-size:12px;color:var(--mu);background:var(--bd);border-radius:999px;padding:3px 10px;margin:8px 0 4px}
.zch-m{display:flex;gap:8px;align-items:flex-end;max-width:min(560px,86%);position:relative}
.zch-m.me{align-self:flex-end;flex-direction:row-reverse}
.zch-m .zch-av{width:30px;height:30px;font-size:11px}.zch-m .sp{width:30px;flex:none}
.zch-b{background:var(--card);border:1px solid var(--bd);border-radius:16px 16px 16px 4px;padding:7px 11px;display:flex;flex-direction:column;gap:4px;min-width:0;font-size:15px;line-height:1.38}
.zch-m.me .zch-b{background:var(--or-soft);border-color:transparent;border-radius:16px 16px 4px 16px}
.zch-b .nm{font-size:13px;font-weight:700}
.zch-b .tx{white-space:pre-wrap;overflow-wrap:anywhere}.zch-b .tx a{color:var(--link)}
.zch-b .tm{font-size:11px;color:var(--mu);align-self:flex-end;display:flex;align-items:center;gap:3px;white-space:nowrap}
.zch-b .tm .rd{color:var(--link)}
.zch-b .del{font-style:italic;color:var(--mu)}
.zch-q{border-left:3px solid var(--or);background:rgba(0,0,0,.04);border-radius:6px;padding:4px 8px;font-size:13px;color:var(--mu);cursor:pointer;max-height:3.2em;overflow:hidden}
.zch-q b{color:var(--ink);font-size:12.5px;display:block}
.zch-mg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;max-width:300px}.zch-mg.one{grid-template-columns:1fr}
.zch-mg button{border:0;padding:0;border-radius:10px;overflow:hidden;cursor:pointer;background:var(--bd);position:relative;aspect-ratio:1}.zch-mg.one button{aspect-ratio:auto;max-height:320px}
.zch-mg img{width:100%;height:100%;object-fit:cover;display:block}.zch-mg .pl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;background:rgba(0,0,0,.25)}
.zch-fl{display:flex;align-items:center;gap:10px;padding:6px 4px;text-decoration:none;color:var(--ink);min-width:220px}
.zch-fl .ex{width:38px;height:46px;border-radius:8px;background:var(--bg);display:flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:800;color:var(--link);flex:none;text-transform:uppercase}
.zch-fl b{font-size:14px;overflow-wrap:anywhere}.zch-fl span{font-size:12px;color:var(--mu)}
.zch-vo{display:flex;align-items:center;gap:10px;min-width:220px}
.zch-vo .pb{width:36px;height:36px;border-radius:50%;border:0;background:var(--or);color:#1B1B1B;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none}
.zch-vo .wv{flex:1;height:26px;display:flex;align-items:center;gap:2px}.zch-vo .wv i{flex:1;max-width:4px;border-radius:2px;background:var(--mu);opacity:.45}.zch-vo .wv i.p{background:var(--or);opacity:1}
.zch-vo span{font-size:12px;color:var(--mu);min-width:32px}
.zch-sys{align-self:center;text-align:center;font-size:13px;color:var(--mu);background:var(--card);border:1px dashed var(--bd);border-radius:12px;padding:6px 12px;max-width:90%}
.zch-sys a{color:var(--or-ink);font-weight:600}
.zch-act{opacity:0;transition:opacity .1s;align-self:center}.zch-m:hover .zch-act,.zch-m:focus-within .zch-act{opacity:1}
.zch-menu{position:fixed;z-index:300;background:var(--card);border:1px solid var(--bd);border-radius:14px;box-shadow:0 12px 36px rgba(0,0,0,.18);padding:6px;display:flex;flex-direction:column;min-width:210px}
.zch-menu button{display:flex;align-items:center;gap:10px;height:40px;padding:0 12px;border:0;background:none;border-radius:10px;font:inherit;font-size:14.5px;color:var(--ink);cursor:pointer;text-align:left}
.zch-menu button:hover{background:var(--bg)}.zch-menu button.dn{color:var(--er)}
.zch-cmp{display:flex;flex-direction:column;gap:6px;padding:8px 12px calc(10px + env(safe-area-inset-bottom));background:var(--card);border-top:1px solid var(--bd);flex:none}
.zch-cmp .row{display:flex;align-items:flex-end;gap:8px}
.zch-cmp textarea{flex:1;min-height:44px;max-height:160px;resize:none;box-sizing:border-box;padding:11px 14px;border:1px solid var(--bd);border-radius:22px;background:var(--bg);font:inherit;font-size:15px;color:var(--ink);outline:0;line-height:1.35}
.zch-cmp textarea:focus{border-color:var(--or)}
.zch-cmp .rb{width:44px;height:44px;border-radius:50%;border:0;background:var(--or);color:#1B1B1B;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none}
.zch-cmp .ab{width:44px;height:44px;border-radius:12px;border:1px solid var(--bd);background:var(--card);color:var(--ink);display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none;position:relative;overflow:hidden}
.zch-cmp .ab input{position:absolute;inset:0;opacity:0;cursor:pointer}
.zch-pend{display:flex;gap:6px;flex-wrap:wrap}.zch-pend .it{position:relative;width:64px;height:64px;border-radius:10px;overflow:hidden;background:var(--bg);border:1px solid var(--bd);display:flex;align-items:center;justify-content:center;font-size:10px;text-align:center;padding:2px;color:var(--mu)}
.zch-pend .it img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0}.zch-pend .it .pr{position:absolute;left:4px;right:4px;bottom:4px;height:4px;border-radius:2px;background:rgba(255,255,255,.6);overflow:hidden}.zch-pend .it .pr i{display:block;height:100%;background:var(--or)}
.zch-pend .it .x{position:absolute;top:2px;right:2px;width:20px;height:20px;border-radius:50%;border:0;background:rgba(0,0,0,.6);color:#fff;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}
.zch-pend .it.er{background:var(--er-bg);color:var(--er)}
.zch-rep{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mu);border-left:3px solid var(--or);padding:2px 8px}.zch-rep span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.zch-recb{display:flex;align-items:center;gap:10px;height:44px}.zch-recb .rd{width:10px;height:10px;border-radius:50%;background:var(--er);animation:zchb 1s infinite}.zch-recb b{flex:1;font-variant-numeric:tabular-nums}
@keyframes zchb{50%{opacity:.2}}
/* оверлеї */
.zch-ov{position:fixed;inset:0;z-index:250;background:rgba(17,19,24,.45);display:flex;justify-content:center;align-items:flex-start;padding:60px 16px 16px}
.zch-dlg{width:min(760px,100%);max-height:calc(100vh - 80px);background:var(--card);border-radius:18px;box-shadow:0 24px 60px rgba(0,0,0,.25);display:flex;flex-direction:column;overflow:hidden;color:var(--ink)}
.zch-dlg.sm{width:min(520px,100%)}
.zch-dlg .zch-dh{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--bd);font-weight:800;font-size:17px}
.zch-dlg .zch-db{padding:14px 16px;display:flex;flex-direction:column;gap:12px;overflow:auto;flex:1}
.zch-dlg .zch-df{display:flex;gap:16px;padding:9px 16px;background:var(--bg);border-top:1px solid var(--bd);font-size:12.5px;color:var(--mu)}
.zch-ov.mob{padding:0;align-items:stretch}.zch-ov.mob .zch-dlg{width:100%;max-height:none;border-radius:0;box-shadow:none}
.zch-ov.mob.sheet{align-items:flex-end}.zch-ov.mob.sheet .zch-dlg{border-radius:20px 20px 0 0;max-height:92vh}
.zch-fin{display:flex;align-items:center;gap:10px;height:48px;padding:0 12px;border:2px solid var(--or);border-radius:14px;background:var(--bg)}
.zch-fin input{flex:1;border:0;outline:0;background:none;font:inherit;font-size:17px;min-width:0;color:var(--ink)}
.zch-fr{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:10px;align-items:center;padding:9px 10px;border-radius:12px;cursor:pointer;border:0;background:none;width:100%;text-align:left;font:inherit;color:var(--ink)}
.zch-fr.sel,.zch-fr:hover{background:var(--or-soft)}
.zch-fr .w{width:40px;height:40px;border-radius:11px;background:var(--or);color:#1B1B1B;display:flex;align-items:center;justify-content:center}
.zch-f{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:700}
.zch-f input,.zch-f select,.zch-f textarea{height:44px;box-sizing:border-box;padding:0 12px;border:1px solid var(--bd);border-radius:12px;background:var(--card);font:inherit;font-size:15px;font-weight:400;color:var(--ink)}
.zch-f textarea{height:auto;min-height:70px;padding:10px 12px;resize:vertical}
.zch-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.zch-opt{display:flex;align-items:center;gap:8px;min-height:46px;padding:0 12px;border-radius:12px;border:1px solid var(--bd);background:var(--card);font:inherit;font-size:14px;font-weight:600;color:var(--ink);cursor:pointer;text-align:left}
.zch-opt.on{border:2px solid var(--or);background:var(--or-soft)}
.zch-btn{height:48px;border-radius:14px;border:0;background:var(--or);color:#1B1B1B;font:inherit;font-size:16px;font-weight:800;cursor:pointer;padding:0 18px}
.zch-btn.zch-sec{background:var(--card);border:1px solid var(--bd);color:var(--ink);font-weight:600;font-size:14.5px;height:42px}
.zch-btn:disabled{opacity:.55;cursor:default}
.zch-err{background:var(--er-bg);color:var(--er);border-radius:12px;padding:9px 12px;font-size:14px}
.zch-ck{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 12px;cursor:pointer}
.zch-ck input{width:22px;height:22px;accent-color:var(--or)}
.zch-sel{display:flex;flex-wrap:wrap;gap:6px}.zch-sel span{display:inline-flex;align-items:center;gap:4px;background:var(--or-soft);border-radius:999px;padding:4px 6px 4px 10px;font-size:13px}
.zch-sel button{border:0;background:none;padding:0;width:20px;height:20px;cursor:pointer;color:var(--ink);display:flex;align-items:center;justify-content:center}
/* картка людини */
.zch-pp{display:flex;flex-direction:column;gap:14px}
.zch-pp .top{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}
.zch-pp .zch-pill{font-size:12.5px;font-weight:700;border-radius:999px;padding:3px 10px;background:var(--bg)}
.zch-pp .zch-pill.s-in{background:var(--ok-bg);color:var(--ok)}.zch-pp .zch-pill.s-away{background:var(--wa-bg);color:var(--wa)}
.zch-kv{display:flex;flex-direction:column;gap:7px;font-size:13.5px;background:var(--bg);border-radius:12px;padding:12px}.zch-kv span{color:var(--mu)}
.zch-kv button{border:0;background:none;color:var(--link);font:inherit;font-size:13px;padding:0;cursor:pointer;margin-left:6px}
.zch-mem{display:flex;flex-direction:column;gap:2px}
.zch-empty{flex:1;display:flex;align-items:center;justify-content:center;color:var(--mu);font-size:15px;padding:30px;text-align:center}
.zch-toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#1B1B1B;color:#fff;padding:10px 16px;border-radius:12px;font-size:14px;z-index:400;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.zch-toast a{color:#F3A26A;margin-left:10px;font-weight:700}
`;
  document.head.appendChild(css);

  // ---------- дрібниці ----------
  const D = s => new Date(s);
  const dayKey = d => d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate();
  const hm = s => D(s).toLocaleTimeString(ru() ? 'ru-RU' : 'uk-UA', { hour: '2-digit', minute: '2-digit' });
  function when(s) {
    if (!s) return ''; const d = D(s), n = new Date();
    if (dayKey(d) === dayKey(n)) return hm(s);
    const y = new Date(n); y.setDate(n.getDate() - 1); if (dayKey(d) === dayKey(y)) return t('yesterday').toLowerCase();
    if (n - d < 6 * 864e5) return d.toLocaleDateString(ru() ? 'ru-RU' : 'uk-UA', { weekday: 'short' });
    return d.toLocaleDateString(ru() ? 'ru-RU' : 'uk-UA', { day: '2-digit', month: '2-digit' });
  }
  function dayLabel(s) {
    const d = D(s), n = new Date(); if (dayKey(d) === dayKey(n)) return t('today');
    const y = new Date(n); y.setDate(n.getDate() - 1); if (dayKey(d) === dayKey(y)) return t('yesterday');
    return d.toLocaleDateString(ru() ? 'ru-RU' : 'uk-UA', { day: 'numeric', month: 'long', year: d.getFullYear() === n.getFullYear() ? undefined : 'numeric' });
  }
  // статус «де зараз»: [текст, клас]
  function status(n) {
    if (!n) return ['', 'off'];
    switch (n.state) {
      case 'in': return [t('st_in') + (n.arrival ? ' ' + t('st_from') + ' ' + n.arrival : ''), 'in'];
      case 'lunch': return [t('st_lunch'), 'in'];
      case 'duty': return [t('st_duty'), 'in'];
      case 'out': return [t('st_out') + (n.last_at ? ' ' + t('st_at') + ' ' + n.last_at : ''), 'off'];
      case 'away': return [(n.away_txt || '') + (n.till ? ' ' + t('till') + ' ' + n.till : ''), 'away'];
      case 'off': return [t('st_off'), 'off'];
      case 'notyet': return [t('st_notyet'), 'off'];
      case 'none': return [t('st_none'), 'off'];
      default: return ['', 'off'];
    }
  }
  const isIn = n => n && ['in', 'lunch', 'duty'].includes(n.state);
  const linkify = s => esc(s).replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
  function mark(text, q) {
    const s = esc(text); if (!q) return s;
    const toks = q.toLowerCase().split(/\s+/).filter(x => x.length > 1).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!toks.length) return s;
    return s.replace(new RegExp('(^|[\\s«"(\\-])(' + toks.join('|') + ')', 'gi'), '$1<mark class="zch-mk">$2</mark>');
  }
  function toast(msg, link) {
    const el = document.createElement('div'); el.className = 'zch-toast'; el.innerHTML = esc(msg) + (link ? `<a href="${esc(link.href)}">${esc(link.text)}</a>` : '');
    document.body.appendChild(el); setTimeout(() => el.remove(), link ? 6000 : 2600);
    const a = el.querySelector('a'); if (a && link.onclick) a.onclick = e => { e.preventDefault(); el.remove(); link.onclick(); };
  }
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
  function ov(opts) {
    const o = document.createElement('div'); o.className = 'zch-ov' + (opts.mobile ? ' mob' : '') + (opts.sheet ? ' sheet' : '');
    o.innerHTML = `<div class="zch-dlg${opts.small ? ' sm' : ''}" role="dialog" aria-label="${esc(opts.title || '')}">${opts.head === false ? '' : `<div class="zch-dh">${opts.mobile && !opts.sheet ? `<button class="zch-ib" data-x aria-label="${t('back')}">${IC('back', 22)}</button>` : ''}<span style="flex:1">${esc(opts.title || '')}</span>${!opts.mobile || opts.sheet ? `<button class="zch-ib" data-x aria-label="${t('close')}">${IC('x', 20)}</button>` : ''}</div>`}<div class="zch-db">${opts.html || ''}</div>${opts.foot ? `<div class="zch-df">${opts.foot}</div>` : ''}</div>`;
    document.body.appendChild(o);
    const close = () => { o.remove(); document.removeEventListener('keydown', key); if (opts.onClose) opts.onClose(); };
    const key = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', key);
    o.addEventListener('mousedown', e => { if (e.target === o) close(); });
    o.querySelectorAll('[data-x]').forEach(b => b.onclick = close);
    return { el: o, body: o.querySelector('.zch-db'), close };
  }
  function menu(anchor, items) {
    document.querySelectorAll('.zch-menu').forEach(x => x.remove());
    const m = document.createElement('div'); m.className = 'zch-menu';
    m.innerHTML = items.filter(Boolean).map((it, i) => `<button type="button" data-i="${i}" class="${it.danger ? 'dn' : ''}">${IC(it.icon, 18)}${esc(it.label)}</button>`).join('');
    document.body.appendChild(m);
    const list = items.filter(Boolean);
    const r = anchor.getBoundingClientRect(); const w = m.offsetWidth, h = m.offsetHeight;
    m.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.right - w)) + 'px';
    m.style.top = (r.bottom + h + 8 > window.innerHeight ? Math.max(8, r.top - h - 4) : r.bottom + 4) + 'px';
    m.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { m.remove(); list[+b.dataset.i].run(); });
    setTimeout(() => document.addEventListener('mousedown', function f(e) { if (!m.contains(e.target)) { m.remove(); document.removeEventListener('mousedown', f); } }), 0);
  }

  // ---------- завантаження файлів ----------
  async function uploadAny(api, file, kind, onp) {
    const c = await ZAMedia.cfg((a, b) => api(a, b));
    if (!c || !c.on) throw new Error(ZAMedia.t('off'));
    if (kind === 'voice') {
      const r = await ZAMedia.upload(file, c, 'video', onp);
      const m = (await api('media_register', { public_id: r.public_id, resource_type: r.resource_type, format: r.format, bytes: r.bytes, duration: r.duration, secure_url: r.secure_url })).media;
      return { id: m.id };
    }
    const isI = /^image\//.test(file.type), isV = /^video\//.test(file.type);
    if (isI || isV) {
      const f = isI ? await ZAMedia.shrink(file) : file;
      if (f.size > c.max_mb * 1048576) throw new Error(ZAMedia.t('too_big', c.max_mb));
      if (isV && (await ZAMedia.videoLen(f)) > c.max_video_sec + 1) throw new Error(ZAMedia.t('too_long', c.max_video_sec));
      const r = await ZAMedia.upload(f, c, isV ? 'video' : 'image', onp);
      const m = (await api('media_register', { public_id: r.public_id, resource_type: r.resource_type, format: r.format, bytes: r.bytes,
        width: r.width, height: r.height, duration: r.duration, secure_url: r.secure_url })).media;
      return { id: m.id, thumb: m.thumb };
    }
    // документ → raw, з розширенням у назві, щоб завантажувався як файл
    const max = Math.min(c.max_mb, 25);
    if (file.size > max * 1048576) throw new Error(ZAMedia.t('too_big', max));
    const ext = (String(file.name || '').match(/\.([A-Za-z0-9]{1,8})$/) || [])[1];
    const r = await new Promise((res, rej) => {
      const fd = new FormData(); fd.append('file', file); fd.append('upload_preset', c.preset);
      fd.append('public_id', c.folder + '/' + uid().replace(/-/g, '') + (ext ? '.' + ext.toLowerCase() : ''));
      const x = new XMLHttpRequest(); x.open('POST', `https://api.cloudinary.com/v1_1/${c.cloud}/raw/upload`);
      x.upload.onprogress = e => { if (e.lengthComputable && onp) onp(e.loaded / e.total); };
      x.onload = () => { let j = null; try { j = JSON.parse(x.responseText); } catch (e) {} if (x.status < 300 && j && j.public_id) res(j); else rej(new Error((j && j.error && j.error.message) || t('up_err'))); };
      x.onerror = () => rej(new Error(t('up_err'))); x.send(fd);
    });
    const d = await api('chat_file_register', { public_id: r.public_id, resource_type: r.resource_type, bytes: r.bytes, secure_url: r.secure_url, name: file.name });
    return { id: d.id, name: file.name };
  }

  // ---------- голосове: програвач ----------
  function voiceHtml(m) {
    const a = (m.media || [])[0]; if (!a) return '';
    const bars = Array.from({ length: 28 }, (_, i) => `<i style="height:${6 + Math.round(Math.abs(Math.sin((a.id || 1) * 7 + i * 1.7)) * 18)}px"></i>`).join('');
    const dur = Math.round(a.duration || 0);
    return `<div class="zch-vo" data-audio="${esc(a.audio || a.orig)}"><button type="button" class="pb" aria-label="${t('voice')}">${IC('play', 16)}</button><div class="wv">${bars}</div><span>${Math.floor(dur / 60)}:${String(dur % 60).padStart(2, '0')}</span></div>`;
  }
  let PLAYING = null;
  function bindVoice(root) {
    root.querySelectorAll('.zch-vo:not([data-b])').forEach(v => {
      v.dataset.b = 1; const btn = v.querySelector('.pb'), bars = v.querySelectorAll('.wv i'), sp = v.querySelector('span'); let au = null;
      btn.onclick = () => {
        if (!au) {
          au = new Audio(v.dataset.audio); au.preload = 'auto';
          au.ontimeupdate = () => { const p = au.duration ? au.currentTime / au.duration : 0; bars.forEach((b, i) => b.classList.toggle('p', i / bars.length < p)); const s = Math.round(au.currentTime); sp.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
          au.onended = () => { btn.innerHTML = IC('play', 16); bars.forEach(b => b.classList.remove('p')); PLAYING = null; };
          au.onerror = () => { btn.innerHTML = IC('play', 16); toast(t('up_err')); };
        }
        if (au.paused) { if (PLAYING && PLAYING !== au) PLAYING.pause(); au.play().catch(() => {}); PLAYING = au; btn.innerHTML = IC('pause', 16); }
        else { au.pause(); btn.innerHTML = IC('play', 16); }
      };
    });
  }

  // ---------- повідомлення ----------
  function msgHtml(m, prev, ctx) {
    const me = m.emp_id === ctx.me;
    let out = '';
    if (!prev || dayKey(D(prev.at)) !== dayKey(D(m.at))) out += `<div class="zch-day">${esc(dayLabel(m.at))}</div>`;
    if (m.kind === 'system') {
      return out + `<div class="zch-sys" data-id="${m.id}">${esc(m.text)}${m.task_id ? ` · <a href="#" data-task="${m.task_id}">№${m.task_id}</a>` : ''}</div>`;
    }
    const who = ctx.members[m.emp_id] || { id: m.emp_id, name: '?' };
    const first = !prev || prev.emp_id !== m.emp_id || prev.kind === 'system' || (D(m.at) - D(prev.at)) > 5 * 60e3 || dayKey(D(prev.at)) !== dayKey(D(m.at));
    const group = ctx.kind === 'group';
    let body = '';
    if (group && !me && first) body += `<span class="nm" style="color:${COLORS[(who.id || 0) % COLORS.length]}">${esc(short(who))}</span>`;
    if (m.deleted) body += `<span class="del">${t('deleted')}</span>`;
    else {
      if (m.reply) body += `<div class="zch-q" data-goto="${m.reply.id}"><b>${esc(m.reply.who || '')}</b>${esc(m.reply.deleted ? t('deleted') : (m.reply.text || (m.reply.kind === 'voice' ? t('voice') : m.reply.kind === 'file' ? t('file') : t('photo'))))}</div>`;
      if (m.kind === 'media') {
        const md = m.media || [];
        body += `<div class="zch-mg${md.length === 1 ? ' one' : ''}">${md.map((x, i) => `<button type="button" data-mv="${i}"><img src="${esc(md.length === 1 && x.type === 'image' ? x.view : x.thumb)}" alt="" loading="lazy">${x.type === 'video' ? `<span class="pl">${IC('play', 30)}</span>` : ''}</button>`).join('')}</div>`;
      }
      if (m.kind === 'voice') body += voiceHtml(m);
      if (m.kind === 'file') body += (m.media || []).map(x => { const ext = (String(x.name || '').match(/\.([A-Za-z0-9]{1,6})$/) || [])[1] || 'file';
        return `<a class="zch-fl" href="${esc(x.orig)}" target="_blank" rel="noopener" download="${esc(x.name || '')}"><span class="ex">${esc(ext)}</span><span style="display:flex;flex-direction:column;gap:2px;min-width:0"><b>${esc(x.name || t('file'))}</b><span>${x.bytes ? Math.max(1, Math.round(x.bytes / 1024)) + ' КБ' : ''}</span></span>${IC('down', 18)}</a>`; }).join('');
      if (m.text) body += `<span class="tx">${linkify(m.text)}</span>`;
      if (m.task) body += `<a href="#" data-task="${m.task.id}" style="font-size:12.5px;color:var(--or-ink);font-weight:600;display:flex;align-items:center;gap:4px;text-decoration:none">${IC('task', 14)}№${m.task.id} ${esc(m.task.title)}</a>`;
    }
    const tick = me ? (m.id <= ctx.readMin ? `<span class="rd">${IC('dcheck', 15)}</span>` : m.id <= ctx.readMax ? IC('dcheck', 15) : IC('check', 13)) : '';
    body += `<span class="tm">${m.edited && !m.deleted ? t('edited') + ' · ' : ''}${hm(m.at)}${tick}</span>`;
    const avh = !me && group ? (first ? av(who.id, nm(who), 30) : '<span class="sp"></span>') : '';
    return out + `<div class="zch-m${me ? ' me' : ''}" data-id="${m.id}">${avh}<div class="zch-b">${body}</div>${m.deleted ? '' : `<button type="button" class="zch-ib zch-act" data-more="${m.id}" aria-label="…">${IC('more', 18)}</button>`}</div>`;
  }

  // ---------- список чатів ----------
  function listView(el, api, opts) {
    const S = { filter: 'all', items: [], q: '', active: opts.active || null, can_group: false };
    el.innerHTML = `<div style="display:flex;flex-direction:column;gap:10px;padding:${opts.mobile ? '14px 14px 6px' : '16px 14px 10px'}">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">${opts.mobile ? `<h1 style="margin:0;font-size:24px;font-weight:800">${t('chats')}</h1>` : `<h1 style="margin:0;font-size:22px;font-weight:800">${t('chats')}</h1>`}
          ${opts.mobile ? `<button type="button" class="zch-wbtn pri" data-new aria-label="${t('write')}" style="border-radius:50%">${IC('plus', 22)}</button>` : `<button type="button" class="zch-btn" data-new style="height:40px;font-size:14.5px;display:flex;align-items:center;gap:6px">${IC('plus', 16)}${t('write')}</button>`}</div>
        <button type="button" class="zch-srch" data-new style="cursor:pointer;text-align:left;font:inherit">${IC('search', 17)}<span style="flex:1;font-size:14.5px">${t('search_ph')}</span>${opts.mobile ? '' : '<kbd>Ctrl K</kbd>'}</button>
        <div class="zch-chips" data-f>${['all', 'unread', 'groups'].map(f => `<button type="button" class="zch-chip${f === 'all' ? ' on' : ''}" data-fl="${f}">${t(f)}</button>`).join('')}</div>
      </div><div data-l style="padding:0 8px 12px;display:flex;flex-direction:column;gap:2px;overflow:auto;flex:1;min-height:0"></div>`;
    el.style.display = 'flex'; el.style.flexDirection = 'column'; el.style.minHeight = '0';
    const L = el.querySelector('[data-l]');
    el.querySelectorAll('[data-new]').forEach(b => b.onclick = () => opts.onFind());
    el.querySelectorAll('[data-fl]').forEach(b => b.onclick = () => { S.filter = b.dataset.fl; el.querySelectorAll('[data-fl]').forEach(x => x.classList.toggle('on', x === b)); load(); });
    function row(c) {
      const l = c.last; const peer = c.peer;
      let sub = '';
      if (l) {
        const what = l.deleted ? t('deleted') : (l.text || (l.kind === 'voice' ? t('voice') : l.kind === 'file' ? t('file') : l.kind === 'media' ? t('photo') : ''));
        sub = l.kind === 'system' ? what : ((l.emp_id === opts.me ? t('you') + ': ' : (c.kind === 'group' && l.who ? l.who + ': ' : '')) + what);
      }
      return `<button type="button" class="zch-row${S.active === c.id ? ' on' : ''}" data-c="${c.id}">${c.kind === 'group' ? av(0, '', 44, true) : av(peer && peer.id, nm(peer) || c.title, 44)}
        <span style="min-width:0;display:flex;flex-direction:column;gap:2px"><b><span>${esc(c.kind === 'group' ? c.title : nm(peer) || c.title)}</span>${c.muted ? `<span style="color:var(--mu);display:flex">${IC('muted', 14)}</span>` : ''}</b><span class="zch-sub">${esc(sub)}</span></span>
        <span class="zch-r"><span>${l ? esc(when(l.at)) : ''}</span>${c.unread ? `<span class="zch-cnt" style="${c.muted ? 'background:var(--bd);color:var(--ink)' : ''}">${c.unread > 99 ? '99+' : c.unread}</span>` : (l && l.emp_id === opts.me && c.last_mine_read ? `<span style="color:var(--link)">${IC('dcheck', 16)}</span>` : '<span></span>')}</span></button>`;
    }
    function draw() {
      L.innerHTML = S.items.length ? S.items.map(row).join('') : `<div class="zch-empty" style="font-size:14px">${t('empty_list')}</div>`;
      L.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { S.active = +b.dataset.c; draw(); opts.onOpen(S.active); });
    }
    async function load() {
      try { const d = await api('chat_list', { filter: S.filter }); S.items = d.items || []; S.can_group = d.can_group; draw(); }
      catch (e) { L.innerHTML = `<div class="zch-err">${esc(e.message)}</div>`; }
    }
    load();
    return { reload: load, setActive: id => { S.active = id; draw(); }, canGroup: () => S.can_group };
  }

  // ---------- пошук «кому написати» ----------
  function finder(api, opts) {
    const mob = !!opts.mobile;
    const o = ov({ title: t('who_write'), mobile: mob, foot: mob ? '' : esc(t('keys')),
      html: `<label class="zch-fin">${IC('search', 20)}<input data-q placeholder="${esc(t('search_big'))}" autocomplete="off" enterkeyhint="search"></label>
        <div class="zch-chips" data-flt hidden></div><div data-res style="display:flex;flex-direction:column;gap:8px"></div>` });
    o.el.querySelector('.zch-dlg').style.minHeight = mob ? '' : '440px';
    const q = o.body.querySelector('[data-q]'), res = o.body.querySelector('[data-res]'), flt = o.body.querySelector('[data-flt]');
    const S = { dir: null, preset: '', branch: null, in_only: false, sel: 0, rows: [], seq: 0 };
    const pick = r => { o.close(); if (r.kind === 'emp') opts.onPerson(r.p); else if (r.kind === 'group') opts.onGroup(r.id); else if (r.kind === 'new') opts.onNewGroup(); };
    function drawFilters() {
      if (!S.dir) return;
      flt.hidden = !(q.value.trim() || S.preset || S.branch);
      flt.innerHTML = `<button type="button" class="zch-chip${!S.branch ? ' on' : ''}" data-b="">${t('all_br')}</button>` + (S.dir.branches || []).map(b => `<button type="button" class="zch-chip${S.branch === b.id ? ' on' : ''}" data-b="${b.id}">${esc(ru() ? b.name_ru || b.name : b.name)}</button>`).join('')
        + `<button type="button" class="zch-chip${S.in_only ? ' on' : ''}" data-in>${t('in_now')}</button>`;
      flt.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { S.branch = b.dataset.b ? +b.dataset.b : null; search(); });
      flt.querySelector('[data-in]').onclick = () => { S.in_only = !S.in_only; search(); };
    }
    function personRow(p, i, qq) {
      const [st, cls] = status(p.now);
      return `<div class="zch-fr${i === S.sel ? ' sel' : ''}" data-r="${i}" role="button" tabindex="-1"><span style="position:relative;display:inline-flex">${av(p.id, nm(p), 44)}${isIn(p.now) ? '<i class="zch-dot"></i>' : ''}</span>
        <span style="min-width:0;display:flex;flex-direction:column;gap:2px"><b style="font-size:15px">${mark(nm(p), qq)}</b><span class="zch-sub" style="white-space:normal">${mark(pos(p), qq)}${p.about ? ' · ' + mark(p.about, qq) : ''}</span>
        <span class="zch-st s-${cls}">${esc(br(p))}${st ? ' · ' + esc(st) : ''}</span></span>
        <span class="w" aria-hidden="true">${IC('send', 18)}</span></div>`;
    }
    function bindRows() {
      res.querySelectorAll('[data-r]').forEach(b => { b.onclick = () => pick(S.rows[+b.dataset.r]); b.onmousemove = () => { if (S.sel !== +b.dataset.r) { S.sel = +b.dataset.r; res.querySelectorAll('[data-r]').forEach(x => x.classList.toggle('sel', +x.dataset.r === S.sel)); } }; });
    }
    function drawStart() {
      const d = S.dir; S.rows = [];
      res.innerHTML = `${d.recent && d.recent.length ? `<div class="zch-h2">${t('recent')}</div><div class="zch-recent">${d.recent.map((p, i) => `<button type="button" data-rc="${i}">${av(p.id, nm(p), 52)}<span>${esc(short(p))}</span></button>`).join('')}</div>` : ''}
        <div class="zch-h2">${t('quick')}</div><div class="zch-chips">${(d.quick || []).map((x, i) => `<button type="button" class="zch-chip" data-qk="${i}">${esc(x.label)}</button>`).join('')}
          ${d.boss ? `<button type="button" class="zch-chip" data-ps="boss">${t('boss')}</button>` : ''}${d.team ? `<button type="button" class="zch-chip" data-ps="team">${t('team')}</button>` : ''}</div>
        ${(d.branches || []).length > 1 ? `<div class="zch-h2">${t('by_branch')}</div><div class="zch-box">${d.branches.map(b => `<button type="button" class="zch-row" data-br="${b.id}" style="border-radius:0;grid-template-columns:40px minmax(0,1fr) auto">${`<span class="zch-av g" style="width:40px;height:40px;background:var(--ok-bg);color:var(--ok)">${IC('building', 20)}</span>`}<b>${esc(ru() ? b.name_ru || b.name : b.name)}</b><span class="zch-r" style="flex-direction:row;align-items:center">${b.n}${IC('chev', 16)}</span></button>`).join('')}</div>` : ''}
        ${d.can_group && opts.onNewGroup ? `<button type="button" class="zch-btn zch-sec" data-ng style="display:flex;align-items:center;gap:8px;justify-content:center">${IC('users', 18)}${t('new_group')}</button>` : ''}`;
      res.querySelectorAll('[data-rc]').forEach(b => b.onclick = () => pick({ kind: 'emp', p: d.recent[+b.dataset.rc] }));
      res.querySelectorAll('[data-qk]').forEach(b => b.onclick = () => { q.value = d.quick[+b.dataset.qk].q; S.preset = ''; search(); });
      res.querySelectorAll('[data-ps]').forEach(b => b.onclick = () => { S.preset = b.dataset.ps; search(); });
      res.querySelectorAll('[data-br]').forEach(b => b.onclick = () => { S.branch = +b.dataset.br; search(); });
      const ng = res.querySelector('[data-ng]'); if (ng) ng.onclick = () => pick({ kind: 'new' });
    }
    async function search() {
      const qq = q.value.trim(); drawFilters();
      if (!qq && !S.preset && !S.branch) return drawStart();
      const my = ++S.seq;
      res.style.opacity = '.6';
      try {
        const d = await api('chat_find', { q: qq, preset: S.preset, branch_id: S.branch, in_only: S.in_only });
        if (my !== S.seq) return;
        S.rows = (d.people || []).map(p => ({ kind: 'emp', p })).concat((d.groups || []).map(g => ({ kind: 'group', id: g.id, g })));
        S.sel = 0;
        const np = (d.people || []).length;
        res.innerHTML = (np ? `<div class="zch-h2">${S.preset ? t(S.preset) : t('people')} · ${np}</div><div style="display:flex;flex-direction:column">${d.people.map((p, i) => personRow(p, i, qq)).join('')}</div>` : `<div class="zch-empty" style="padding:20px 10px">${t('nobody')}</div>`)
          + ((d.groups || []).length ? `<div class="zch-h2">${t('groups')}</div><div>${d.groups.map((g, j) => `<div class="zch-fr" data-r="${np + j}" role="button">${av(0, '', 44, true)}<span style="display:flex;flex-direction:column;gap:2px"><b>${mark(g.title, qq)}</b><span class="zch-sub">${g.n} ${t('n_members')}</span></span><span class="w">${IC('send', 18)}</span></div>`).join('')}</div>` : '');
        bindRows();
      } catch (e) { res.innerHTML = `<div class="zch-err">${esc(e.message)}</div>`; }
      finally { if (my === S.seq) res.style.opacity = ''; }
    }
    let tm = null;
    q.oninput = () => { clearTimeout(tm); if (!q.value.trim()) S.preset = ''; tm = setTimeout(search, 220); };
    q.onkeydown = e => {
      if (!S.rows.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); S.sel = (S.sel + (e.key === 'ArrowDown' ? 1 : -1) + S.rows.length) % S.rows.length;
        res.querySelectorAll('[data-r]').forEach(x => x.classList.toggle('sel', +x.dataset.r === S.sel)); const s = res.querySelector(`[data-r="${S.sel}"]`); if (s) s.scrollIntoView({ block: 'nearest' }); }
      if (e.key === 'Enter') { e.preventDefault(); clearTimeout(tm); pick(S.rows[S.sel]); }
    };
    api('chat_find', {}).then(d => { S.dir = d; if (opts.q) { q.value = opts.q; search(); } else drawStart(); }).catch(e => { res.innerHTML = `<div class="zch-err">${esc(e.message)}</div>`; });
    setTimeout(() => q.focus(), 30);
    return o;
  }

  // ---------- група: створити / змінити ----------
  function groupEditor(api, opts) {
    const g = opts.chat; const edit = !!g;
    const sel = new Map();
    const o = ov({ title: edit ? t('manage') : t('new_group'), mobile: opts.mobile, small: true,
      html: `<label class="zch-f">${t('g_title')}<input data-t maxlength="80" value="${esc(edit ? g.title : '')}"></label>
        <div class="zch-f">${t('g_add_now')}<div class="zch-chips" data-pre></div></div>
        ${edit ? `<div class="zch-f">${t('members')}<div class="zch-box" data-mem></div></div>` : ''}
        <div class="zch-sel" data-sel></div>
        <label class="zch-srch">${IC('search', 17)}<input data-q placeholder="${esc(t('g_find'))}" autocomplete="off"></label>
        <div class="zch-box" data-res hidden></div>
        ${edit ? '' : `<p style="margin:0;font-size:13px;color:var(--mu)">${t('g_rule')}</p>`}
        <div class="zch-err" data-err hidden></div>
        <button type="button" class="zch-btn" data-go>${edit ? t('g_save') : t('g_create')}</button>` });
    const B = o.body, pre = { branch: null, team: false }, rm = new Set();
    const err = m => { const e = B.querySelector('[data-err]'); e.textContent = m; e.hidden = !m; };
    function drawSel() {
      const s = B.querySelector('[data-sel]');
      s.innerHTML = Array.from(sel.values()).map(p => `<span>${esc(short(p))}<button type="button" data-un="${p.id}" aria-label="${t('remove')}">${IC('x', 14)}</button></span>`).join('');
      s.querySelectorAll('[data-un]').forEach(b => b.onclick = () => { sel.delete(+b.dataset.un); drawSel(); });
      B.querySelector('[data-go]').textContent = (edit ? t('g_save') : t('g_create')) + (sel.size && !edit ? ' · ' + (sel.size + 1) + ' ' + t('g_people') : '');
    }
    api('chat_find', {}).then(d => {
      const P = B.querySelector('[data-pre]');
      P.innerHTML = (d.branches || []).map(b => `<button type="button" class="zch-chip" data-pb="${b.id}">+ ${t('g_branch')} ${esc(ru() ? b.name_ru || b.name : b.name)} (${b.n})</button>`).join('')
        + (d.team ? `<button type="button" class="zch-chip" data-pt>+ ${t('g_team')}</button>` : '');
      P.querySelectorAll('[data-pb]').forEach(b => b.onclick = () => { const id = +b.dataset.pb; pre.branch = pre.branch === id ? null : id; P.querySelectorAll('[data-pb]').forEach(x => x.classList.toggle('on', +x.dataset.pb === pre.branch)); });
      const pt = P.querySelector('[data-pt]'); if (pt) pt.onclick = () => { pre.team = !pre.team; pt.classList.toggle('on', pre.team); };
    }).catch(() => {});
    if (edit) {
      const M = B.querySelector('[data-mem]');
      const drawMem = () => {
        M.innerHTML = (opts.members || []).map(p => `<div class="zch-ck" style="cursor:default">${av(p.id, nm(p), 40)}<span style="display:flex;flex-direction:column;min-width:0"><b style="font-size:14.5px;${rm.has(p.id) ? 'text-decoration:line-through;color:var(--mu)' : ''}">${esc(nm(p))}</b><span class="zch-sub">${esc(pos(p))}${p.role !== 'member' ? ' · ' + t(p.role === 'owner' ? 'owner' : 'g_admin') : ''}</span></span>
          ${p.role === 'owner' || p.id === opts.me ? '<span></span>' : `<button type="button" class="zch-btn zch-sec" style="height:34px;font-size:13px;padding:0 10px" data-rm="${p.id}">${rm.has(p.id) ? '↺' : t('remove')}</button>`}</div>`).join('');
        M.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { const id = +b.dataset.rm; if (rm.has(id)) rm.delete(id); else rm.add(id); drawMem(); });
      };
      drawMem();
    }
    const q = B.querySelector('[data-q]'), R = B.querySelector('[data-res]'); let tm = null;
    q.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => {
      const v = q.value.trim(); if (!v) { R.hidden = true; return; }
      try {
        const d = await api('chat_find', { q: v }); const ps = (d.people || []).slice(0, 12);
        R.hidden = false;
        R.innerHTML = ps.length ? ps.map(p => `<label class="zch-ck">${av(p.id, nm(p), 40)}<span style="display:flex;flex-direction:column;min-width:0"><b style="font-size:14.5px">${esc(nm(p))}</b><span class="zch-sub">${esc(pos(p))} · ${esc(br(p))}</span></span><input type="checkbox" data-ck="${p.id}" ${sel.has(p.id) ? 'checked' : ''}></label>`).join('') : `<div style="padding:12px;color:var(--mu);font-size:14px">${t('nobody')}</div>`;
        R.querySelectorAll('[data-ck]').forEach(c => c.onchange = () => { const p = ps.find(x => x.id === +c.dataset.ck); if (c.checked) sel.set(p.id, p); else sel.delete(p.id); drawSel(); });
      } catch (e) { err(e.message); }
    }, 220); };
    B.querySelector('[data-go]').onclick = async e => {
      const btn = e.currentTarget; err(''); btn.disabled = true;
      try {
        const body = { title: B.querySelector('[data-t]').value.trim(), branch_id: pre.branch, team: pre.team };
        const d = edit ? await api('chat_group_set', Object.assign(body, { chat_id: g.id, add: Array.from(sel.keys()), remove: Array.from(rm) }))
                       : await api('chat_group_new', Object.assign(body, { members: Array.from(sel.keys()) }));
        o.close(); opts.onDone(d.chat.id);
      } catch (x) { err(x.message); btn.disabled = false; }
    };
    drawSel();
    if (!edit) setTimeout(() => B.querySelector('[data-t]').focus(), 30);
  }

  // ---------- зробити завданням ----------
  function toTask(api, m, ctx, opts) {
    const types = ['it', 'aho', 'car', 'dev'].concat(ctx.canOrder ? ['order'] : []);
    let ty = 'it', kind = 'bug';
    const txt = (m.text || '').replace(/\s+/g, ' ').trim();
    const others = Object.values(ctx.members).filter(p => p.id !== ctx.me);
    const o = ov({ title: t('to_task'), mobile: opts.mobile, sheet: opts.mobile, small: true,
      html: `<div class="zch-f">${t('tt_type')}<div class="zch-opts">${types.map(k => `<button type="button" class="zch-opt${k === ty ? ' on' : ''}" data-ty="${k}">${t('t_' + k)}</button>`).join('')}</div></div>
        <div class="zch-f" data-kd hidden>${t('tt_kind')}<div class="zch-chips">${['bug', 'improve', 'feature'].map(k => `<button type="button" class="zch-chip${k === kind ? ' on' : ''}" data-kn="${k}">${t('k_' + k)}</button>`).join('')}</div></div>
        <label class="zch-f" data-ex hidden>${t('tt_exec')}<select data-exec>${others.map(p => `<option value="${p.id}"${p.id === m.emp_id ? ' selected' : ''}>${esc(nm(p))}</option>`).join('')}</select></label>
        <label class="zch-f">${t('tt_title')}<input data-ti maxlength="200" value="${esc(txt.slice(0, 120))}"></label>
        <p style="margin:0;font-size:13px;color:var(--mu)">${t('tt_from')}</p>
        <div class="zch-err" data-err hidden></div>
        <button type="button" class="zch-btn" data-go>${t('create')}</button>` });
    const B = o.body;
    const sync = () => { B.querySelectorAll('[data-ty]').forEach(b => b.classList.toggle('on', b.dataset.ty === ty)); B.querySelector('[data-kd]').hidden = ty !== 'dev'; B.querySelector('[data-ex]').hidden = ty !== 'order' || !others.length; };
    B.querySelectorAll('[data-ty]').forEach(b => b.onclick = () => { ty = b.dataset.ty; sync(); });
    B.querySelectorAll('[data-kn]').forEach(b => b.onclick = () => { kind = b.dataset.kn; B.querySelectorAll('[data-kn]').forEach(x => x.classList.toggle('on', x === b)); });
    B.querySelector('[data-go]').onclick = async e => {
      const btn = e.currentTarget, er = B.querySelector('[data-err]'); er.hidden = true; btn.disabled = true;
      try {
        const body = { msg_id: m.id, type: ty, title: B.querySelector('[data-ti]').value.trim(), client_op_id: uid() };
        if (ty === 'dev') body.dev_kind = kind;
        if (ty === 'order') body.exec_emp_id = +B.querySelector('[data-exec]').value;
        const d = await api('chat_to_task', body);
        o.close(); toast(t('task_made') + ' №' + d.task_id, { text: t('open_task'), href: '#', onclick: () => opts.onTask(d.task_id) });
        if (opts.onDone) opts.onDone();
      } catch (x) { er.textContent = x.message; er.hidden = false; btn.disabled = false; }
    };
    sync();
  }

  // ---------- картка людини / групи ----------
  function infoHtml(D0, ctx) {
    const c = D0.chat;
    if (c.kind === 'direct' && D0.peer) {
      const p = D0.peer; const [st, cls] = status(p.now);
      return `<div class="zch-pp"><div class="top">${av(p.id, nm(p), 72)}<b style="font-size:17px">${esc(nm(p))}</b><span style="font-size:13.5px;color:var(--mu)">${esc(pos(p))} · ${esc(br(p))}</span>${st ? `<span class="zch-pill s-${cls}">${esc(st)}</span>` : ''}</div>
        <div class="zch-kv"><span>${t('about')}: <b style="color:var(--ink);font-weight:500" data-ab>${esc(p.about || t('about_none'))}</b>${p.can_about ? `<button type="button" data-abe>${t('edit')}</button>` : ''}</span>
          ${p.boss ? `<span>${t('bossl')}: <b style="color:var(--ink);font-weight:500">${esc(p.boss)}</b></span>` : ''}<span>${t('tab')}: <b style="color:var(--ink);font-weight:500">${esc(p.tab)}</b></span></div>
        ${p.app === false ? `<div style="font-size:13px;color:var(--wa)">${t('no_app')}</div>` : ''}
        <div class="zch-kv" style="background:none;padding:0"><span style="display:flex;justify-content:space-between">${t('files')}<b style="color:var(--ink)">${p.files || 0}</b></span><span style="display:flex;justify-content:space-between">${t('tasks')}<b style="color:var(--ink)">${p.tasks || 0}</b></span></div>
        <button type="button" class="zch-btn zch-sec" data-mute>${c.muted ? t('unmute') : t('mute')}</button></div>`;
    }
    return `<div class="zch-pp"><div class="top">${av(0, '', 64, true)}<b style="font-size:17px">${esc(c.title)}</b><span style="font-size:13.5px;color:var(--mu)">${c.n} ${t('n_members')}</span></div>
      <div class="zch-mem">${(D0.members || []).map(p => `<button type="button" class="zch-row" data-pm="${p.id}" style="grid-template-columns:36px minmax(0,1fr) auto;padding:6px 8px">${av(p.id, nm(p), 36)}<span style="min-width:0;display:flex;flex-direction:column"><b style="font-size:14px"><span>${esc(nm(p))}</span></b><span class="zch-sub">${esc(pos(p))}</span></span><span class="zch-r">${p.role !== 'member' ? t(p.role === 'owner' ? 'owner' : 'g_admin') : ''}</span></button>`).join('')}</div>
      ${D0.can_manage ? `<button type="button" class="zch-btn zch-sec" data-manage>${t('manage')}</button>` : ''}
      <button type="button" class="zch-btn zch-sec" data-mute>${c.muted ? t('unmute') : t('mute')}</button>
      <button type="button" class="zch-btn zch-sec" data-leave style="color:var(--er)">${t('leave')}</button></div>`;
  }
  function bindInfo(root, D0, api, ctx, h) {
    const mu = root.querySelector('[data-mute]');
    if (mu) mu.onclick = async () => { try { const d = await api('chat_mute', { chat_id: D0.chat.id, muted: !D0.chat.muted }); D0.chat.muted = d.muted; h.refresh(); } catch (e) { toast(e.message); } };
    const lv = root.querySelector('[data-leave]');
    if (lv) lv.onclick = async () => { if (!confirm(t('leave_q'))) return; try { await api('chat_leave', { chat_id: D0.chat.id }); h.left(); } catch (e) { toast(e.message); } };
    const mg = root.querySelector('[data-manage]');
    if (mg) mg.onclick = () => groupEditor(api, { chat: D0.chat, members: D0.members, me: ctx.me, mobile: ctx.mobile, onDone: id => h.reopen(id) });
    root.querySelectorAll('[data-pm]').forEach(b => b.onclick = () => { if (+b.dataset.pm !== ctx.me) h.openPerson(+b.dataset.pm); });
    const ab = root.querySelector('[data-abe]');
    if (ab) ab.onclick = () => {
      const p = D0.peer;
      const o = ov({ title: t('about') + ' — ' + short(p), mobile: ctx.mobile, sheet: ctx.mobile, small: true,
        html: `<label class="zch-f">${t('about')}<input data-a maxlength="120" value="${esc(p.about || '')}" placeholder="${esc(t('about_ph'))}"></label><div class="zch-err" data-err hidden></div><button type="button" class="zch-btn" data-s>${t('save')}</button>` });
      o.body.querySelector('[data-s]').onclick = async () => {
        try { const d = await api('chat_about', { emp_id: p.id, about: o.body.querySelector('[data-a]').value }); p.about = d.person.about; o.close(); toast(t('saved')); h.refresh(); }
        catch (e) { const er = o.body.querySelector('[data-err]'); er.textContent = e.message; er.hidden = false; }
      };
    };
  }

  // ---------- чат ----------
  // target: { chat_id } або { emp_id }. opts: { mobile, me, canOrder, onBack, onInfo(D, h)?, onTask(id), onListChanged(), onOpenChat(id), onOpenPerson(empId), infoEl }
  function chatView(el, api, target, opts) {
    const ctx = { me: opts.me, members: {}, kind: 'direct', readMin: 0, readMax: 0, mobile: !!opts.mobile, canOrder: !!opts.canOrder };
    const S = { D: null, msgs: [], last: 0, timer: null, dead: false, reply: null, editing: null, pend: [], rec: null, busy: false, top: 0 };
    el.innerHTML = `<div class="zch-chat"><div class="zch-hd" data-hd></div><div class="zch-feed" data-feed><div class="zch-empty">${t('loading')}</div></div>
      <div class="zch-cmp" data-cmp hidden><div class="zch-rep" data-rep hidden></div><div class="zch-pend" data-pend hidden></div>
        <div class="row" data-row><label class="ab" title="${t('attach')}" aria-label="${t('attach')}">${IC('clip', 20)}<input type="file" multiple data-file></label>
          <textarea rows="1" data-in placeholder="${t('msg_ph')}" enterkeyhint="send"></textarea>
          <button type="button" class="rb" data-snd aria-label="${t('mic')}">${IC('mic', 20)}</button></div>
        <div class="row" data-recb hidden><div class="zch-recb" style="flex:1"><button type="button" class="zch-ib" data-rc aria-label="${t('cancel')}">${IC('trash', 20)}</button><i class="rd"></i><b data-tm>0:00</b><span style="color:var(--mu);font-size:13px">${t('rec')}</span></div><button type="button" class="rb" data-rs aria-label="${t('send')}">${IC('send', 20)}</button></div></div></div>`;
    const feed = el.querySelector('[data-feed]'), inp = el.querySelector('[data-in]'), snd = el.querySelector('[data-snd]'), hd = el.querySelector('[data-hd]');
    const nearBottom = () => feed.scrollHeight - feed.scrollTop - feed.clientHeight < 120;
    const toBottom = () => { feed.scrollTop = feed.scrollHeight; };
    const h = {
      refresh: () => { drawHead(); if (opts.infoEl) drawInfo(); },
      left: () => { if (opts.onListChanged) opts.onListChanged(); if (opts.onBack) opts.onBack(); else el.innerHTML = `<div class="zch-empty">${t('pick_chat')}</div>`; },
      reopen: id => { if (opts.onOpenChat) opts.onOpenChat(id); },
      openPerson: id => { if (opts.onOpenPerson) opts.onOpenPerson(id); }
    };
    function drawHead() {
      const D0 = S.D, c = D0.chat;
      let sub = '', cls = 'off';
      if (c.kind === 'direct' && D0.peer) { const [st, k] = status(D0.peer.now); sub = [pos(D0.peer), st].filter(Boolean).join(' · '); cls = k; }
      else sub = c.n + ' ' + t('n_members');
      hd.innerHTML = `${opts.onBack ? `<button type="button" class="zch-ib" data-back aria-label="${t('back')}">${IC('back', 22)}</button>` : ''}
        <span style="position:relative;display:inline-flex">${c.kind === 'group' ? av(0, '', 40, true) : av(D0.peer && D0.peer.id, c.title, 40)}${c.kind === 'direct' && D0.peer && isIn(D0.peer.now) ? '<i class="zch-dot"></i>' : ''}</span>
        <span class="tt" data-tt><b>${esc(c.kind === 'group' ? c.title : nm(D0.peer) || c.title)}${c.muted ? ` <span style="color:var(--mu)">${IC('muted', 14)}</span>` : ''}</b><span class="zch-st s-${cls}" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(sub)}</span></span>
        ${opts.mobile ? '' : `<button type="button" class="zch-btn zch-sec" data-tsk style="display:flex;align-items:center;gap:6px;height:38px">${IC('task', 16)}${t('to_task')}</button>`}
        <button type="button" class="zch-ib" data-info aria-label="${t('info')}">${IC(opts.mobile ? 'more' : 'info', 20)}</button>`;
      const b = hd.querySelector('[data-back]'); if (b) b.onclick = () => opts.onBack();
      const inf = () => { if (opts.infoEl && !opts.mobile) { opts.infoEl.hidden = !opts.infoEl.hidden; } else { const o = ov({ title: t('info'), mobile: opts.mobile, sheet: opts.mobile, small: true, html: infoHtml(S.D, ctx) }); bindInfo(o.body, S.D, api, ctx, Object.assign({}, h, { refresh: () => { o.close(); h.refresh(); }, reopen: id => { o.close(); h.reopen(id); }, openPerson: id => { o.close(); h.openPerson(id); } })); } };
      hd.querySelector('[data-info]').onclick = inf; hd.querySelector('[data-tt]').onclick = inf;
      const tk = hd.querySelector('[data-tsk]');
      if (tk) tk.onclick = () => { const last = [...S.msgs].reverse().find(x => x.kind !== 'system' && !x.deleted); if (last) toTask(api, last, ctx, { mobile: opts.mobile, onTask: opts.onTask, onDone: poll }); };
    }
    function drawInfo() { if (!opts.infoEl) return; opts.infoEl.innerHTML = infoHtml(S.D, ctx); bindInfo(opts.infoEl, S.D, api, ctx, h); }
    function render(keep) {
      const was = nearBottom(), sh = feed.scrollHeight, st = feed.scrollTop;
      feed.innerHTML = (S.D.more ? `<button type="button" class="zch-btn zch-sec" data-older style="align-self:center;height:34px;font-size:13px">${t('more')}</button>` : '')
        + S.msgs.map((m, i) => msgHtml(m, S.msgs[i - 1], ctx)).join('');
      bindFeed();
      if (keep === 'older') feed.scrollTop = feed.scrollHeight - sh + st; else if (keep === 'stay' && !was) feed.scrollTop = st; else toBottom();
    }
    function bindFeed() {
      bindVoice(feed);
      const old = feed.querySelector('[data-older]');
      if (old) old.onclick = async () => { try { const d = await api('chat_history', { chat_id: S.D.chat.id, before: S.msgs[0].id }); S.msgs = d.msgs.concat(S.msgs); S.D.more = d.more; render('older'); } catch (e) { toast(e.message); } };
      feed.querySelectorAll('[data-task]').forEach(a => a.onclick = e => { e.preventDefault(); opts.onTask(+a.dataset.task); });
      feed.querySelectorAll('[data-goto]').forEach(q => q.onclick = () => { const x = feed.querySelector(`.zch-m[data-id="${q.dataset.goto}"]`); if (x) { x.scrollIntoView({ block: 'center', behavior: 'smooth' }); x.style.outline = '2px solid var(--or)'; setTimeout(() => { x.style.outline = ''; }, 1400); } });
      feed.querySelectorAll('.zch-m').forEach(row => {
        const m = S.msgs.find(x => x.id === +row.dataset.id); if (!m) return;
        row.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => ZAMedia.view(m.media[+b.dataset.mv]));
        const more = row.querySelector('[data-more]'); if (more) more.onclick = () => actions(m, more);
        // довге натискання на телефоні
        let lt = null; const b = row.querySelector('.zch-b');
        b.addEventListener('touchstart', () => { lt = setTimeout(() => { try { navigator.vibrate && navigator.vibrate(20); } catch (e) {} actions(m, b); }, 480); }, { passive: true });
        ['touchend', 'touchmove', 'touchcancel'].forEach(ev => b.addEventListener(ev, () => clearTimeout(lt), { passive: true }));
      });
    }
    function actions(m, anchor) {
      const mine = m.emp_id === ctx.me;
      menu(anchor, [
        { icon: 'reply', label: t('reply'), run: () => { S.reply = m; drawReply(); inp.focus(); } },
        { icon: 'task', label: t('to_task'), run: () => toTask(api, m, ctx, { mobile: opts.mobile, onTask: opts.onTask, onDone: poll }) },
        m.text ? { icon: 'copy', label: t('copy'), run: () => { (navigator.clipboard ? navigator.clipboard.writeText(m.text) : Promise.reject()).then(() => toast(t('copied')), () => {}); } } : null,
        mine && m.kind === 'text' ? { icon: 'edit', label: t('edit'), run: () => { S.editing = m; S.reply = null; inp.value = m.text; drawReply(); inp.focus(); grow(); } } : null,
        mine ? { icon: 'trash', label: t('del'), danger: true, run: async () => { if (!confirm(t('del_q'))) return; try { const d = await api('chat_delete', { id: m.id }); Object.assign(m, d.msg); render('stay'); } catch (e) { toast(e.message); } } } : null
      ]);
    }
    function drawReply() {
      const r = el.querySelector('[data-rep]'); const m = S.editing || S.reply;
      r.hidden = !m;
      if (!m) return;
      const who = ctx.members[m.emp_id];
      r.innerHTML = `${IC(S.editing ? 'edit' : 'reply', 16)}<span><b style="color:var(--ink)">${S.editing ? t('edit') : esc(short(who) || '')}</b> · ${esc(m.text || (m.kind === 'voice' ? t('voice') : m.kind === 'file' ? t('file') : t('photo')))}</span><button type="button" class="zch-ib" style="width:30px;height:30px" aria-label="${t('cancel')}">${IC('x', 16)}</button>`;
      r.querySelector('button').onclick = () => { if (S.editing) inp.value = ''; S.reply = null; S.editing = null; drawReply(); upd(); };
    }
    // --- вкладення ---
    function drawPend() {
      const p = el.querySelector('[data-pend]'); p.hidden = !S.pend.length;
      p.innerHTML = S.pend.map((x, i) => `<div class="it${x.err ? ' er' : ''}" title="${esc(x.err || x.name || '')}">${x.prev ? `<img src="${x.prev}" alt="">` : esc(x.err ? x.err.slice(0, 40) : (x.name || '').slice(0, 24))}${x.done || x.err ? '' : `<div class="pr"><i style="width:${Math.round((x.p || 0) * 100)}%"></i></div>`}<button type="button" class="x" data-px="${i}" aria-label="${t('remove')}">${IC('x', 12)}</button></div>`).join('');
      p.querySelectorAll('[data-px]').forEach(b => b.onclick = () => { S.pend.splice(+b.dataset.px, 1); drawPend(); upd(); });
      upd();
    }
    function addFiles(files) {
      for (const f of files) {
        const it = { name: f.name, p: 0, prev: /^image\//.test(f.type) ? URL.createObjectURL(f) : null, file: f };
        S.pend.push(it);
        uploadAny(api, f, 'any', p => { it.p = p; const bar = el.querySelectorAll('[data-pend] .it')[S.pend.indexOf(it)]; if (bar && bar.querySelector('.pr i')) bar.querySelector('.pr i').style.width = Math.round(p * 100) + '%'; })
          .then(r => { it.id = r.id; it.done = true; drawPend(); }).catch(e => { it.err = e.message; drawPend(); });
      }
      drawPend();
    }
    el.querySelector('[data-file]').onchange = e => { const fs = Array.from(e.target.files || []); e.target.value = ''; addFiles(fs); };
    feed.addEventListener('dragover', e => { e.preventDefault(); });
    feed.addEventListener('drop', e => { e.preventDefault(); if (e.dataTransfer && e.dataTransfer.files.length) addFiles(Array.from(e.dataTransfer.files)); });
    inp.addEventListener('paste', e => { const fs = Array.from((e.clipboardData && e.clipboardData.files) || []); if (fs.length) { e.preventDefault(); addFiles(fs); } });
    // --- введення ---
    const grow = () => { inp.style.height = 'auto'; inp.style.height = Math.min(160, inp.scrollHeight) + 'px'; };
    const canSend = () => inp.value.trim() || S.pend.some(x => x.done);
    function upd() { snd.innerHTML = canSend() || S.editing ? IC('send', 20) : IC('mic', 20); snd.setAttribute('aria-label', canSend() || S.editing ? t('send') : t('mic')); }
    inp.oninput = () => { grow(); upd(); };
    inp.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !opts.mobile && !e.isComposing) { e.preventDefault(); send(); } };
    snd.onclick = () => { if (canSend() || S.editing) send(); else record(); };
    async function send() {
      if (S.busy) return;
      if (S.pend.some(x => !x.done && !x.err)) return toast(t('wait_up'));
      const text = inp.value.trim();
      if (S.editing) {
        const m = S.editing; if (!text) return;
        S.busy = true;
        try { const d = await api('chat_edit', { id: m.id, text }); Object.assign(m, d.msg); S.editing = null; inp.value = ''; drawReply(); grow(); upd(); render('stay'); }
        catch (e) { toast(e.message); } finally { S.busy = false; }
        return;
      }
      const media = S.pend.filter(x => x.done).map(x => x.id);
      if (!text && !media.length) return;
      S.busy = true;
      const body = { chat_id: S.D.chat.id, text, media, reply_to: S.reply ? S.reply.id : null, client_op_id: uid() };
      try {
        const d = await api('chat_send', body);
        inp.value = ''; S.pend = []; S.reply = null; drawReply(); drawPend(); grow(); upd();
        if (!S.msgs.find(x => x.id === d.msg.id)) { S.msgs.push(d.msg); S.last = Math.max(S.last, d.msg.id); }
        render(); if (opts.onListChanged) opts.onListChanged();
      } catch (e) { toast(e.message); } finally { S.busy = false; }
    }
    // --- голосове ---
    async function record() {
      if (S.rec) return;
      let stream;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return toast(t('rec_err')); }
      const mt = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg'].find(x => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(x)) || '';
      let rec; try { rec = new MediaRecorder(stream, mt ? { mimeType: mt } : undefined); } catch (e) { stream.getTracks().forEach(x => x.stop()); return toast(t('rec_err')); }
      const chunks = []; const t0 = Date.now(); let cancel = false;
      S.rec = rec;
      const row = el.querySelector('[data-row]'), rb = el.querySelector('[data-recb]');
      row.hidden = true; rb.hidden = false;
      const tmEl = rb.querySelector('[data-tm]'); tmEl.textContent = '0:00';
      const tick = setInterval(() => { const s = Math.round((Date.now() - t0) / 1000); tmEl.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); if (s >= 300 && rec.state === 'recording') rec.stop(); }, 300);
      const restore = () => { clearInterval(tick); stream.getTracks().forEach(x => x.stop()); row.hidden = false; rb.hidden = true; S.rec = null; };
      rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = async () => {
        restore();
        if (cancel || Date.now() - t0 < 700 || !chunks.length) return;
        const type = rec.mimeType || mt || 'audio/webm';
        const file = new File(chunks, 'voice.' + (/mp4/.test(type) ? 'm4a' : /ogg/.test(type) ? 'ogg' : 'webm'), { type });
        const it = { name: t('voice'), p: 0 }; S.pend.push(it); drawPend();
        try {
          const r = await uploadAny(api, file, 'voice', p => { it.p = p; });
          S.pend.splice(S.pend.indexOf(it), 1); drawPend();
          const d = await api('chat_send', { chat_id: S.D.chat.id, kind: 'voice', media: [r.id], reply_to: S.reply ? S.reply.id : null, client_op_id: uid() });
          S.reply = null; drawReply();
          if (!S.msgs.find(x => x.id === d.msg.id)) { S.msgs.push(d.msg); S.last = Math.max(S.last, d.msg.id); }
          render(); if (opts.onListChanged) opts.onListChanged();
        } catch (e) { it.err = e.message; drawPend(); }
      };
      rb.querySelector('[data-rc]').onclick = () => { cancel = true; rec.stop(); };
      rb.querySelector('[data-rs]').onclick = () => rec.stop();
      rec.start(250);
    }
    // --- завантаження й опитування ---
    async function open() {
      try {
        const d = await api('chat_open', target);
        S.D = d; S.msgs = d.msgs || []; S.last = S.msgs.length ? S.msgs[S.msgs.length - 1].id : 0;
        ctx.kind = d.chat.kind; ctx.readMin = d.read_min; ctx.readMax = d.read_max;
        (d.members || []).forEach(p => { ctx.members[p.id] = p; });
        if (d.peer) ctx.members[d.peer.id] = d.peer;
        el.querySelector('[data-cmp]').hidden = false;
        drawHead(); drawInfo(); render();
        if (opts.onOpened) opts.onOpened(d.chat.id);
        if (opts.onListChanged) opts.onListChanged();
        if (!opts.mobile) setTimeout(() => { const i = el.querySelector('[data-in]'); if (i) i.focus(); }, 30);
        schedule();
      } catch (e) { feed.innerHTML = `<div class="zch-err" style="margin:16px">${esc(e.message)}</div>`; }
    }
    async function poll() {
      if (S.dead || !S.D) return;
      if (document.visibilityState !== 'visible') return schedule();
      try {
        const d = await api('chat_poll', { chat_id: S.D.chat.id, after: S.last });
        if (S.dead) return;
        let changed = false, fresh = false;
        (d.msgs || []).forEach(m => {
          const i = S.msgs.findIndex(x => x.id === m.id);
          if (i >= 0) { if (JSON.stringify(S.msgs[i]) !== JSON.stringify(m)) { S.msgs[i] = m; changed = true; } }
          else { S.msgs.push(m); S.last = Math.max(S.last, m.id); changed = true; fresh = true; if (m.emp_id && !ctx.members[m.emp_id]) needMembers = true; }
        });
        if (d.read_min !== ctx.readMin || d.read_max !== ctx.readMax) { ctx.readMin = d.read_min; ctx.readMax = d.read_max; changed = true; }
        if (needMembers) { needMembers = false; const o2 = await api('chat_open', { chat_id: S.D.chat.id }); (o2.members || []).forEach(p => { ctx.members[p.id] = p; }); S.D.members = o2.members; S.D.chat = o2.chat; drawHead(); drawInfo(); }
        if (changed) render('stay');
        if ((fresh || d.top !== S.top) && opts.onListChanged) opts.onListChanged();
        S.top = d.top;
        if (opts.onUnread) opts.onUnread(d.unread);
        S.fails = 0;
      } catch (e) {
        if (e.status === 401 || e.status === 403) { S.dead = true; return; }   // сесія завершилась — опитування зупиняємо
        S.fails = (S.fails || 0) + 1;
      }
      schedule();
    }
    let needMembers = false;
    // 3 с; при помилках сервера — пауза 6 → 12 → 24 → 60 с, щоб не навантажувати n8n
    function schedule() { clearTimeout(S.timer); if (!S.dead) S.timer = setTimeout(poll, Math.min(60000, 3000 * 2 ** (S.fails || 0))); }
    const vis = () => { if (document.visibilityState === 'visible' && !S.dead) poll(); };
    document.addEventListener('visibilitychange', vis);
    open();
    return { destroy: () => { S.dead = true; clearTimeout(S.timer); document.removeEventListener('visibilitychange', vis); if (S.rec) { try { S.rec.stop(); } catch (e) {} } if (PLAYING) PLAYING.pause(); }, id: () => S.D && S.D.chat.id };
  }

  window.ZAChat = { listView, chatView, finder, groupEditor, toTask, status, setLang: f => { LANG = f; }, t, IC, av, toast };
})();
