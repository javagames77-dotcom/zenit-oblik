// Зеніт-Авто · CRM у застосунку працівника · вкладка «Завдання», push, фото й відео · v1.2
// Заявки IT / АГЧ / ремонт машини, доручення, взяти / здати / прийняти / повернути, обговорення.
// Без зв’язку дії складаються в чергу на телефоні й відправляються, коли зв’язок з’явиться (кожна має свій id — дублів не буде).
(function () {
  'use strict';
  if (!window.ZACRM) return;
  const { call, page, ic, P, fdt, vibe, L } = ZACRM._;
  const esc = UI.esc;
  Object.assign(P, {
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', tool: '<path d="M14.7 6.3a4 4 0 0 0 5 5L22 14l-8 8-2.3-2.3a4 4 0 0 0-5-5L2 10l8-8 2.3 2.3a4 4 0 0 0 2.4 2z"/>',
    truck: '<path d="M1 4h14v12H1zM15 9h4l3 3v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>', code: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>', cloud: '<path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>'
  });
  const TX = {
    uk: {
      tab: 'Завдання', f_mine: 'Мені', f_from_me: 'Від мене', f_pool: 'Черга', f_team: 'Команда', f_closed: 'Закриті', new_btn: 'Нова заявка', new_btn2: 'Нова заявка або доручення', need: 'Що потрібно?', change: 'змінити', from: 'від', due_to: 'до',
      t_order: 'Доручення', t_it: 'Заявка IT', t_aho: 'Заявка АГЧ', t_car: 'Ремонт машини', t_dev: 'Доробка 1С / сайту', d_dev: 'Помилка, доробка або нова функція', k_bug: 'Помилка', k_improve: 'Доробка', k_feature: 'Нова функція', dk: 'Що це',
      d_order: 'Завдання підлеглому', d_it: 'Комп’ютер, принтер, мережа, програми', d_aho: 'Меблі, приміщення, витратні матеріали', d_car: 'Несправність машини',
      s_new: 'Нова', s_work: 'В роботі', s_check: 'На перевірці', s_closed: 'Закрита', s_cancelled: 'Скасована',
      a_take: 'Взяти в роботу', a_done: 'Зроблено', a_accept: 'Прийняти роботу', a_return: 'Повернути на доробку', a_cancel: 'Скасувати', a_reopen: 'Відкрити знову',
      what: 'Що сталося або що зробити', what_ph: 'Наприклад: «Не друкує принтер на складі»', more: 'Подробиці (необов’язково)', urgent: 'Терміново',
      who: 'Кому доручити', who_ph: 'Почніть вводити ПІБ', send_req: 'Надіслати', auto: 'Виконавця буде призначено автоматично.', choose: 'Оберіть вид',
      empty: 'Тут поки порожньо', loading: 'Завантаження…', author: 'Від', exec: 'Виконавець', no_exec: 'у черзі', due: 'Строк', overdue: 'прострочено',
      chat: 'Обговорення', msg_ph: 'Написати…', reason: 'Напишіть причину', ok: 'Готово', cancel: 'Скасувати', sent: 'Надіслано',
      queued: 'Немає зв’язку. Збережено на телефоні — відправимо, щойно з’явиться зв’язок.', queue_n: 'Чекають відправки:', blocker: 'Блокер', back: 'Назад', coex: 'Співвиконавці', coex_add: 'Додати людей', coex_ph: 'ПІБ або табельний №', rm_q: 'Прибрати з завдання?', added: 'Додано',
      push: 'Сповіщення на телефоні', push_on: 'увімкнено', push_off: 'вимкнено', push_ask: 'Увімкніть сповіщення, щоб одразу знати про нові завдання.', push_btn: 'Увімкнути',
      push_denied: 'Сповіщення заборонено в налаштуваннях телефону. Дозвольте їх для цього застосунку.', push_ios: 'На iPhone сповіщення працюють, лише якщо застосунок додано на головний екран: Поділитися → «На початковий екран».',
      push_nokey: 'Сповіщення ще не налаштовано на сервері.', push_ok: 'Сповіщення увімкнено', push_off_ok: 'Сповіщення вимкнено', push_test: 'Надіслати тестове сповіщення', push_test_ok: 'Надіслано — прийде протягом хвилини. Можна згорнути застосунок.'
    },
    ru: {
      tab: 'Задачи', f_mine: 'Мне', f_from_me: 'От меня', f_pool: 'Очередь', f_team: 'Команда', f_closed: 'Закрытые', new_btn: 'Новая заявка', new_btn2: 'Новая заявка или поручение', need: 'Что нужно?', change: 'изменить', from: 'от', due_to: 'до',
      t_order: 'Поручение', t_it: 'Заявка IT', t_aho: 'Заявка АХО', t_car: 'Ремонт машины', t_dev: 'Доработка 1С / сайта', d_dev: 'Ошибка, доработка или новая функция', k_bug: 'Ошибка', k_improve: 'Доработка', k_feature: 'Новая функция', dk: 'Что это',
      d_order: 'Задача подчинённому', d_it: 'Компьютер, принтер, сеть, программы', d_aho: 'Мебель, помещения, расходники', d_car: 'Неисправность машины',
      s_new: 'Новая', s_work: 'В работе', s_check: 'На проверке', s_closed: 'Закрыта', s_cancelled: 'Отменена',
      a_take: 'Взять в работу', a_done: 'Сделано', a_accept: 'Принять работу', a_return: 'Вернуть на доработку', a_cancel: 'Отменить', a_reopen: 'Открыть снова',
      what: 'Что случилось или что сделать', what_ph: 'Например: «Не печатает принтер на складе»', more: 'Подробности (необязательно)', urgent: 'Срочно',
      who: 'Кому поручить', who_ph: 'Начните вводить ФИО', send_req: 'Отправить', auto: 'Исполнитель назначится автоматически.', choose: 'Выберите вид',
      empty: 'Здесь пока пусто', loading: 'Загрузка…', author: 'От', exec: 'Исполнитель', no_exec: 'в очереди', due: 'Срок', overdue: 'просрочено',
      chat: 'Обсуждение', msg_ph: 'Написать…', reason: 'Напишите причину', ok: 'Готово', cancel: 'Отмена', sent: 'Отправлено',
      queued: 'Нет связи. Сохранено на телефоне — отправим, как только появится связь.', queue_n: 'Ждут отправки:', blocker: 'Блокер', back: 'Назад', coex: 'Соисполнители', coex_add: 'Добавить людей', coex_ph: 'ФИО или табельный №', rm_q: 'Убрать из задачи?', added: 'Добавлено',
      push: 'Уведомления на телефоне', push_on: 'включены', push_off: 'выключены', push_ask: 'Включите уведомления, чтобы сразу знать о новых задачах.', push_btn: 'Включить',
      push_denied: 'Уведомления запрещены в настройках телефона. Разрешите их для этого приложения.', push_ios: 'На iPhone уведомления работают, только если приложение добавлено на главный экран: Поделиться → «На экран «Домой»».',
      push_nokey: 'Уведомления ещё не настроены на сервере.', push_ok: 'Уведомления включены', push_off_ok: 'Уведомления выключены', push_test: 'Отправить тестовое уведомление', push_test_ok: 'Отправлено — придёт в течение минуты. Можно свернуть приложение.'
    }
  };
  Object.assign(TX.uk, { ap_pend: 'На погодженні', ap_by_pm: 'погоджує ПМ', ap_by_lead: 'погоджує керівництво', ap_by: 'погоджує', ap_ok: 'Погодити', ap_no: 'Відхилити', ap_ask: 'Уточнити',
    ap_banner: 'Чекає погодження — виконавці ще не бачать.', ap_you: 'Погодьте, відхиліть або поставте питання автору.', ap_done: 'Погоджено', ap_rej: 'Не погоджено', ap_cmt: 'Коментар (необов’язково)',
    ap_reason: 'Чому не погоджено', ap_q: 'Питання автору', ap_strip: 'Чекають вашого погодження', f_approve: 'Погодити' });
  Object.assign(TX.ru, { ap_pend: 'На согласовании', ap_by_pm: 'согласует ПМ', ap_by_lead: 'согласует руководство', ap_by: 'согласует', ap_ok: 'Согласовать', ap_no: 'Отклонить', ap_ask: 'Уточнить',
    ap_banner: 'Ждёт согласования — исполнители ещё не видят.', ap_you: 'Согласуйте, отклоните или задайте вопрос автору.', ap_done: 'Согласовано', ap_rej: 'Не согласовано', ap_cmt: 'Комментарий (необязательно)',
    ap_reason: 'Почему не согласовано', ap_q: 'Вопрос автору', ap_strip: 'Ждут вашего согласования', f_approve: 'Согласовать' });
  const t = k => TX[L()][k] || TX.uk[k] || k;
  const TIC = { order: 'list', it: 'pc', aho: 'tool', car: 'truck', dev: 'code' };
  const STC = { new: 'p-mu', work: 'p-wa', check: 'p-bl', closed: 'p-ok', cancelled: 'p-mu' };
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (Math.random() * 16 | 0).toString(16)));
  const fd = s => s ? new Date(s + 'T00:00:00').toLocaleDateString(L() === 'ru' ? 'ru-RU' : 'uk-UA', { day: '2-digit', month: '2-digit' }) : '';
  const sp = s => `<span class="pill ${STC[s] || 'p-mu'}">${t('s_' + s)}</span>`;
  const tp = x => `<span class="zt-tp zt-${x}">${ic(TIC[x], 15)}${t('t_' + x)}</span>`;
  const tpx = x => x.type === 'dev' && x.dev_kind ? `<span class="zt-tp zt-dk-${x.dev_kind}">${ic('code', 15)}${t('k_' + x.dev_kind)}</span>` : tp(x.type);

  const css = document.createElement('style');
  css.textContent = `.zt-f{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}.zt-f::-webkit-scrollbar{display:none}
.zt-f button{flex:none;height:38px;padding:0 14px;border-radius:999px;border:1px solid var(--bd);background:var(--card);font-weight:700;font-size:14px;color:var(--ink);display:flex;align-items:center;gap:6px}
.zt-f button.on{background:var(--ink);color:var(--card);border-color:var(--ink)}
.zt-f b{background:var(--or);color:#1B1B1B;border-radius:999px;font-size:11px;padding:1px 7px}
.zt-li{background:var(--card);border:1px solid var(--bd);border-radius:16px;overflow:hidden}
.zt-row{display:grid;grid-template-columns:42px minmax(0,1fr) auto;gap:12px;align-items:center;width:100%;text-align:left;padding:12px 14px;background:none;border:0;border-top:1px solid var(--bd);color:var(--ink)}.zt-row:first-child{border-top:0}
.zt-sq{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:var(--bg)}.zt-m{min-width:0;display:flex;flex-direction:column;gap:3px}.zt-m b{font-size:15.5px;line-height:1.25;font-weight:700}.zt-m small{font-size:12.5px;color:var(--mu);line-height:1.3}
.zt-rr{display:flex;flex-direction:column;align-items:flex-end;gap:4px;font-size:12px;color:var(--mu);white-space:nowrap}.zt-empty{padding:28px 10px;text-align:center;color:var(--mu)}
.zt-sq.zt-order{background:#EDE6FB;color:#5B36B8}.zt-sq.zt-it{background:#E5EEFF;color:#2350B8}.zt-sq.zt-aho{background:#E4F4EA;color:#1E6B33}.zt-sq.zt-car{background:var(--or-soft);color:var(--or-ink)}
.zt-new{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:54px;border:0;border-radius:14px;background:var(--or);color:#1B1B1B;font-weight:800;font-size:17px}
.zt-l{display:flex;flex-direction:column;gap:8px}
.zt-r{display:flex;flex-direction:column;gap:6px;width:100%;text-align:left;padding:12px 14px;background:var(--card);border:1px solid var(--bd);border-radius:14px;color:var(--ink)}
.zt-r b{font-size:16px;line-height:1.25}.zt-r .m{display:flex;gap:8px;flex-wrap:wrap;align-items:center;font-size:13px;color:var(--mu)}
.zt-tp{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;padding:2px 9px 2px 7px;border-radius:999px;align-self:flex-start}
.zt-order{background:#EEE8FD;color:#5B36B8}.zt-it{background:#E4ECFD;color:#2350B8}.zt-aho{background:#E3F4E6;color:#1E6B33}.zt-car{background:var(--or-soft);color:var(--or-ink)}
.zt-od{color:var(--er)!important;font-weight:700}
.zt-opts{display:flex;flex-direction:column;background:var(--card);border:1px solid var(--bd);border-radius:16px;overflow:hidden}.zt-opts[hidden],#tysel[hidden]{display:none}
.zt-opts button{display:grid;grid-template-columns:42px minmax(0,1fr) auto;gap:12px;align-items:center;text-align:left;padding:12px 14px;border:0;border-top:1px solid var(--bd);background:none;color:var(--ink)}.zt-opts button:first-child{border-top:0}
.zt-tysel{display:flex;align-items:center;gap:12px;background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:10px 12px}.zt-tysel b{flex:1}
.zt-ty{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.zt-ty button{display:flex;flex-direction:column;gap:6px;align-items:flex-start;text-align:left;padding:12px;border:1px solid var(--bd);border-radius:14px;background:var(--card);font-size:13px;color:var(--mu);min-height:86px}
.zt-ty button.on{border-color:var(--or);box-shadow:0 0 0 3px var(--or-soft)}
.zt-in{width:100%;border:1px solid var(--bd);border-radius:12px;background:var(--card);padding:12px 14px;font:inherit;font-size:16px;color:var(--ink)}
.zt-lb{font-size:14px;font-weight:700;margin-bottom:-6px}
.zt-ck{display:flex;gap:10px;align-items:center;font-size:16px;font-weight:600}.zt-ck input{width:22px;height:22px;accent-color:var(--or)}
.zt-ppc{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.zt-ppx{display:inline-flex;align-items:center;gap:2px;background:var(--bg);border:1px solid var(--bd);border-radius:999px;padding:4px 6px 4px 12px;font-size:14px;font-weight:600}.zt-ppx button{border:0;background:none;width:28px;height:28px;font-size:17px;color:var(--mu)}.zt-kv .zt-ppx,.zt-kv .zt-ppc{color:var(--ink)}.zt-ppadd{width:34px;height:34px;border-radius:50%;border:1px dashed var(--or);background:none;color:var(--or-ink);font-size:20px;font-weight:700}
.zt-dk-bug{background:#FDE7E5;color:#B42318}.zt-dk-improve{background:#ECEBE8;color:#3F3F3F}.zt-dk-feature{background:#EDE6FB;color:#5B36B8}.zt-dev{background:#ECEBE8;color:#3F3F3F}
.zt-dkb{height:48px;border-radius:12px;border:1px solid var(--bd);background:var(--card);font-weight:700;font-size:14px;color:var(--ink)}.zt-dkb.on{border-color:var(--or);background:var(--or-soft)}
.zt-qn{display:inline-block;align-self:flex-start;vertical-align:1px;background:var(--ink);color:var(--card);border-radius:6px;font-size:11px;font-weight:800;padding:1px 6px;margin-right:6px}
.zt-pk{display:flex;flex-direction:column;gap:6px}.zt-pk button{text-align:left;padding:10px 12px;border:1px solid var(--bd);border-radius:12px;background:var(--card);color:var(--ink)}
.zt-pk button small{display:block;color:var(--mu)}
.zt-steps{display:flex;gap:3px}.zt-steps div{flex:1;height:6px;border-radius:3px;background:var(--bd)}.zt-steps .d{background:var(--ok)}.zt-steps .c{background:var(--or)}
.zt-kv{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;font-size:15px;background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:12px 14px}.zt-kv span{color:var(--mu)}
.zt-body{white-space:pre-wrap;background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:12px 14px;font-size:15px}
.zt-msg{padding:10px 12px;border-radius:12px;background:var(--card);border:1px solid var(--bd);font-size:15px}.zt-msg .h{font-size:12px;color:var(--mu);margin-bottom:2px}
.zt-send{display:flex;gap:8px;align-items:flex-end}.zt-send textarea{flex:1;min-height:48px;resize:none}
.zt-send button{width:48px;height:48px;border-radius:12px;border:0;background:var(--or);color:#1B1B1B;display:flex;align-items:center;justify-content:center;flex:none}
.zt-acts{display:flex;flex-direction:column;gap:8px}.zt-acts .btn{width:100%;height:52px;font-size:17px}
.zt-q{display:flex;gap:8px;align-items:center;font-size:13px;color:var(--wa-ink,#8A5A00);background:var(--wa-bg);border-radius:12px;padding:8px 12px}`;
  document.head.appendChild(css);

  // ---------- черга дій без зв’язку ----------
  const QK = 'zacrm-q';
  const qGet = () => { try { return JSON.parse(localStorage.getItem(QK) || '[]'); } catch (e) { return []; } };
  const qSet = a => { try { localStorage.setItem(QK, JSON.stringify(a)); } catch (e) {} };
  let flushing = false;
  async function flush(token) {
    if (flushing || !token) return; flushing = true;
    try {
      let q = qGet();
      while (q.length) {
        const it = q[0];
        try { await call(token, it.action, it.body); }
        catch (e) { if (e.net) break; }               // немає зв’язку — пробуємо пізніше; інші помилки — прибираємо з черги
        q = qGet().filter(x => x.id !== it.id); qSet(q);
      }
    } finally { flushing = false; }
  }
  async function send(token, action, body) {
    try { return await call(token, action, body); }
    catch (e) {
      if (!e.net || !['task_new', 'msg_add', 'task_move'].includes(action)) throw e;
      const q = qGet(); q.push({ id: uuid(), action, body, at: Date.now() }); qSet(q);
      UI.toast(t('queued')); return null;
    }
  }

  // ---------- вкладка ----------
  const st = { filter: 'mine', me: null };
  async function me(token) {
    try { const d = await call(token, 'me'); st.me = d; return d; } catch (e) { return st.me; }
  }
  function countFor(c) { return c ? (c.mine || 0) + (c.check || 0) + (c.pool || 0) + (c.approve || 0) : 0; }
  async function badge(S) {
    if (!S || !S.token || S.pending) return;
    const d = await me(S.token); const n = countFor(d && d.counts);
    const b = document.querySelector('.tabbar [data-tab=tasks]');
    if (b) { let s = b.querySelector('.zt-bd'); if (!s) { s = document.createElement('span'); s.className = 'zt-bd'; s.style.cssText = 'position:absolute;top:0;left:calc(50% + 12px);background:var(--or);color:#1B1B1B;border-radius:999px;font-size:11px;font-weight:800;padding:0 6px;line-height:17px;min-width:17px;text-align:center'; b.style.position = 'relative'; b.appendChild(s); } s.textContent = n || ''; s.style.display = n ? '' : 'none'; }
  }

  async function view(v, S) {
    flush(S.token);
    const d = await me(S.token);
    const roles = (d && d.user && d.user.roles) || [];
    const c = (d && d.counts) || {};
    const fl = (c.approve ? ['approve'] : []).concat(['mine', 'from_me']).concat(roles.includes('exec') ? ['pool'] : []).concat(roles.includes('head') ? ['team'] : []).concat(['closed']);
    if (!fl.includes(st.filter)) st.filter = c.approve ? 'approve' : 'mine';
    const cn = { approve: c.approve, mine: c.mine, from_me: c.check, pool: c.pool };
    const q = qGet();
    v.innerHTML = `<h2 class="t">${t('tab')}</h2>
      ${q.length ? `<div class="zt-q">${ic('cloud', 18)}${t('queue_n')} ${q.length}</div>` : ''}
      <div class="zt-f" id="ztf">${fl.map(k => `<button type="button" data-f="${k}" class="${st.filter === k ? 'on' : ''}">${t('f_' + k)}${cn[k] ? `<b>${cn[k]}</b>` : ''}</button>`).join('')}</div>
      <div id="ztl" class="zt-l">${t('loading')}</div>
      <button class="zt-new" type="button" id="ztn">${ic('plus', 22)}${roles.includes('head') || roles.includes('lead') || roles.includes('admin') ? t('new_btn2') : t('new_btn')}</button>`;
    v.querySelector('#ztn').onclick = () => createPage(S, roles, () => view(v, S));
    v.querySelector('#ztf').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; st.filter = b.dataset.f; v.querySelectorAll('#ztf button').forEach(x => x.classList.toggle('on', x === b)); load(); };
    const load = async () => {
      const box = v.querySelector('#ztl'); if (!box) return;
      try {
        const items = (await call(S.token, 'tasks', { filter: st.filter })).items || [];
        const sh = n => (n || '').split(' ').slice(0, 2).join(' ');
        const who = x => { const me = d && d.user && d.user.id; const mine = x.author && x.author.kind === 'emp' && x.author.id === me;
          return mine ? '→ ' + (x.exec ? esc(sh(x.exec.name)) : t('no_exec')) : t('from') + ' ' + esc(sh(x.author && x.author.name)); };
        const kname = x => x.type === 'dev' && x.dev_kind ? t('k_' + x.dev_kind) : t('t_' + x.type);
        box.innerHTML = items.length ? `<div class="zt-li">${items.map(x => `<button type="button" class="zt-row" data-id="${x.id}">
          <span class="zt-sq zt-${x.type === 'dev' && x.dev_kind ? 'dk-' + x.dev_kind : x.type}">${ic(TIC[x.type] || 'list', 20)}</span>
          <span class="zt-m"><b>${x.qpos && st.filter === 'mine' ? `<span class="zt-qn">${x.qpos}</span>` : ''}${esc(x.title)}</b><small>${kname(x)} · №${x.id} · ${who(x)}</small></span>
          <span class="zt-rr">${x.appr && x.appr.state === 'pending' ? `<span class="pill" style="background:var(--or-soft);color:var(--or-ink)">${t('ap_pend')}</span>` : sp(x.status)}${x.priority === 'urgent' ? `<span class="pill p-er">${t('urgent')}</span>` : ''}${x.due ? `<small class="${x.overdue ? 'zt-od' : ''}">${t('due_to')} ${fd(x.due)}</small>` : ''}</span></button>`).join('')}</div>`
          : `<div class="zt-empty">${t('empty')}</div>`;
        box.querySelectorAll('[data-id]').forEach(b => b.onclick = () => cardPage(S, +b.dataset.id, () => view(v, S)));
      } catch (e) { box.innerHTML = `<div class="zc-err">${esc(e.message)}</div>`; }
    };
    load();
    badge(S);
    pushBanner(v, S).catch(() => {});
    const hm = /^#tasks-(\d+)/.exec(location.hash);
    if (hm) { history.replaceState(null, '', location.pathname + location.search); cardPage(S, +hm[1], () => view(v, S)); }
  }

  // ---------- нова заявка ----------
  // вибір людей (сторінка): повертає масив {id, name}
  function pickPeople(S, title, onDone) {
    const el = page(title, `<div class="zt-ppc" id="pc"></div><input class="zt-in" id="pq" placeholder="${t('coex_ph')}" autocomplete="off"><div class="zt-pk" id="pl"></div>
      <div class="zc-acts"><button class="btn pri" type="button" id="pok">${t('ok')}</button></div>`);
    let sel = [], tm = null; const pq = el.querySelector('#pq'), pl = el.querySelector('#pl'), pc = el.querySelector('#pc');
    const draw = () => { pc.innerHTML = sel.map(p => `<span class="zt-ppx">${esc(p.name)}<button type="button" data-rm="${p.id}">×</button></span>`).join('');
      pc.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { sel = sel.filter(p => p.id !== +b.dataset.rm); draw(); }); };
    pq.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => {
      if (pq.value.trim().length < 2) { pl.innerHTML = ''; return; }
      try { const items = ((await call(S.token, 'people', { q: pq.value.trim() })).items || []).filter(x => !sel.some(p => p.id === x.id));
        pl.innerHTML = items.slice(0, 8).map(x => `<button type="button" data-p="${x.id}" data-n="${esc(x.name)}">${esc(x.name)}<small>${esc(x.pos || '')} · ${esc(x.branch || '')}</small></button>`).join('');
        pl.querySelectorAll('[data-p]').forEach(r => r.onclick = () => { sel.push({ id: +r.dataset.p, name: r.dataset.n }); pq.value = ''; pl.innerHTML = ''; draw(); });
      } catch (x) { pl.innerHTML = `<div class="zc-err">${esc(x.message)}</div>`; } }, 250); };
    el.querySelector('#pok').onclick = () => { el.remove(); onDone(sel); };
    pq.focus();
  }

  function createPage(S, roles, done, preset) {
    const types = preset ? ['order'] : (roles.includes('head') || roles.includes('lead') || roles.includes('admin') ? ['order'] : []).concat(['it', 'aho', 'car', 'dev']);
    let type = null, execId = null, devKind = 'bug';
    const el = page(t('need'), `<div class="zt-opts" id="ty">${types.map(x => `<button type="button" data-ty="${x}"><span class="zt-sq zt-${x}">${ic(TIC[x], 20)}</span><span class="zt-m"><b>${t('t_' + x)}</b><small>${t('d_' + x)}</small></span><span style="color:var(--mu)">›</span></button>`).join('')}</div>
      <div id="tysel" hidden></div><div id="frm" style="display:flex;flex-direction:column;gap:12px"></div>`, true);
    const frm = el.querySelector('#frm');
    el.querySelector('#ty').onclick = e => {
      const b = e.target.closest('[data-ty]'); if (!b) return; type = b.dataset.ty; execId = null;
      el.querySelector('#ty').hidden = true;
      const ts = el.querySelector('#tysel'); ts.hidden = false;
      ts.innerHTML = `<div class="zt-tysel"><span class="zt-sq zt-${type}">${ic(TIC[type], 20)}</span><b>${t('t_' + type)}</b>${types.length > 1 ? `<button type="button" class="btn sm" id="tych">${t('change')}</button>` : ''}</div>`;
      const ch = ts.querySelector('#tych'); if (ch) ch.onclick = () => { el.querySelector('#ty').hidden = false; ts.hidden = true; frm.innerHTML = ''; type = null; };
      frm.innerHTML = `${type === 'dev' ? `<div class="zt-lb">${t('dk')}</div><div class="tm-k" id="dk" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">${['bug', 'improve', 'feature'].map(k => `<button type="button" class="zt-dkb ${k === devKind ? 'on' : ''}" data-k="${k}">${t('k_' + k)}</button>`).join('')}</div>` : ''}${type === 'order' ? `<div class="zt-lb">${t('who')}</div><input class="zt-in" id="who" placeholder="${t('who_ph')}" autocomplete="off"><div class="zt-pk" id="wl"></div>` : type === 'dev' ? '' : `<p class="zc-mu">${t('auto')}</p>`}
        <div class="zt-lb">${t('what')}</div><input class="zt-in" id="ti" maxlength="200" placeholder="${t('what_ph')}">
        <div class="zt-lb">${t('more')}</div><textarea class="zt-in" id="bo" rows="3"></textarea>
        <div class="zt-lb">${t('coex')}</div><div class="zt-ppc" id="cxc"></div><button class="btn" type="button" id="cxb">+ ${t('coex_add')}</button>
        <div id="med"></div>
        <label class="zt-ck"><input type="checkbox" id="ur"> ${t('urgent')}</label>
        <div class="zc-err" id="er" hidden></div>
        <div class="zc-acts" style="margin-top:4px"><button class="btn pri" type="button" id="go">${t('send_req')}</button></div>`;
      const dk = frm.querySelector('#dk'); if (dk) dk.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; devKind = b.dataset.k; dk.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); };
      const pk = window.ZAMedia ? ZAMedia.picker((ac, bd) => call(S.token, ac, bd), { toast: UI.toast }) : null;
      if (pk) frm.querySelector('#med').appendChild(pk.el);
      let cx = []; const cxDraw = () => { frm.querySelector('#cxc').innerHTML = cx.map(p => `<span class="zt-ppx">${esc(p.name)}</span>`).join(''); };
      frm.querySelector('#cxb').onclick = () => pickPeople(S, t('coex'), sel => { sel.forEach(p => { if (!cx.some(q => q.id === p.id)) cx.push(p); }); cxDraw(); });
      const who = frm.querySelector('#who');
      if (who) {
        let tm = null;
        who.oninput = () => { execId = null; clearTimeout(tm); tm = setTimeout(async () => {
          const wl = frm.querySelector('#wl');
          try { const items = (await call(S.token, 'assignees', { q: who.value.trim() })).items || [];
            wl.innerHTML = items.slice(0, 6).map(x => `<button type="button" data-p="${x.id}" data-n="${esc(x.name)}">${esc(x.name)}<small>${esc(x.pos || '')} · ${esc(x.branch || '')}</small></button>`).join('');
            wl.querySelectorAll('[data-p]').forEach(r => r.onclick = () => { execId = +r.dataset.p; who.value = r.dataset.n; wl.innerHTML = ''; });
          } catch (x) { wl.innerHTML = `<div class="zc-err">${esc(x.message)}</div>`; }
        }, 250); };
      }
      let busy = false;
      frm.querySelector('#go').onclick = async () => {
        if (busy) return; const er = frm.querySelector('#er'); er.hidden = true;
        const title = frm.querySelector('#ti').value.trim();
        if (title.length < 3) { er.textContent = t('what'); er.hidden = false; return frm.querySelector('#ti').focus(); }
        if (pk && pk.busy()) { er.textContent = pk.waitMsg; er.hidden = false; return; }
        busy = true;
        try {
          const r = await send(S.token, 'task_new', { type, dev_kind: type === 'dev' ? devKind : undefined, title, body: frm.querySelector('#bo').value, priority: frm.querySelector('#ur').checked ? 'urgent' : 'normal', exec_emp_id: execId, client_op_id: uuid() });
          if (r && pk && pk.ids().length) { try { await call(S.token, 'media_attach', { task_id: r.id, ids: pk.ids() }); } catch (x) { UI.toast(x.message); } }
          if (r && cx.length) { try { await call(S.token, 'member_add', { id: r.id, emp_ids: cx.map(p => p.id) }); } catch (x) { UI.toast(x.message); } }
          vibe(40); el.remove(); if (r) UI.toast(t('sent') + ' · #' + r.id); done && done();
        } catch (x) { er.textContent = x.message; er.hidden = false; busy = false; }
      };
      if (preset && who) { who.value = preset.name; execId = preset.id; }
      frm.querySelector('#ti').focus();
    };
    if (preset) el.querySelector('#ty [data-ty]').click();
  }

  // ---------- картка ----------
  async function cardPage(S, id, done) {
    const el = page('№' + id, `<div id="cb">${t('loading')}</div>`, true);
    const cb = el.querySelector('#cb');
    let tk;
    const load = async () => { try { tk = (await call(S.token, 'task', { id })).task; paint(); } catch (e) { cb.innerHTML = `<div class="zc-err">${esc(e.message)}</div>`; } };
    const paint = () => {
      const a = tk.actions || [];
      const steps = ['new', 'work', 'check', 'closed'], cur = steps.indexOf(tk.status === 'cancelled' ? 'closed' : tk.status);
      const main = ['take', 'done', 'accept'].find(k => a.includes(k));
      cb.style.cssText = 'display:flex;flex-direction:column;gap:12px';
      cb.innerHTML = `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${tpx(tk)}${sp(tk.status)}${tk.priority === 'urgent' ? `<span class="pill p-er">${t('urgent')}</span>` : ''}</div>
        <h2 style="margin:0;font-size:21px;line-height:1.25">${esc(tk.title)}</h2>
        <div class="zt-steps">${steps.map((s, i) => `<div class="${i < cur ? 'd' : i === cur ? 'c' : ''}"></div>`).join('')}</div>
        ${tk.blocker ? `<div class="zc-err"><b>${t('blocker')}:</b> ${esc(tk.blocker)}</div>` : ''}
        ${tk.appr && tk.appr.state === 'pending' ? `<div style="background:var(--or-soft);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:10px">
            <div><b>${t('ap_pend')}</b> · ${tk.appr.emp ? t('ap_by') + ': ' + esc(tk.appr.emp.name) : tk.appr.who === 'pm' ? t('ap_by_pm') : t('ap_by_lead')}<div style="font-size:13.5px;color:var(--mu);margin-top:2px">${a.includes('appr_ok') ? t('ap_you') : t('ap_banner')}</div></div>
            ${a.includes('appr_ok') ? `<button class="btn pri" type="button" data-a="appr_ok" style="height:48px">${t('ap_ok')}</button><div style="display:flex;gap:8px"><button class="btn" type="button" data-a="appr_no" style="flex:1">${t('ap_no')}</button><button class="btn" type="button" data-a="appr_ask" style="flex:1">${t('ap_ask')}</button></div>` : ''}</div>`
          : tk.appr && tk.appr.by ? `<div style="font-size:13.5px;color:var(--mu)">${t(tk.appr.state === 'rejected' ? 'ap_rej' : 'ap_done')}: ${esc(tk.appr.by.name)}, ${fdt(tk.appr.at)}</div>` : ''}
        ${tk.body ? `<div class="zt-body">${esc(tk.body)}</div>` : ''}
        <div id="tmed"></div>
        <div class="zt-kv"><span>${t('author')}</span><b>${esc(tk.author && tk.author.name || '')}</b><span>${t('exec')}</span><b>${tk.exec ? esc(tk.exec.name) : t('no_exec')}</b>
          ${(tk.members || []).length || a.includes('members') ? `<span>${t('coex')}</span><span class="zt-ppc">${(tk.members || []).map(p => `<span class="zt-ppx">${esc(p.name)}${a.includes('members') ? `<button type="button" data-mrm="${p.id}">×</button>` : ''}</span>`).join('')}${a.includes('members') && !['closed', 'cancelled'].includes(tk.status) ? `<button type="button" class="zt-ppadd" id="madd">+</button>` : ''}</span>` : ''}
          ${tk.due ? `<span>${t('due')}</span><span class="${tk.overdue ? 'zt-od' : ''}">${fd(tk.due)}${tk.overdue ? ' · ' + t('overdue') : ''}</span>` : ''}</div>
        <div class="zt-acts">${main ? `<button class="btn pri" type="button" data-a="${main}">${t('a_' + main)}</button>` : ''}
          ${a.includes('return') ? `<button class="btn" type="button" data-a="return">${t('a_return')}</button>` : ''}
          ${a.includes('reopen') ? `<button class="btn" type="button" data-a="reopen">${t('a_reopen')}</button>` : ''}
          ${a.includes('cancel') ? `<button class="btn zc-dang" type="button" data-a="cancel">${t('a_cancel')}</button>` : ''}</div>
        <div class="zt-lb" style="margin:6px 0 0">${t('chat')}</div>
        ${(tk.messages || []).map(m => `<div class="zt-msg"><div class="h"><b>${esc(m.author && m.author.name || '')}</b> · ${fdt(m.at)}</div><div style="white-space:pre-wrap">${esc(m.text)}</div></div>`).join('')}
        <div class="zt-send"><textarea class="zt-in" id="mt" rows="1" placeholder="${t('msg_ph')}"></textarea><button type="button" id="ms" aria-label="${t('ok')}">${ic('send', 22)}</button></div>`;
      cb.querySelectorAll('[data-a]').forEach(b => b.onclick = () => act(b.dataset.a));
      loadMedia();
      cb.querySelectorAll('[data-mrm]').forEach(b => b.onclick = async () => { if (!confirm(t('rm_q'))) return; try { tk = (await call(S.token, 'member_remove', { id: tk.id, emp_id: +b.dataset.mrm })).task; paint(); } catch (e) { UI.toast(e.message); } });
      const ma = cb.querySelector('#madd'); if (ma) ma.onclick = () => pickPeople(S, t('coex'), async sel => { if (!sel.length) return; try { tk = (await call(S.token, 'member_add', { id: tk.id, emp_ids: sel.map(p => p.id) })).task; paint(); UI.toast(t('added')); } catch (e) { UI.toast(e.message); } });
      cb.querySelector('#ms').onclick = async () => {
        const txt = cb.querySelector('#mt').value.trim(); if (!txt) return;
        try { const r = await send(S.token, 'msg_add', { id: tk.id, text: txt, client_op_id: uuid() }); if (r) { tk = r.task; paint(); } else cb.querySelector('#mt').value = ''; }
        catch (e) { UI.toast(e.message); }
      };
    };
    const loadMedia = async () => {
      const box = cb.querySelector('#tmed'); if (!box || !window.ZAMedia) return;
      const c2 = (ac, bd) => call(S.token, ac, bd);
      let items = [];
      try { items = (await c2('media_list', { task_id: tk.id })).items || []; } catch (e) { return; }
      box.innerHTML = ''; box.style.cssText = 'display:flex;flex-direction:column;gap:10px';
      if (items.length) box.appendChild(ZAMedia.grid(items, async m => { try { await c2('media_delete', { id: m.id }); } catch (e) { UI.toast(e.message); } loadMedia(); }));
      if (!['closed', 'cancelled'].includes(tk.status)) {
        const pk = ZAMedia.picker(c2, { toast: UI.toast, onUploaded: async m => { try { await c2('media_attach', { task_id: tk.id, ids: [m.id] }); } catch (e) { UI.toast(e.message); } } });
        box.appendChild(pk.el);
      }
    };
    const move = async (to, extra) => {
      try { const r = await send(S.token, 'task_move', Object.assign({ id: tk.id, to }, extra || {})); vibe(40); if (r) { tk = r.task; paint(); } done && done(); }
      catch (e) { UI.toast(e.message); }
    };
    const act = k => {
      if (k === 'appr_ok' || k === 'appr_no' || k === 'appr_ask') {
        const need = k !== 'appr_ok';
        const w = page(t(k.replace('appr_', 'ap_')), `<div class="zt-lb">${t(k === 'appr_ok' ? 'ap_cmt' : k === 'appr_no' ? 'ap_reason' : 'ap_q')}</div><textarea class="zt-in" id="rs" rows="4"></textarea>
          <div class="zc-acts"><button class="btn pri" type="button" id="ok">${t(k.replace('appr_', 'ap_'))}</button></div>`);
        w.querySelector('#rs').focus();
        w.querySelector('#ok').onclick = async () => {
          const v = w.querySelector('#rs').value.trim(); if (need && !v) return w.querySelector('#rs').focus();
          try { const r = await call(S.token, 'task_appr', { id: tk.id, decision: k.slice(5), comment: v }); w.remove(); vibe(40); tk = r.task; paint(); done && done(); }
          catch (e) { UI.toast(e.message); }
        };
        return;
      }
      if (k === 'return' || k === 'cancel') {
        const w = page(t('a_' + k), `<div class="zt-lb">${t('reason')}</div><textarea class="zt-in" id="rs" rows="4"></textarea>
          <div class="zc-acts"><button class="btn pri" type="button" id="ok">${t('ok')}</button></div>`);
        w.querySelector('#rs').focus();
        w.querySelector('#ok').onclick = () => { const v = w.querySelector('#rs').value.trim(); if (!v) return w.querySelector('#rs').focus(); w.remove(); move(k, { comment: v }); };
        return;
      }
      move(k);
    };
    load();
  }


  // ---------- push-сповіщення ----------
  const API = String((window.ZA_CONFIG || {}).API_BASE || '').replace(/\/zenit-oblik\/?$/, '/zenit-crm');
  const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent);
  function keyBytes(k) { const p = '='.repeat((4 - k.length % 4) % 4); const b = atob((k + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, c => c.charCodeAt(0)); }
  async function saveAuth(S) {
    if (!S || !S.token || !('caches' in window)) return;
    try { const c = await caches.open('zacrm-auth'); await c.put('/__zacrm_auth', new Response(JSON.stringify({ api: API, token: S.token, lang: L() }), { headers: { 'Content-Type': 'application/json' } })); } catch (e) {}
  }
  async function pushInfo(S) {
    const info = { supported: pushSupported(), perm: window.Notification ? Notification.permission : 'denied', key: null, on: false, local: false };
    if (!info.supported || !S || !S.token || S.pending) return info;
    try { const d = await call(S.token, 'push_key'); info.key = d.key; info.on = d.on; } catch (e) {}
    try { const reg = await navigator.serviceWorker.ready; info.local = !!(await reg.pushManager.getSubscription()); } catch (e) {}
    return info;
  }
  async function pushEnable(S, quiet) {
    const info = await pushInfo(S);
    if (!info.supported) { if (!quiet) UI.toast(isIOS() ? t('push_ios') : t('push_denied')); return false; }
    if (!info.key) { if (!quiet) UI.toast(t('push_nokey')); return false; }
    const perm = Notification.permission === 'granted' ? 'granted' : (quiet ? Notification.permission : await Notification.requestPermission());
    if (perm !== 'granted') { if (!quiet) UI.toast(t('push_denied')); return false; }
    await saveAuth(S);
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    // ключ сервера змінився — перепідписатися
    if (sub && sub.options && sub.options.applicationServerKey) {
      const cur = new Uint8Array(sub.options.applicationServerKey), want = keyBytes(info.key);
      if (cur.length !== want.length || cur.some((x, i) => x !== want[i])) { try { await sub.unsubscribe(); } catch (e) {} sub = null; }
    }
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(info.key) });
    const j = sub.toJSON();
    await call(S.token, 'push_sub', { endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, ua: navigator.userAgent.slice(0, 300) });
    if (!quiet) { UI.toast(t('push_ok')); vibe(40); }
    return true;
  }
  async function pushDisable(S) {
    try { const reg = await navigator.serviceWorker.ready; const sub = await reg.pushManager.getSubscription(); if (sub) { await call(S.token, 'push_unsub', { endpoint: sub.endpoint }); await sub.unsubscribe(); } } catch (e) {}
    UI.toast(t('push_off_ok'));
  }
  // рядок у профілі
  const baseButtons = ZACRM.profileButtons, baseBind = ZACRM.bindProfile;
  ZACRM.profileButtons = S => baseButtons(S) + (S && S.token && !S.pending ? `<button class="zc-li" type="button" data-zc="push">${ic('bell')}<span>${t('push')}</span><span class="r" id="zcpush">…</span></button><button class="zc-li" type="button" data-zc="ptest" style="display:none">${ic('send')}<span>${t('push_test')}</span></button>` : '');
  ZACRM.bindProfile = (root, S) => {
    baseBind(root, S);
    const b = root.querySelector('[data-zc=push]'); if (!b) return;
    const tb = root.querySelector('[data-zc=ptest]');
    const paint = async () => { const i = await pushInfo(S); const on = i.supported && i.perm === 'granted' && i.on && i.local; const r = root.querySelector('#zcpush'); if (r) r.textContent = on ? t('push_on') : t('push_off'); if (tb) tb.style.display = on ? "" : "none"; return on; };
    if (tb) tb.onclick = async () => { try { await call(S.token, 'push_test'); UI.toast(t('push_test_ok')); } catch (e) { UI.toast(e.message); } };
    paint();
    b.onclick = async () => { const on = await paint(); try { if (on) await pushDisable(S); else await pushEnable(S, false); } catch (e) { UI.toast(e.message); } paint(); };
  };
  P.bell = '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>';
  async function pushBanner(v, S) {
    await saveAuth(S);
    const i = await pushInfo(S);
    if (!i.key) return;
    if (i.supported && i.perm === 'granted') { if (!i.on || !i.local) pushEnable(S, true).catch(() => {}); return; }   // тихо відновити підписку
    if (i.perm === 'denied' && i.supported) return;
    const box = document.createElement('div'); box.className = 'zt-q'; box.style.cssText = 'background:var(--or-soft);color:var(--ink);flex-wrap:wrap';
    box.innerHTML = i.supported ? `${ic('bell', 18)}<span style="flex:1">${t('push_ask')}</span><button class="btn sm pri" type="button">${t('push_btn')}</button>` : `${ic('bell', 18)}<span style="flex:1">${isIOS() ? t('push_ios') : t('push_denied')}</span>`;
    const anchor = v.querySelector('#ztn'); if (anchor) anchor.after(box);
    const btn = box.querySelector('button'); if (btn) btn.onclick = async () => { try { if (await pushEnable(S, false)) box.remove(); } catch (e) { UI.toast(e.message); } };
  }
  window.addEventListener('hashchange', () => { if (/^#tasks/.test(location.hash)) location.reload(); });
  window.addEventListener('online', () => { try { const S = JSON.parse(localStorage.getItem('za-emp') || 'null'); if (S && S.token) flush(S.token); } catch (e) {} });
  Object.assign(window.ZACRM, { taskCreate: (S, roles, done) => createPage(S, roles, done), taskNew: (S, p, done) => createPage(S, [], done, p), taskOpen: cardPage, tasksView: view, tasksLabel: () => t('tab'), tasksBadge: badge, flush, pushEnable, saveAuth });
})();
