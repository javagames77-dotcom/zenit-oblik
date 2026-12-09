// Зеніт-Авто · кабінет · розділ «Користувачі» (адмін) · v1.0
(function () {
  'use strict';
  const TX = {
    uk: {
      title: 'Користувачі', lead: 'Співробітники з «обліку», ролі в кабінеті, гості-підрядники.', emps: 'Співробітники', guests: 'Гості', oadm: 'Адмінка «облік»',
      search: 'Пошук: ПІБ або табельний', all_br: 'Усі філії', all_roles: 'Усі ролі', name: 'ПІБ', tab: 'Таб.', pos: 'Посада', branch: 'Філія',
      manager: 'Керівник', roles: 'Ролі', phone: 'Телефон', linked: 'прив’язано', pending: 'чекає охорону', none: 'немає', total: 'Всього',
      prev: 'Назад', next: 'Далі', empty: 'Нікого не знайдено', loading: 'Завантаження…',
      auto: 'автоматично', add_role: 'Додати роль', add: 'Додати', type: 'Вид заявок', branches: 'Філії (порожньо — усі)', remove_q: 'Зняти роль?',
      set_mgr: 'Змінити', no_mgr: 'не вказано', mgr_find: 'Почніть вводити ПІБ або табельний', mgr_clear: 'Прибрати керівника', team: 'Підлеглих',
      pw: 'Запасний пароль', pw_has: 'встановлено', pw_none: 'немає', pw_set: 'Встановити', pw_remove: 'Прибрати', pw_hint: 'Щонайменше 12 символів. Вхід за паролем — лише на крайній випадок; кожен такий вхід бачать адміни й керівництво.',
      pw_cab: 'Доступно лише тим, у кого є роль у кабінеті.', lost: 'Телефон втрачено', lost_q: 'Відв’язати телефон і закрити всі входи співробітника? Буде створено нове посилання на 72 години.',
      lost_ok: 'Телефон відв’язано. Нове посилання:', copy: 'Скопіювати', sessions: 'Входи на комп’ютерах', no_sess: 'Немає', logout: 'Вийти',
      close: 'Закрити', save: 'Зберегти', cancel: 'Скасувати', saved: 'Збережено', yes: 'Так',
      g_add: 'Додати гостя', g_name: 'ПІБ', g_company: 'Організація', g_phone: 'Телефон', g_login: 'Логін', g_pass: 'Пароль', g_pass_keep: 'залиште порожнім, щоб не змінювати',
      g_valid: 'Доступ до', g_roles: 'Що робить', g_dev: 'Доробки 1С і сайту (розробник)', g_exec: 'Заявки (виконавець)', g_active: 'діє', g_off: 'закрито',
      g_block: 'Заблокувати', g_unblock: 'Розблокувати', g_edit: 'Гість',
      oa_lead: 'Хто може входити в адмінку «облік» (співробітники, пристрої, прохідні, звіти). Входять через телефон: QR на сторінці адмінки → застосунок → «Підтвердити».', oa_add: 'Дати доступ', oa_admin: 'Адмін — усе', oa_sb: 'Служба безпеки', oa_manager: 'Керівник філії', oa_off: 'Вимкнути', oa_on: 'Увімкнути', oa_off_q: 'Вимкнути доступ? Людина одразу вийде з адмінки на всіх комп’ютерах.', oa_nolink: 'не прив’язано', oa_last: 'Останній вхід', oa_hint: 'Знайдіть співробітника — доступ з’явиться одразу. Пароль не потрібен: вхід тільки через телефон.', o_login: 'Логін адмінки', o_role: 'Роль', o_emp: 'Співробітник', o_link: 'Пов’язати', o_unlink: 'Відв’язати', o_lead: 'Пов’яжіть облікові записи адмінки «облік» зі співробітниками — тоді вони входитимуть в адмінку через застосунок.',
      t_it: 'IT', t_aho: 'АГЧ', t_car: 'Ремонт машини', blocked: 'заблоковано'
    },
    ru: {
      title: 'Пользователи', lead: 'Сотрудники из «обліку», роли в кабинете, гости-подрядчики.', emps: 'Сотрудники', guests: 'Гости', oadm: 'Админка «облік»',
      search: 'Поиск: ФИО или табельный', all_br: 'Все филиалы', all_roles: 'Все роли', name: 'ФИО', tab: 'Таб.', pos: 'Должность', branch: 'Филиал',
      manager: 'Руководитель', roles: 'Роли', phone: 'Телефон', linked: 'привязан', pending: 'ждёт охрану', none: 'нет', total: 'Всего',
      prev: 'Назад', next: 'Дальше', empty: 'Никого не найдено', loading: 'Загрузка…',
      auto: 'автоматически', add_role: 'Добавить роль', add: 'Добавить', type: 'Вид заявок', branches: 'Филиалы (пусто — все)', remove_q: 'Снять роль?',
      set_mgr: 'Изменить', no_mgr: 'не указан', mgr_find: 'Начните вводить ФИО или табельный', mgr_clear: 'Убрать руководителя', team: 'Подчинённых',
      pw: 'Запасной пароль', pw_has: 'установлен', pw_none: 'нет', pw_set: 'Установить', pw_remove: 'Убрать', pw_hint: 'Не меньше 12 символов. Вход по паролю — только на крайний случай; каждый такой вход видят админы и руководство.',
      pw_cab: 'Доступно только тем, у кого есть роль в кабинете.', lost: 'Телефон втрачено', lost_q: 'Отвязать телефон и закрыть все входы сотрудника? Будет создана новая ссылка на 72 часа.',
      lost_ok: 'Телефон отвязан. Новая ссылка:', copy: 'Скопировать', sessions: 'Входы на компьютерах', no_sess: 'Нет', logout: 'Выйти',
      close: 'Закрыть', save: 'Сохранить', cancel: 'Отмена', saved: 'Сохранено', yes: 'Да',
      g_add: 'Добавить гостя', g_name: 'ФИО', g_company: 'Организация', g_phone: 'Телефон', g_login: 'Логин', g_pass: 'Пароль', g_pass_keep: 'оставьте пустым, чтобы не менять',
      g_valid: 'Доступ до', g_roles: 'Что делает', g_dev: 'Доработки 1С и сайта (разработчик)', g_exec: 'Заявки (исполнитель)', g_active: 'действует', g_off: 'закрыт',
      g_block: 'Заблокировать', g_unblock: 'Разблокировать', g_edit: 'Гость',
      oa_lead: 'Кто может входить в админку «облік» (сотрудники, устройства, проходные, отчёты). Входят через телефон: QR на странице админки → приложение → «Подтвердить».', oa_add: 'Дать доступ', oa_admin: 'Админ — всё', oa_sb: 'Служба безопасности', oa_manager: 'Руководитель филиала', oa_off: 'Отключить', oa_on: 'Включить', oa_off_q: 'Отключить доступ? Человек сразу выйдет из админки на всех компьютерах.', oa_nolink: 'не привязано', oa_last: 'Последний вход', oa_hint: 'Найдите сотрудника — доступ появится сразу. Пароль не нужен: вход только через телефон.', o_login: 'Логин админки', o_role: 'Роль', o_emp: 'Сотрудник', o_link: 'Связать', o_unlink: 'Отвязать', o_lead: 'Свяжите учётки админки «облік» с сотрудниками — тогда они будут входить в админку через приложение.',
      t_it: 'IT', t_aho: 'АХО', t_car: 'Ремонт машины', blocked: 'заблокирован'
    }
  };
  const GRANTABLE = ['pm', 'dev', 'exec', 'lead', 'sb', 'hr', 'admin'];
  const AUTO = ['emp', 'head', 'driver'];

  function mount(m, ctx) {
    const { web, esc, ic, lang, tr } = ctx;
    const t = k => TX[lang()][k] || TX.uk[k] || k;
    const nm = o => (lang() === 'ru' ? o.name_ru : o.name_uk) || o.name_uk || o.name || '';
    const rp = r => `<span class="pill ${AUTO.includes(r) ? 'p-mu' : r === 'admin' ? 'p-er' : 'p-bl'}">${esc(tr('r_' + r))}</span>`;
    const st = { tab: 'emps', q: '', br: '', role: '', page: 1, branches: [] };
    const fdt = s => s ? new Date(s).toLocaleString(lang() === 'ru' ? 'ru-RU' : 'uk-UA', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
    const brName = id => { const b = st.branches.find(x => x.id === id); return b ? (lang() === 'ru' ? b.name_ru : b.name_uk) : id; };
    const scopeTxt = g => g.role !== 'exec' ? '' : ` · ${t('t_' + (g.scope && g.scope.type))}${g.scope && g.scope.branches && g.scope.branches.length ? ' · ' + g.scope.branches.map(brName).join(', ') : ''}`;

    m.innerHTML = `<h1>${t('title')}</h1><p class="lead">${t('lead')}</p>
      <div class="tabs2" id="ut">${['emps', 'hr', 'guests', 'oadm'].map(k => `<button data-t="${k}" class="${st.tab === k ? 'on' : ''}">${t(k)}</button>`).join('')}</div>
      <div id="ub"></div>`;
    const body = m.querySelector('#ub');
    m.querySelector('#ut').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; st.tab = b.dataset.t; m.querySelectorAll('#ut button').forEach(x => x.classList.toggle('on', x === b)); show(); };

    web('branches').then(d => { st.branches = d.items || []; if (st.tab === 'emps') show(); }).catch(() => {});
    show();
    function show() { ({ emps: emps, hr: hr, guests: guests, oadm: oadm })[st.tab](); }

    // ---------- співробітники ----------
    function emps() {
      body.innerHTML = `<div class="ctl" style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px">
          <input class="in" id="uq" placeholder="${t('search')}" value="${esc(st.q)}" style="width:280px">
          <select class="in" id="ubr" style="width:auto"><option value="">${t('all_br')}</option>${st.branches.map(b => `<option value="${b.id}" ${String(st.br) === String(b.id) ? 'selected' : ''}>${esc(lang() === 'ru' ? b.name_ru : b.name_uk)}</option>`).join('')}</select>
          <select class="in" id="urole" style="width:auto"><option value="">${t('all_roles')}</option>${AUTO.concat(GRANTABLE).map(r => `<option value="${r}" ${st.role === r ? 'selected' : ''}>${esc(tr('r_' + r))}</option>`).join('')}</select>
        </div><div class="card" style="overflow:auto"><div id="ul" style="padding:14px">${t('loading')}</div></div><div id="upg" style="display:flex;gap:10px;align-items:center;margin-top:10px"></div>`;
      let tm = null;
      body.querySelector('#uq').oninput = e => { clearTimeout(tm); tm = setTimeout(() => { st.q = e.target.value.trim(); st.page = 1; list(); }, 300); };
      body.querySelector('#ubr').onchange = e => { st.br = e.target.value; st.page = 1; list(); };
      body.querySelector('#urole').onchange = e => { st.role = e.target.value; st.page = 1; list(); };
      list();
    }
    async function list() {
      const box = body.querySelector('#ul'), pg = body.querySelector('#upg'); if (!box) return;
      try {
        const d = await web('users', { q: st.q, branch_id: st.br, role: st.role, page: st.page, size: 50 });
        const items = d.items || [];
        box.style.padding = items.length ? '0' : '14px';
        box.innerHTML = items.length ? `<table class="tb"><thead><tr><th>${t('name')}</th><th>${t('tab')}</th><th>${t('pos')}</th><th>${t('branch')}</th><th>${t('manager')}</th><th>${t('roles')}</th><th>${t('phone')}</th></tr></thead><tbody>
          ${items.map(u => `<tr data-id="${u.id}"><td><b>${esc(nm(u))}</b>${u.blocked ? ` <span class="pill p-er">${t('blocked')}</span>` : ''}</td><td class="mono">${esc(u.tab)}</td>
            <td>${esc(lang() === 'ru' ? u.pos_ru : u.pos_uk)}</td><td>${esc(lang() === 'ru' ? u.branch_ru : u.branch_uk)}</td><td>${esc(u.manager_uk || '')}</td>
            <td><div class="pills">${(u.roles || []).map(rp).join('')}</div></td>
            <td>${u.phone ? `<span class="pill p-ok">${t('linked')}</span>` : u.pending ? `<span class="pill p-wa">${t('pending')}</span>` : `<span class="pill p-mu">${t('none')}</span>`}</td></tr>`).join('')}
          </tbody></table>` : t('empty');
        box.querySelectorAll('tr[data-id]').forEach(r => r.onclick = () => card(+r.dataset.id));
        const pages = Math.max(1, Math.ceil((d.total || 0) / 50));
        pg.innerHTML = `<span style="color:var(--mu)">${t('total')}: ${d.total || 0}</span><span style="flex:1"></span>
          <button class="btn sm" id="pp" ${st.page <= 1 ? 'disabled' : ''}>${t('prev')}</button><span>${st.page} / ${pages}</span><button class="btn sm" id="pn" ${st.page >= pages ? 'disabled' : ''}>${t('next')}</button>`;
        pg.querySelector('#pp').onclick = () => { st.page--; list(); };
        pg.querySelector('#pn').onclick = () => { st.page++; list(); };
      } catch (e) { box.innerHTML = `<div class="err">${esc(e.message)}</div>`; }
    }

    // ---------- картка співробітника ----------
    async function card(id) {
      let u;
      try { u = (await web('user_get', { emp_id: id })).user; } catch (e) { return UI.toast(e.message); }
      const md = UI.modal(`<div id="uc"></div>`);
      md.el.style.width = 'min(760px,100%)';
      const el = md.el.querySelector('#uc');
      const paint = () => {
        const cab = (u.roles || []).some(r => !['emp', 'driver'].includes(r));
        el.innerHTML = `<div style="display:flex;gap:12px;align-items:flex-start"><div style="flex:1"><h2 style="margin:0">${esc(nm(u))}</h2>
            <p style="margin:2px 0 0">${t('tab')} <span class="mono">${esc(u.tab)}</span> · ${esc(lang() === 'ru' ? u.pos_ru : u.pos_uk)} · ${esc(lang() === 'ru' ? u.branch_ru : u.branch_uk)}</p></div>
            <button class="btn sm" data-close>${t('close')}</button></div>
          <div class="kv" style="margin-top:16px">
            <span>${t('phone')}</span><span>${u.phone ? `<span class="pill p-ok">${t('linked')}</span>` : u.pending ? `<span class="pill p-wa">${t('pending')}</span>` : `<span class="pill p-mu">${t('none')}</span>`}
              ${u.phone || u.pending ? ` <button class="btn sm" id="lost" style="margin-left:8px">${t('lost')}</button>` : ''}</span>
            <span>${t('manager')}</span><span>${u.manager_uk ? esc(u.manager_uk) + ` <span class="mono" style="color:var(--mu)">${esc(u.manager_tab || '')}</span>` : `<span style="color:var(--mu)">${t('no_mgr')}</span>`}
              <button class="btn sm" id="mg" style="margin-left:8px">${t('set_mgr')}</button>${u.team ? ` <span style="color:var(--mu);margin-left:8px">${t('team')}: ${u.team}</span>` : ''}</span>
          </div><div id="mgb"></div>
          <h3 style="margin:18px 0 8px">${t('roles')}</h3>
          <div class="pills" style="margin-bottom:8px">${(u.roles || []).filter(r => AUTO.includes(r)).map(rp).join('')}<span style="color:var(--mu);font-size:13px;align-self:center">${t('auto')}</span></div>
          ${(u.grants || []).map(g => `<div class="sess"><div class="t"><b>${esc(tr('r_' + g.role))}${esc(scopeTxt(g))}</b><span>${fdt(g.at)}</span></div><button class="btn sm" data-rm="${g.id}">${ic('x')}</button></div>`).join('')}
          <div class="card" style="padding:12px;margin-top:8px;display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">
            <label class="f">${t('add_role')}<select class="in" id="gr" style="width:auto">${GRANTABLE.map(r => `<option value="${r}">${esc(tr('r_' + r))}</option>`).join('')}</select></label>
            <label class="f" id="gtl">${t('type')}<select class="in" id="gt" style="width:auto"><option value="it">${t('t_it')}</option><option value="aho">${t('t_aho')}</option><option value="car">${t('t_car')}</option></select></label>
            <button class="btn pri" id="ga">${t('add')}</button>
            <div id="gbl" style="width:100%"><div style="font-size:14px;font-weight:600;margin-bottom:6px">${t('branches')}</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px 14px">${st.branches.map(b => `<label class="chk" style="font-size:14px"><input type="checkbox" value="${b.id}"> ${esc(lang() === 'ru' ? b.name_ru : b.name_uk)}</label>`).join('')}</div></div>
          </div>
          <h3 style="margin:18px 0 8px">${t('pw')}: <span class="pill ${u.has_password ? 'p-wa' : 'p-mu'}">${u.has_password ? t('pw_has') : t('pw_none')}</span></h3>
          ${cab ? `<div style="display:flex;gap:10px;flex-wrap:wrap"><input class="in" id="pw" type="password" autocomplete="new-password" style="width:260px"><button class="btn" id="pws">${t('pw_set')}</button>${u.has_password ? `<button class="btn" id="pwr">${t('pw_remove')}</button>` : ''}</div>
            <p style="font-size:13px;margin:6px 0 0">${t('pw_hint')}</p>` : `<p style="font-size:13px;margin:0">${t('pw_cab')}</p>`}
          <h3 style="margin:18px 0 8px">${t('sessions')}</h3>
          ${(u.sessions || []).length ? u.sessions.map(s => `<div class="sess"><div class="t"><b>${s.target === 'cabinet' ? tr('cab_t') : tr('adm_t')}${s.via === 'password' ? ` <span class="pill p-wa">${tr('by_password')}</span>` : ''}</b>
              <span>${esc(s.device || '')}${s.ip ? ' · ' + esc(s.ip) : ''} · ${fdt(s.created)}</span></div><button class="btn sm" data-sid="${esc(s.id)}">${t('logout')}</button></div>`).join('') : `<p style="margin:0">${t('no_sess')}</p>`}`;
        const reload = async () => { try { u = (await web('user_get', { emp_id: id })).user; paint(); list(); } catch (e) { UI.toast(e.message); } };
        const gr = el.querySelector('#gr'), sync = () => { const ex = gr.value === 'exec'; el.querySelector('#gtl').style.display = ex ? '' : 'none'; el.querySelector('#gbl').style.display = ex ? '' : 'none'; };
        gr.onchange = sync; sync();
        el.querySelector('#ga').onclick = async () => {
          const scope = gr.value === 'exec' ? { type: el.querySelector('#gt').value, branches: [...el.querySelectorAll('#gbl input:checked')].map(x => +x.value) } : {};
          try { u = (await web('grant_add', { emp_id: id, role: gr.value, scope })).user; paint(); list(); UI.toast(t('saved')); } catch (e) { UI.toast(e.message); }
        };
        el.querySelectorAll('[data-rm]').forEach(b => b.onclick = async () => {
          if (!confirm(t('remove_q'))) return;
          try { await web('grant_remove', { id: +b.dataset.rm }); reload(); } catch (e) { UI.toast(e.message); }
        });
        el.querySelectorAll('[data-sid]').forEach(b => b.onclick = async () => { try { await web('session_revoke', { emp_id: id, id: b.dataset.sid }); reload(); } catch (e) { UI.toast(e.message); } });
        const pws = el.querySelector('#pws');
        if (pws) pws.onclick = async () => { try { await web('set_password', { emp_id: id, password: el.querySelector('#pw').value }); UI.toast(t('saved')); reload(); } catch (e) { UI.toast(e.message); } };
        const pwr = el.querySelector('#pwr');
        if (pwr) pwr.onclick = async () => { try { await web('password_remove', { emp_id: id }); reload(); } catch (e) { UI.toast(e.message); } };
        const lost = el.querySelector('#lost');
        if (lost) lost.onclick = async () => {
          if (!confirm(t('lost_q'))) return;
          try {
            const d = await web('phone_lost', { emp_id: id });
            await reload();
            el.insertAdjacentHTML('afterbegin', `<div class="card" style="padding:12px;margin-bottom:12px;background:var(--ok-bg)"><b>${t('lost_ok')}</b><div class="mono" style="margin:6px 0;word-break:break-all">${esc(d.link)}</div><button class="btn sm" id="cp">${t('copy')}</button></div>`);
            el.querySelector('#cp').onclick = () => UI.copy(d.link, t('saved'));
          } catch (e) { UI.toast(e.message); }
        };
        el.querySelector('#mg').onclick = () => pickEmp(el.querySelector('#mgb'), async (mid) => {
          try { u = (await web('set_manager', { emp_id: id, manager_id: mid })).user; paint(); list(); UI.toast(t('saved')); } catch (e) { UI.toast(e.message); }
        }, true);
      };
      paint();
    }
    // пошук співробітника (для керівника та адмінки)
    function pickEmp(box, onPick, allowClear) {
      box.innerHTML = `<div class="card" style="padding:12px;margin-top:10px;display:flex;flex-direction:column;gap:8px">
        <input class="in" id="pq" placeholder="${t('mgr_find')}">${allowClear ? `<div><button class="btn sm" id="pc">${t('mgr_clear')}</button></div>` : ''}<div id="pr"></div></div>`;
      const q = box.querySelector('#pq'), r = box.querySelector('#pr'); q.focus(); let tm = null;
      q.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => {
        if (q.value.trim().length < 2) { r.innerHTML = ''; return; }
        try {
          const d = await web('emp_search', { q: q.value.trim() });
          r.innerHTML = (d.items || []).map(x => `<div class="sess" style="cursor:pointer" data-p="${x.id}"><div class="t"><b>${esc(x.name_uk)}</b><span>${esc(x.tab)} · ${esc(x.pos_uk || '')} · ${esc(x.branch_uk || '')}</span></div></div>`).join('') || `<p style="margin:0">${t('empty')}</p>`;
          r.querySelectorAll('[data-p]').forEach(x => x.onclick = () => onPick(+x.dataset.p));
        } catch (e) { r.innerHTML = `<div class="err">${esc(e.message)}</div>`; }
      }, 250); };
      const pc = box.querySelector('#pc'); if (pc) pc.onclick = () => onPick(null);
    }

    // ---------- гості ----------
    async function guests() {
      body.innerHTML = `<div style="margin-bottom:12px"><button class="btn pri" id="gadd">${ic('plus')} ${t('g_add')}</button></div><div class="card" style="overflow:auto"><div id="gl" style="padding:14px">${t('loading')}</div></div>`;
      body.querySelector('#gadd').onclick = () => guestForm(null);
      try {
        const items = (await web('guests')).items || [];
        const box = body.querySelector('#gl'); box.style.padding = items.length ? '0' : '14px';
        box.innerHTML = items.length ? `<table class="tb"><thead><tr><th>${t('g_name')}</th><th>${t('g_company')}</th><th>${t('g_login')}</th><th>${t('g_valid')}</th><th>${t('roles')}</th><th></th></tr></thead><tbody>
          ${items.map(g => `<tr data-id="${g.id}"><td><b>${esc(g.name)}</b></td><td>${esc(g.company || '')}</td><td class="mono">${esc(g.login || '')}</td><td>${esc(g.valid_to)}</td>
            <td><div class="pills">${(g.roles || []).map(rp).join('')}</div></td><td>${g.active ? `<span class="pill p-ok">${t('g_active')}</span>` : `<span class="pill p-mu">${t('g_off')}</span>`}</td></tr>`).join('')}</tbody></table>` : t('empty');
        box.querySelectorAll('tr[data-id]').forEach(r => r.onclick = () => guestForm(+r.dataset.id));
      } catch (e) { body.querySelector('#gl').innerHTML = `<div class="err">${esc(e.message)}</div>`; }
    }
    async function guestForm(id) {
      let g = { name: '', company: '', phone: '', login: '', valid_to: '', grants: [], blocked: false };
      if (id) { try { g = (await web('guest_get', { id })).guest; } catch (e) { return UI.toast(e.message); } }
      const has = r => (g.grants || []).some(x => x.role === r);
      const md = UI.modal(`<h2>${id ? t('g_edit') : t('g_add')}</h2><form id="gf" style="display:flex;flex-direction:column;gap:10px">
        <label class="f">${t('g_name')}<input class="in" name="name" value="${esc(g.name)}" required></label>
        <label class="f">${t('g_company')}<input class="in" name="company" value="${esc(g.company || '')}"></label>
        <label class="f">${t('g_phone')}<input class="in" name="phone" value="${esc(g.phone || '')}"></label>
        <label class="f">${t('g_login')}<input class="in" name="login" value="${esc(g.login || '')}" autocomplete="off" required></label>
        <label class="f">${t('g_pass')}${id ? ` <span style="font-weight:400;color:var(--mu)">(${t('g_pass_keep')})</span>` : ''}<input class="in" name="password" type="password" autocomplete="new-password" ${id ? '' : 'required'}></label>
        <label class="f">${t('g_valid')}<input class="in" name="valid_to" type="date" value="${esc(g.valid_to || '')}" required></label>
        <div class="f">${t('g_roles')}<label class="chk"><input type="checkbox" name="dev" ${has('dev') ? 'checked' : ''}> ${t('g_dev')}</label><label class="chk"><input type="checkbox" name="exec" ${has('exec') ? 'checked' : ''}> ${t('g_exec')}</label></div>
        <div class="err" id="ge" hidden></div>
        <div class="acts">${id ? `<button class="btn" type="button" id="gb">${g.blocked ? t('g_unblock') : t('g_block')}</button>` : ''}<span style="flex:1"></span><button class="btn" type="button" data-close>${t('cancel')}</button><button class="btn pri" type="submit">${t('save')}</button></div></form>`);
      const f = md.el.querySelector('#gf');
      f.onsubmit = async e => {
        e.preventDefault();
        const roles = ['dev', 'exec'].filter(r => f[r].checked);
        try {
          await web('guest_save', { id: id || null, name: f.name.value, company: f.company.value, phone: f.phone.value, login: f.login.value, password: f.password.value, valid_to: f.valid_to.value, roles });
          md.close(); UI.toast(t('saved')); guests();
        } catch (x) { const er = md.el.querySelector('#ge'); er.textContent = x.message; er.hidden = false; }
      };
      const gb = md.el.querySelector('#gb');
      if (gb) gb.onclick = async () => { try { await web('guest_block', { id, blocked: !g.blocked }); md.close(); guests(); } catch (e) { UI.toast(e.message); } };
    }

    // ---------- доступ до адмінки «облік» ----------
    // ---------- кадри й керівники ----------
    async function hr() {
      const ru = lang() === 'ru';
      const H = ru ? { st: 'Синхронизация с кадрами', never: 'ещё не было', last: 'Последняя', ok: 'успешно', fail: 'не удалась', url: 'Адрес списка кадров', url_set: 'указан', url_no: 'не указан', url_ph: 'https://… (вставьте ссылку на employees.json)', save: 'Сохранить', run: 'Обновить сейчас', run_ok: 'Запрос отправлен — обновится в течение 15 минут', night: 'Каждую ночь в', k_act: 'Работают', k_mgr: 'С руководителем', k_no: 'Без руководителя', k_req: 'Ждут подтверждения', k_new: 'Новые в кадрах', dis_h: 'Ждут подтверждения увольнения', dis_p: 'За один раз из кадров пришло слишком много увольнений — проверьте, что это правда.', dis_go: 'Уволить', no_h: 'Без руководителя', no_p: 'Сотрудники сами выбирают руководителя в приложении («Кто ваш руководитель?»), руководитель подтверждает. Оставшихся назначьте здесь.', assign: 'Назначить', hint: 'в кадрах', req: 'ждёт подтверждения от', new_h: 'Новые в кадрах', new_p: 'Есть в кадрах, нет в «облік». Добавьте в админке «облік» — при следующей синхронизации свяжутся сами.', pr_h: 'Проблемы', ch_h: 'Последние изменения', q: 'Поиск', all_br: 'Все филиалы', pick: 'Руководитель для', none: '—', more: 'Показать все' }
        : { st: 'Синхронізація з кадрами', never: 'ще не було', last: 'Остання', ok: 'успішно', fail: 'не вдалася', url: 'Адреса списку кадрів', url_set: 'вказана', url_no: 'не вказана', url_ph: 'https://… (вставте посилання на employees.json)', save: 'Зберегти', run: 'Оновити зараз', run_ok: 'Запит надіслано — оновиться протягом 15 хвилин', night: 'Щоночі о', k_act: 'Працюють', k_mgr: 'З керівником', k_no: 'Без керівника', k_req: 'Чекають підтвердження', k_new: 'Нові в кадрах', dis_h: 'Чекають підтвердження звільнення', dis_p: 'За один раз з кадрів прийшло забагато звільнень — перевірте, що це правда.', dis_go: 'Звільнити', no_h: 'Без керівника', no_p: 'Співробітники самі обирають керівника в застосунку («Хто ваш керівник?»), керівник підтверджує. Тих, хто лишився, призначте тут.', assign: 'Призначити', hint: 'у кадрах', req: 'чекає підтвердження від', new_h: 'Нові в кадрах', new_p: 'Є в кадрах, немає в «облік». Додайте в адмінці «облік» — під час наступної синхронізації зв’яжуться самі.', pr_h: 'Проблеми', ch_h: 'Останні зміни', q: 'Пошук', all_br: 'Усі філії', pick: 'Керівник для', none: '—', more: 'Показати всіх' };
      body.innerHTML = t('loading');
      let D; try { D = await web('hr_panel'); } catch (e) { body.innerHTML = `<div class="err">${esc(e.message)}</div>`; return; }
      const hs = { q: '', br: '', all: false };
      const L = D.last, pc = D.total ? Math.round(D.with_mgr * 100 / D.total) : 0;
      const k = (n, l, c) => `<div style="padding:14px 18px;display:flex;flex-direction:column;gap:2px"><b style="font-size:26px;font-weight:800;color:${c || 'var(--ink)'}">${n}</b><span style="font-size:13px;color:var(--mu)">${l}</span></div>`;
      body.innerHTML = `<div style="display:flex;flex-direction:column;gap:14px">
        <div class="card" style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr))">${k(D.total, H.k_act)}${k(D.with_mgr + ' · ' + pc + '%', H.k_mgr, 'var(--ok)')}${k(D.no_mgr.length, H.k_no, D.no_mgr.length ? 'var(--er)' : '')}${k(D.requests, H.k_req)}${k(D.new_hr.length, H.k_new)}</div>
        <section class="card sec"><h2 style="margin:0 0 6px">${H.st}</h2>
          <p style="margin:0;font-size:14.5px">${H.last}: ${L ? `<b style="color:${L.ok ? 'var(--ok)' : 'var(--er)'}">${fdt(L.at)} · ${L.ok ? H.ok : H.fail}</b>${L.note ? ' — ' + esc(L.note) : ''}` : H.never} · ${H.night} ${esc(D.hour)}:00
            · ${H.url}: <b>${D.url_set ? H.url_set : H.url_no}</b></p>
          <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><input class="in" id="hu" type="password" autocomplete="off" placeholder="${H.url_ph}" style="flex:1;min-width:280px"><button class="btn" id="hus">${H.save}</button><button class="btn pri" id="hrn" ${D.url_set ? '' : 'disabled'}>${H.run}</button></div>
          ${D.requested ? `<p class="mu" style="margin:8px 0 0;font-size:13.5px">${H.run_ok}</p>` : ''}</section>
        ${D.pending_dismiss.length ? `<section class="card sec" style="border-color:var(--er)"><h2 style="margin:0 0 4px;color:var(--er)">${H.dis_h}: ${D.pending_dismiss.length}</h2><p class="mu" style="margin:0 0 8px">${H.dis_p}</p>
          <p style="margin:0 0 10px;font-size:14px">${D.pending_dismiss.map(p => esc(p.name)).join(', ')}</p><button class="btn pri" id="hdis">${H.dis_go} (${D.pending_dismiss.length})</button></section>` : ''}
        <section class="card sec"><h2 style="margin:0 0 4px">${H.no_h}: ${D.no_mgr.length}</h2><p class="mu" style="margin:0 0 10px;font-size:14px">${H.no_p}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><input class="in" id="hq" placeholder="${H.q}" style="max-width:280px"><select class="in" id="hb" style="max-width:220px"><option value="">${H.all_br}</option>${[...new Set(D.no_mgr.map(p => p.branch).filter(Boolean))].sort().map(b => `<option>${esc(b)}</option>`).join('')}</select></div>
          <div id="hn"></div></section>
        ${D.problems.length ? `<section class="card sec"><h2 style="margin:0 0 8px">${H.pr_h}: ${D.problems.length}</h2>${D.problems.map(p => `<div style="padding:6px 0;border-top:1px solid var(--bd);font-size:14px"><b>${esc(p.emp && p.emp.name)}</b> <span class="mu">${esc(p.emp && p.emp.branch || '')}</span> — ${esc(p.text)}</div>`).join('')}</section>` : ''}
        ${D.new_hr.length ? `<section class="card sec"><h2 style="margin:0 0 4px">${H.new_h}: ${D.new_hr.length}</h2><p class="mu" style="margin:0 0 8px;font-size:14px">${H.new_p}</p>
          <div class="tw"><table class="tt2"><tbody>${D.new_hr.map(p => `<tr><td><b>${esc(p.name)}</b></td><td>${esc(p.role || '')}</td><td>${esc(p.branch || '')}</td><td class="mono">${esc(p.phone || '')}</td><td class="mu">${esc(p.head || '')}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
        ${L && L.changes && L.changes.length ? `<section class="card sec"><h2 style="margin:0 0 8px">${H.ch_h}</h2>${L.changes.slice(0, 50).map(c => `<div style="padding:5px 0;border-top:1px solid var(--bd);font-size:14px"><b>${esc(c.name)}</b> · ${esc(c.field)}: <span class="mu">${esc(c.old || '—')}</span> → ${esc(c.new || '—')}</div>`).join('')}</section>` : ''}
      </div>`;
      const drawNo = () => {
        const q = hs.q.toLowerCase();
        const list = D.no_mgr.filter(p => (!hs.br || p.branch === hs.br) && (!q || (p.name + ' ' + (p.pos || '') + ' ' + p.tab).toLowerCase().includes(q)));
        const shown = hs.all ? list : list.slice(0, 30);
        body.querySelector('#hn').innerHTML = list.length ? `<div class="tw"><table class="tt2"><tbody>${shown.map(p => `<tr><td><b>${esc(p.name)}</b><div class="mu" style="font-size:13px">${esc(p.tab)} · ${esc(p.pos || '')}</div></td><td>${esc(p.branch || '')}</td>
            <td class="mu" style="font-size:13px">${p.req ? `${H.req} <b>${esc(p.req.name)}</b>` : p.hint ? `${H.hint}: ${esc(p.hint)}` : ''}</td><td style="text-align:right"><button class="btn sm" data-as="${p.id}">${H.assign}</button></td></tr>`).join('')}</tbody></table></div>
          ${list.length > shown.length ? `<button class="btn sm" id="hall" style="margin-top:8px">${H.more} (${list.length})</button>` : ''}` : `<p class="mu">${H.none}</p>`;
        const ha = body.querySelector('#hall'); if (ha) ha.onclick = () => { hs.all = true; drawNo(); };
        body.querySelectorAll('[data-as]').forEach(b => b.onclick = () => assign(D.no_mgr.find(p => p.id === +b.dataset.as)));
      };
      const assign = p => UI.modal(`<h2>${H.pick} ${esc(p.name)}</h2>${p.hint ? `<p class="mu">${H.hint}: <b>${esc(p.hint)}</b></p>` : ''}
          <input class="in" id="aq" placeholder="${t('pick_ph') !== 'pick_ph' ? t('pick_ph') : H.q}" autocomplete="off" value="${esc(p.hint ? p.hint.split(' ')[0] : '')}"><div id="al" style="display:flex;flex-direction:column;gap:6px;max-height:320px;overflow:auto;margin-top:8px"></div>
          <div class="acts"><button class="btn" data-close>${t('cancel')}</button></div>`, (el, close) => {
        const q = el.querySelector('#aq'), L2 = el.querySelector('#al'); let tm = null;
        const find = async () => {
          if (q.value.trim().length < 2) { L2.innerHTML = ''; return; }
          try { const items = ((await web('emp_search', { q: q.value.trim() })).items || []).filter(x => x.id !== p.id);
            L2.innerHTML = items.map(x => `<button class="btn" data-h="${x.id}" style="justify-content:flex-start;height:auto;padding:8px 12px;display:flex;flex-direction:column;align-items:flex-start"><b>${esc(x.name_uk)}</b><small class="mu">${esc(x.tab)} · ${esc(x.pos_uk || '')} · ${esc(x.branch_uk || '')}</small></button>`).join('') || `<p class="mu">${H.none}</p>`;
            L2.querySelectorAll('[data-h]').forEach(b => b.onclick = async () => {
              try { await web('mgr_assign', { emp_id: p.id, head_id: +b.dataset.h }); close(); UI.toast(t('saved')); D.no_mgr = D.no_mgr.filter(x => x.id !== p.id); D.with_mgr++; drawNo(); }
              catch (e) { UI.toast(e.message); } });
          } catch (e) { L2.innerHTML = `<div class="err">${esc(e.message)}</div>`; }
        };
        q.oninput = () => { clearTimeout(tm); tm = setTimeout(find, 250); }; find(); q.focus();
      });
      body.querySelector('#hq').oninput = e => { hs.q = e.target.value; drawNo(); };
      body.querySelector('#hb').onchange = e => { hs.br = e.target.value; drawNo(); };
      body.querySelector('#hus').onclick = async () => { try { await web('hr_settings', { url: body.querySelector('#hu').value.trim() }); UI.toast(t('saved')); hr(); } catch (e) { UI.toast(e.message); } };
      body.querySelector('#hrn').onclick = async () => { try { await web('hr_run_now'); UI.toast(H.run_ok); hr(); } catch (e) { UI.toast(e.message); } };
      const hd = body.querySelector('#hdis'); if (hd) hd.onclick = async () => { if (!confirm(H.dis_go + ' ' + D.pending_dismiss.length + '?')) return; try { await web('hr_dismiss_apply'); UI.toast(t('saved')); hr(); } catch (e) { UI.toast(e.message); } };
      drawNo();
    }

    async function oadm() {
      const ROLES = ['admin', 'sb', 'manager'];
      body.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:12px"><p style="margin:0;color:var(--mu);max-width:760px">${t('oa_lead')}</p><button class="btn pri" id="oadd">+ ${t('oa_add')}</button></div>
        <div id="ob"></div><div class="card" style="overflow:auto"><div id="ol" style="padding:14px">${t('loading')}</div></div>`;
      let D = null;
      const roleSel = (a, br) => `<select class="in" data-role="${a.id}" style="width:auto;height:36px">${ROLES.map(r => `<option value="${r}" ${a.role === r ? 'selected' : ''}>${t('oa_' + r)}</option>`).join('')}</select>
        ${a.role === 'manager' ? `<select class="in" data-br="${a.id}" style="width:auto;height:36px">${D.branches.map(x => `<option value="${x.id}" ${a.branch_id === x.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>` : ''}`;
      const paint = () => {
        const box = body.querySelector('#ol'); box.style.padding = '0';
        box.innerHTML = `<table class="tb"><thead><tr><th>${t('o_emp')}</th><th>${t('o_role')}</th><th>${t('o_login')}</th><th>${t('oa_last')}</th><th></th></tr></thead><tbody>
          ${D.items.map(a => `<tr style="${a.active ? '' : 'opacity:.55'}"><td>${a.emp_id ? `<b>${esc(a.emp_uk)}</b> <span class="mono" style="color:var(--mu)">${esc(a.emp_tab)}</span>` : `${esc(a.name)} <span class="pill p-wa">${t('oa_nolink')}</span>`}${a.active ? '' : ` <span class="pill p-mu">${t('g_off')}</span>`}</td>
            <td><div style="display:flex;gap:6px;flex-wrap:wrap">${roleSel(a)}</div></td><td class="mono" style="color:var(--mu)">${esc(a.login)}</td>
            <td style="color:var(--mu);font-size:13px">${a.last_login ? new Date(a.last_login).toLocaleString(lang() === 'ru' ? 'ru-RU' : 'uk-UA', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—'}</td>
            <td style="text-align:right;white-space:nowrap">${a.emp_id ? '' : `<button class="btn sm" data-ln="${a.id}">${t('o_link')}</button> `}<button class="btn sm" data-act="${a.id}" data-on="${a.active ? 0 : 1}">${a.active ? t('oa_off') : t('oa_on')}</button></td></tr>`).join('')}</tbody></table>`;
        const run = async (act, b2) => { try { D = await web(act, b2); paint(); UI.toast(t('saved')); } catch (e) { UI.toast(e.message); paint(); } };
        box.querySelectorAll('[data-role]').forEach(el => el.onchange = () => {
          const a = D.items.find(x => x.id === +el.dataset.role);
          run('oadm_set', { admin_id: a.id, role: el.value, branch_id: el.value === 'manager' ? (a.branch_id || (D.branches[0] || {}).id) : null });
        });
        box.querySelectorAll('[data-br]').forEach(el => el.onchange = () => run('oadm_set', { admin_id: +el.dataset.br, role: 'manager', branch_id: +el.value }));
        box.querySelectorAll('[data-act]').forEach(b2 => b2.onclick = () => { if (b2.dataset.on === '0' && !confirm(t('oa_off_q'))) return; run('oadm_active', { admin_id: +b2.dataset.act, active: b2.dataset.on === '1' }); });
        box.querySelectorAll('[data-ln]').forEach(b2 => b2.onclick = () => pickEmp(body.querySelector('#ob'), async eid => {
          try { await web('oblik_admin_link', { admin_id: +b2.dataset.ln, emp_id: eid }); UI.toast(t('saved')); oadm(); } catch (e) { UI.toast(e.message); }
        }, false));
      };
      body.querySelector('#oadd').onclick = () => {
        const ob = body.querySelector('#ob');
        ob.innerHTML = `<div class="card" style="padding:14px;margin-bottom:12px;display:flex;flex-direction:column;gap:10px"><b>${t('oa_add')}</b>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span>${t('o_role')}:</span><select class="in" id="nr" style="width:auto">${ROLES.map(r => `<option value="${r}">${t('oa_' + r)}</option>`).join('')}</select>
            <select class="in" id="nb" style="width:auto;display:none">${D.branches.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select></div>
          <div id="np"></div><p style="margin:0;color:var(--mu);font-size:13px">${t('oa_hint')}</p></div>`;
        const nr = ob.querySelector('#nr'), nb = ob.querySelector('#nb');
        nr.onchange = () => { nb.style.display = nr.value === 'manager' ? '' : 'none'; };
        pickEmp(ob.querySelector('#np'), async eid => {
          try { D = await web('oadm_add', { emp_id: eid, role: nr.value, branch_id: nr.value === 'manager' ? +nb.value : null }); ob.innerHTML = ''; paint(); UI.toast(t('saved')); } catch (e) { UI.toast(e.message); }
        }, false);
      };
      try { D = await web('oadm_list'); paint(); } catch (e) { body.querySelector('#ol').innerHTML = `<div class="err">${esc(e.message)}</div>`; }
    }
  }
  window.ZAUsers = { mount };
  TX.uk.hr = 'Кадри й керівники'; TX.ru.hr = 'Кадры и руководители';
})();
