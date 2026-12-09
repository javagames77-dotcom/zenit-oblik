// Зеніт-Авто · CRM · кабінет · Тривоги СБ · v1.0
// «Це не я», підбір пароля, вхід уночі / з нового пристрою, втрачений телефон, зміни прав, блокування адмінки, прохідна.
(function () {
  'use strict';
  const TX = {
    uk: {
      title: 'Тривоги', lead: 'Підозрілі входи, зміни прав і порушення на прохідній. Важливі приходять СБ одразу — дзвіночок і push.',
      k_high: 'Важливих нових', k_new: 'Усього нових', k_today: 'Сьогодні', k_week: 'За 7 днів', k_closed: 'Закрито за тиждень',
      open: 'Відкриті', new: 'Нові', closed: 'Закриті', all: 'Усі', lv_all: 'Усі рівні', high: 'Важливі', mid: 'Середні', low: 'Інфо',
      kind_all: 'Усі види', d7: '7 днів', d30: '30 днів', d90: '90 днів',
      k_login_denied: '«Це не я»', k_pw_guess: 'Підбір пароля', k_night: 'Вхід уночі', k_new_device: 'Новий пристрій', k_phone_lost: 'Телефон втрачено',
      k_rights: 'Зміна прав', k_admin_lock: 'Блокування адмінки', k_gate: 'Прохідна', k_hr: 'Кадри',
      s_new: 'нова', s_seen: 'переглянуто', s_closed: 'закрито', seen: 'Переглянуто', close: 'Закрити', reopen: 'Відкрити знову', write: 'Написати', card: 'Картка',
      note_ph: 'Що з’ясували (необов’язково)', save_close: 'Закрити тривогу', cancel: 'Скасувати', all_seen: 'Усі нові — переглянуто', more_same: 'ще тривог за 30 днів:',
      only_emp: 'Лише', show_all: 'Показати всіх', top: 'Найчастіше за 30 днів', empty: 'Тривог немає — усе спокійно.', by: 'Опрацював', loading: 'Завантаження…',
      ip: 'IP', device: 'Пристрій', gates: 'Прохідна', login: 'Логін', who: 'Хто змінив', tries: 'Спроб', note: 'Коментар'
    },
    ru: {
      title: 'Тревоги', lead: 'Подозрительные входы, изменения прав и нарушения на проходной. Важные приходят СБ сразу — колокольчик и push.',
      k_high: 'Важных новых', k_new: 'Всего новых', k_today: 'Сегодня', k_week: 'За 7 дней', k_closed: 'Закрыто за неделю',
      open: 'Открытые', new: 'Новые', closed: 'Закрытые', all: 'Все', lv_all: 'Все уровни', high: 'Важные', mid: 'Средние', low: 'Инфо',
      kind_all: 'Все виды', d7: '7 дней', d30: '30 дней', d90: '90 дней',
      k_login_denied: '«Это не я»', k_pw_guess: 'Подбор пароля', k_night: 'Вход ночью', k_new_device: 'Новое устройство', k_phone_lost: 'Телефон потерян',
      k_rights: 'Изменение прав', k_admin_lock: 'Блокировка админки', k_gate: 'Проходная', k_hr: 'Кадры',
      s_new: 'новая', s_seen: 'просмотрено', s_closed: 'закрыто', seen: 'Просмотрено', close: 'Закрыть', reopen: 'Открыть снова', write: 'Написать', card: 'Карточка',
      note_ph: 'Что выяснили (необязательно)', save_close: 'Закрыть тревогу', cancel: 'Отмена', all_seen: 'Все новые — просмотрено', more_same: 'ещё тревог за 30 дней:',
      only_emp: 'Только', show_all: 'Показать всех', top: 'Чаще всего за 30 дней', empty: 'Тревог нет — всё спокойно.', by: 'Обработал', loading: 'Загрузка…',
      ip: 'IP', device: 'Устройство', gates: 'Проходная', login: 'Логин', who: 'Кто изменил', tries: 'Попыток', note: 'Комментарий'
    }
  };
  const KINDS = ['login_denied', 'pw_guess', 'night', 'new_device', 'phone_lost', 'rights', 'admin_lock', 'gate', 'hr'];
  const CSS = `.al-k{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}.al-k>div{padding:14px 18px;display:flex;flex-direction:column;gap:2px}.al-k>div+div{border-left:1px solid var(--bd)}
.al-k b{font-size:26px;font-weight:800}.al-k span{font-size:13px;color:var(--mu)}
.al-f{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.al-f select{height:40px;border:1px solid var(--bd);border-radius:12px;background:var(--card);padding:0 10px;font-size:14.5px;color:var(--ink)}
.al-f .seg button.on{background:var(--or);color:#1B1B1B}
.al-g{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:14px;align-items:start}@media (max-width:1150px){.al-g{grid-template-columns:1fr}}
.al-l{display:flex;flex-direction:column;gap:10px}
.al-i{display:grid;grid-template-columns:6px minmax(0,1fr);overflow:hidden}.al-i>i{display:block}.al-i.high>i{background:var(--er)}.al-i.mid>i{background:var(--or)}.al-i.low>i{background:var(--bd)}
.al-i .b{padding:12px 16px;display:flex;flex-direction:column;gap:6px}.al-i.closed{opacity:.7}
.al-i .t{display:flex;gap:10px;align-items:flex-start}.al-i .t b{font-size:15.5px;line-height:1.35;flex:1}
.al-i .m{display:flex;gap:6px 14px;flex-wrap:wrap;font-size:13px;color:var(--mu)}.al-i .m a{color:var(--link);text-decoration:none}
.al-i .d{display:flex;gap:6px 16px;flex-wrap:wrap;font-size:13px}.al-i .d span{color:var(--mu)}
.al-i .a{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.al-i textarea{width:100%;min-height:60px;border:1px solid var(--bd);border-radius:12px;padding:8px 12px;font:inherit;font-size:14px;background:var(--card);color:var(--ink);resize:vertical}
.al-lv{font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;padding:2px 8px;border-radius:999px;white-space:nowrap}
.al-lv.high{background:var(--er-bg);color:var(--er)}.al-lv.mid{background:var(--wa-bg);color:var(--wa)}.al-lv.low{background:var(--bg);color:var(--mu)}
.al-s{padding:16px 18px}.al-s h2{margin:0 0 10px;font-size:16px}.al-s a{display:flex;justify-content:space-between;padding:8px 0;border-top:1px solid var(--bd);color:var(--ink);text-decoration:none;font-size:14px}.al-s a:first-of-type{border-top:0}
.al-s a b{color:var(--er)}`;
  let cssOn = false, timer = null;

  function mount(m, ctx) {
    const { web, esc, lang } = ctx;
    const t = k => TX[lang()][k] || TX.uk[k] || k;
    if (!cssOn) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); cssOn = true; }
    const st = mount.st || (mount.st = { status: 'open', level: '', kind: '', days: 30, emp: null, empName: '' });
    clearTimeout(timer);
    const fdt = s => new Date(s).toLocaleString(lang() === 'ru' ? 'ru-RU' : 'uk-UA', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    const det = a => {
      const d = a.details || {}, x = [];
      if (d.ip) x.push(`<span>${t('ip')}:</span> ${esc(d.ip)}`);
      if (d.device) x.push(`<span>${t('device')}:</span> ${esc(d.device)}`);
      if (d.login) x.push(`<span>${t('login')}:</span> ${esc(d.login)}`);
      if (d.tries) x.push(`<span>${t('tries')}:</span> ${esc(d.tries)}`);
      if (d.gates) x.push(`<span>${t('gates')}:</span> ${esc(d.gates)}`);
      if (d.by && d.by !== 'system') x.push(`<span>${t('who')}:</span> ${esc(d.by)}`);
      return x.map(v => `<div>${v}</div>`).join('');
    };
    m.innerHTML = `<div class="mh"><div><h1>${t('title')}</h1><p class="lead" style="margin:4px 0 0">${t('lead')}</p></div></div><div id="alb">${t('loading')}</div>`;
    const box = m.querySelector('#alb');
    async function load(quiet) {
      let D;
      try { D = await web('alarm_list', { status: st.status, level: st.level, kind: st.kind, days: st.days, emp_id: st.emp }); }
      catch (e) { if (!quiet) box.innerHTML = `<div class="err">${esc(e.message)}</div>`; return; }
      if (ctx.setCount) ctx.setCount(D.kpi.new);
      const k = D.kpi, cell = (n, l, c) => `<div><b style="color:${c || 'var(--ink)'}">${n}</b><span>${l}</span></div>`;
      box.innerHTML = `<div style="display:flex;flex-direction:column;gap:14px">
        <div class="card al-k">${cell(k.high, t('k_high'), k.high ? 'var(--er)' : '')}${cell(k.new, t('k_new'), k.new ? 'var(--or-ink)' : '')}${cell(k.today, t('k_today'))}${cell(k.week, t('k_week'))}${cell(k.closed_week, t('k_closed'), 'var(--ok)')}</div>
        <div class="al-f"><div class="seg" id="als">${['open', 'new', 'closed', 'all'].map(s => `<button data-s="${s}" class="${st.status === s ? 'on' : ''}">${t(s)}</button>`).join('')}</div>
          <select id="all" aria-label="${t('lv_all')}"><option value="">${t('lv_all')}</option>${['high', 'mid', 'low'].map(l => `<option value="${l}"${st.level === l ? ' selected' : ''}>${t(l)}</option>`).join('')}</select>
          <select id="alk" aria-label="${t('kind_all')}"><option value="">${t('kind_all')}</option>${KINDS.map(x => `<option value="${x}"${st.kind === x ? ' selected' : ''}>${t('k_' + x)}${D.kinds[x] ? ' · ' + D.kinds[x] : ''}</option>`).join('')}</select>
          <select id="ald">${[7, 30, 90].map(d => `<option value="${d}"${st.days === d ? ' selected' : ''}>${t('d' + d)}</option>`).join('')}</select>
          ${st.emp ? `<span class="pill p-mu">${t('only_emp')}: ${esc(st.empName)}</span><button class="btn sm" id="alx">${t('show_all')}</button>` : ''}
          <span style="flex:1"></span>${k.new ? `<button class="btn sm" id="alseen">${t('all_seen')}</button>` : ''}</div>
        <div class="al-g"><div class="al-l">${D.items.length ? D.items.map(a => `<article class="card al-i ${a.level} ${a.status}" data-id="${a.id}"><i></i><div class="b">
            <div class="t"><span class="al-lv ${a.level}">${t(a.level)}</span><b>${esc(a.title)}</b><span class="pill p-mu">${t('s_' + a.status)}</span></div>
            <div class="m"><span>${fdt(a.at)}</span><span>${t('k_' + a.kind)}</span>${a.emp ? `<a href="#person-${a.emp.id}">${esc(a.emp.name)}${a.emp.pos ? ' · ' + esc(a.emp.pos) : ''}${a.emp.branch ? ' · ' + esc(a.emp.branch) : ''}</a>` : ''}
              ${a.same ? `<a href="#" data-emp="${a.emp.id}" data-en="${esc(a.emp.name)}">${t('more_same')} ${a.same}</a>` : ''}</div>
            ${det(a) ? `<div class="d">${det(a)}</div>` : ''}
            ${a.note ? `<div style="font-size:13.5px"><span style="color:var(--mu)">${t('note')}:</span> ${esc(a.note)}</div>` : ''}
            ${a.handled_by && a.status !== 'new' ? `<div style="font-size:12.5px;color:var(--mu)">${t('by')}: ${esc(a.handled_by)}, ${fdt(a.handled_at)}</div>` : ''}
            <div class="a">${a.status === 'new' ? `<button class="btn sm" data-act="seen">${t('seen')}</button>` : ''}
              ${a.status !== 'closed' ? `<button class="btn sm pri" data-act="close">${t('close')}</button>` : `<button class="btn sm" data-act="new">${t('reopen')}</button>`}
              ${a.emp ? `<a class="btn sm" href="#chat-e-${a.emp.id}">${t('write')}</a>` : ''}</div>
          </div></article>`).join('') : `<div class="card" style="padding:28px;text-align:center;color:var(--mu)">${t('empty')}</div>`}</div>
          <aside class="card al-s"><h2>${t('top')}</h2>${D.top.length ? D.top.map(p => `<a href="#" data-emp="${p.id}" data-en="${esc(p.name)}"><span>${esc(p.name)}</span><b>${p.n}</b></a>`).join('') : `<p style="margin:0;color:var(--mu);font-size:14px">—</p>`}</aside></div></div>`;
      box.querySelectorAll('#als [data-s]').forEach(b => b.onclick = () => { st.status = b.dataset.s; load(); });
      box.querySelector('#all').onchange = e => { st.level = e.target.value; load(); };
      box.querySelector('#alk').onchange = e => { st.kind = e.target.value; load(); };
      box.querySelector('#ald').onchange = e => { st.days = +e.target.value; load(); };
      const x = box.querySelector('#alx'); if (x) x.onclick = () => { st.emp = null; st.empName = ''; load(); };
      box.querySelectorAll('[data-emp]').forEach(a => a.onclick = e => { e.preventDefault(); st.emp = +a.dataset.emp; st.empName = a.dataset.en; st.status = 'all'; load(); });
      const as = box.querySelector('#alseen');
      if (as) as.onclick = async () => { const ids = D.items.filter(a => a.status === 'new').map(a => a.id); try { await web('alarm_set', { ids, to: 'seen' }); } catch (e) { alert(e.message); } load(); };
      box.querySelectorAll('.al-i').forEach(card => {
        const id = +card.dataset.id;
        card.querySelectorAll('[data-act]').forEach(b => b.onclick = async () => {
          const act = b.dataset.act;
          if (act === 'close') {
            const a = card.querySelector('.a');
            a.innerHTML = `<textarea placeholder="${esc(t('note_ph'))}"></textarea><button class="btn sm pri" data-ok>${t('save_close')}</button><button class="btn sm" data-no>${t('cancel')}</button>`;
            a.querySelector('textarea').focus();
            a.querySelector('[data-no]').onclick = () => load();
            a.querySelector('[data-ok]').onclick = async () => { try { await web('alarm_set', { ids: [id], to: 'closed', note: a.querySelector('textarea').value }); } catch (e) { alert(e.message); } load(); };
            return;
          }
          try { await web('alarm_set', { ids: [id], to: act }); } catch (e) { alert(e.message); }
          load();
        });
      });
      clearTimeout(timer);
      timer = setTimeout(() => { if (document.body.contains(box) && !box.querySelector('.al-i textarea')) load(true); }, 60000);
    }
    load();
  }
  window.ZAAlarms = { mount, can: has => has('sb') || has('admin') || has('lead') };
})();
