// Зеніт-Авто · кабінет · завдання (доручення й заявки) · v1.0
(function () {
  'use strict';
  const TX = {
    uk: {
      my: 'Мої завдання', board: 'Дошка', new_t: 'Нове завдання', f_mine: 'Мені', f_from_me: 'Від мене', f_pool: 'Черга заявок', f_team: 'Команда', f_closed: 'Закриті',
      t_order: 'Доручення', t_it: 'Заявка IT', t_aho: 'Заявка АГЧ', t_car: 'Ремонт машини',
      d_order: 'Завдання підлеглому: кому, що зробити, строк', d_it: 'Комп’ютер, принтер, мережа, програми', d_aho: 'Меблі, ремонт приміщень, витратні матеріали', d_car: 'Несправність машини',
      s_new: 'Нова', s_work: 'В роботі', s_check: 'На перевірці', s_closed: 'Закрита', s_cancelled: 'Скасована',
      a_take: 'Взяти в роботу', a_done: 'Зроблено → на перевірку', a_accept: 'Прийняти', a_return: 'Повернути', a_cancel: 'Скасувати', a_reopen: 'Відкрити знову',
      a_reassign: 'Передати', a_blocker: 'Блокер', a_blocker_clear: 'Зняти блокер', a_edit: 'Змінити',
      title: 'Що потрібно зробити', title_ph: 'Коротко, наприклад: «Не друкує принтер на складі»', body: 'Подробиці', who: 'Кому доручити', who_ph: 'Почніть вводити ПІБ',
      due: 'Строк', urgent: 'Терміново', dir: 'Напрям', none: '—', create: 'Створити', created: 'Створено', auto_exec: 'Виконавця буде призначено автоматично за видом заявки і вашою філією.',
      search: 'Пошук: назва або №', all_types: 'Усі види', empty: 'Завдань немає', loading: 'Завантаження…', author: 'Автор', exec: 'Виконавець', no_exec: 'черга заявок',
      branch: 'Філія', created_at: 'Створено', source: 'Звідки', src_web: 'кабінет', src_app: 'застосунок', src_bot: 'бот',
      chat: 'Обговорення', msg_ph: 'Напишіть повідомлення…', send: 'Надіслати', internal: 'Внутрішнє (не бачить автор)', internal_tag: 'внутрішнє',
      history: 'Історія', reason: 'Причина', reason_ph: 'Напишіть причину', blocker_ph: 'Що заважає?', ok: 'Готово', cancel: 'Скасувати', back: 'Назад',
      overdue: 'прострочено', notif: 'Сповіщення', read_all: 'Прочитати все', no_notif: 'Нових сповіщень немає', msgs: 'повідомлень',
      ev_create: 'створено', ev_media: 'фото/відео', media: 'Фото й відео', ev_status: 'статус', ev_assign: 'передано', ev_blocker: 'блокер', ev_field: 'змінено', closed7: 'закриті за 7 днів',
      pick_exec: 'Новий виконавець', board_lead: 'Перетягніть картку в іншу колонку, щоб змінити етап. Закриті — за останні 7 днів.', no_move: 'Так перемістити не можна: етапи йдуть по черзі — Нова → В роботі → На перевірці → Закрита'
    },
    ru: {
      my: 'Мои задачи', board: 'Доска', new_t: 'Новая задача', f_mine: 'Мне', f_from_me: 'От меня', f_pool: 'Очередь заявок', f_team: 'Команда', f_closed: 'Закрытые',
      t_order: 'Поручение', t_it: 'Заявка IT', t_aho: 'Заявка АХО', t_car: 'Ремонт машины',
      d_order: 'Задача подчинённому: кому, что сделать, срок', d_it: 'Компьютер, принтер, сеть, программы', d_aho: 'Мебель, ремонт помещений, расходники', d_car: 'Неисправность машины',
      s_new: 'Новая', s_work: 'В работе', s_check: 'На проверке', s_closed: 'Закрыта', s_cancelled: 'Отменена',
      a_take: 'Взять в работу', a_done: 'Сделано → на проверку', a_accept: 'Принять', a_return: 'Вернуть', a_cancel: 'Отменить', a_reopen: 'Открыть снова',
      a_reassign: 'Передать', a_blocker: 'Блокер', a_blocker_clear: 'Снять блокер', a_edit: 'Изменить',
      title: 'Что нужно сделать', title_ph: 'Коротко, например: «Не печатает принтер на складе»', body: 'Подробности', who: 'Кому поручить', who_ph: 'Начните вводить ФИО',
      due: 'Срок', urgent: 'Срочно', dir: 'Направление', none: '—', create: 'Создать', created: 'Создано', auto_exec: 'Исполнитель назначится автоматически по виду заявки и вашему филиалу.',
      search: 'Поиск: название или №', all_types: 'Все виды', empty: 'Задач нет', loading: 'Загрузка…', author: 'Автор', exec: 'Исполнитель', no_exec: 'очередь заявок',
      branch: 'Филиал', created_at: 'Создано', source: 'Откуда', src_web: 'кабинет', src_app: 'приложение', src_bot: 'бот',
      chat: 'Обсуждение', msg_ph: 'Напишите сообщение…', send: 'Отправить', internal: 'Внутреннее (не видит автор)', internal_tag: 'внутреннее',
      history: 'История', reason: 'Причина', reason_ph: 'Напишите причину', blocker_ph: 'Что мешает?', ok: 'Готово', cancel: 'Отмена', back: 'Назад',
      overdue: 'просрочено', notif: 'Уведомления', read_all: 'Прочитать всё', no_notif: 'Новых уведомлений нет', msgs: 'сообщений',
      ev_create: 'создано', ev_media: 'фото/видео', media: 'Фото и видео', ev_status: 'статус', ev_assign: 'передано', ev_blocker: 'блокер', ev_field: 'изменено', closed7: 'закрытые за 7 дней',
      pick_exec: 'Новый исполнитель', board_lead: 'Перетащите карточку в другую колонку, чтобы сменить этап. Закрытые — за последние 7 дней.', no_move: 'Так переместить нельзя: этапы идут по очереди — Новая → В работе → На проверке → Закрыта'
    }
  };
  const TYPES = ['order', 'it', 'aho', 'car'];
  const TYPE_IC = { order: 'list', it: 'pc', aho: 'tool', car: 'truck' };
  const ST_CLS = { new: 'p-mu', work: 'p-wa', check: 'p-bl', closed: 'p-ok', cancelled: 'p-mu' };
  const STEPS = ['new', 'work', 'check', 'closed'];
  const MOVE = { 'new>work': 'take', 'work>check': 'done', 'check>closed': 'accept', 'check>work': 'return' };
  const st = { filter: 'mine', q: '', type: '', dirs: null };

  function api(ctx) {
    const { web, esc, ic, lang, has } = ctx;
    const t = k => TX[lang()][k] || TX.uk[k] || k;
    const fdt = s => s ? new Date(s).toLocaleString(lang() === 'ru' ? 'ru-RU' : 'uk-UA', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
    const fd = s => s ? new Date(s + 'T00:00:00').toLocaleDateString(lang() === 'ru' ? 'ru-RU' : 'uk-UA', { day: '2-digit', month: '2-digit' }) : '';
    const sp = s => `<span class="pill ${ST_CLS[s] || 'p-mu'}">${t('s_' + s)}</span>`;
    const tp = x => `<span class="tp tp-${x}">${ic(TYPE_IC[x])}${t('t_' + x)}</span>`;
    const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (Math.random() * 16 | 0).toString(16)));
    const dirs = async () => { if (!st.dirs) { try { st.dirs = (await web('dirs')).items || []; } catch (e) { st.dirs = []; } } return st.dirs; };
    const row = x => `<a class="trow" href="#task-${x.id}">
        <div class="tl">${tp(x.type)}<b>${esc(x.title)}</b><span class="tn">#${x.id}</span>${x.blocker ? `<span class="pill p-er">${t('a_blocker')}</span>` : ''}</div>
        <div class="tm">${sp(x.status)}${x.priority === 'urgent' ? `<span class="pill p-er">${t('urgent')}</span>` : ''}
          <span>${esc(x.author && x.author.name || '')} → ${x.exec ? esc(x.exec.name) : `<i>${t('no_exec')}</i>`}</span>
          ${x.due ? `<span class="${x.overdue ? 'od' : ''}">${t('due')}: ${fd(x.due)}${x.overdue ? ' · ' + t('overdue') : ''}</span>` : ''}
          ${x.msgs ? `<span>${x.msgs} ${t('msgs')}</span>` : ''}</div></a>`;

    // ---------- мої завдання ----------
    async function my(m) {
      const fl = ['mine', 'from_me'].concat(has('exec') ? ['pool'] : []).concat(has('head') || has('lead') || has('admin') ? ['team'] : []).concat(['closed']);
      if (!fl.includes(st.filter)) st.filter = 'mine';
      m.innerHTML = `<div class="mh"><h1>${t('my')}</h1><a class="btn pri" href="#new">${ic('plus')} ${t('new_t')}</a></div>
        <div class="tabs2" id="tf">${fl.map(k => `<button data-f="${k}" class="${st.filter === k ? 'on' : ''}">${t('f_' + k)}<span class="cn" data-c="${k}"></span></button>`).join('')}</div>
        <div id="tlist">${t('loading')}</div>`;
      m.querySelector('#tf').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; st.filter = b.dataset.f; m.querySelectorAll('#tf button').forEach(x => x.classList.toggle('on', x === b)); load(); };
      web('task_counts').then(c => { const map = { mine: c.mine, from_me: c.check, pool: c.pool }; Object.keys(map).forEach(k => { const el = m.querySelector(`[data-c="${k}"]`); if (el && map[k]) el.textContent = map[k]; }); }).catch(() => {});
      const load = async () => {
        const box = m.querySelector('#tlist'); box.innerHTML = t('loading');
        try { const items = (await web('tasks', { filter: st.filter })).items || []; box.innerHTML = items.length ? `<div class="tlist">${items.map(row).join('')}</div>` : `<div class="card sec">${t('empty')}</div>`; }
        catch (e) { box.innerHTML = `<div class="err">${esc(e.message)}</div>`; }
      };
      load();
    }

    // ---------- дошка ----------
    async function board(m) {
      m.innerHTML = `<div class="mh"><div><h1>${t('board')}</h1><p class="lead" style="margin:4px 0 0">${t('board_lead')}</p></div><a class="btn pri" href="#new">${ic('plus')} ${t('new_t')}</a></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><input class="in" id="bq" placeholder="${t('search')}" value="${esc(st.q)}" style="width:260px">
          <select class="in" id="bt" style="width:auto"><option value="">${t('all_types')}</option>${TYPES.map(x => `<option value="${x}" ${st.type === x ? 'selected' : ''}>${t('t_' + x)}</option>`).join('')}</select></div>
        <div class="bd" id="bd">${t('loading')}</div>`;
      let tm = null;
      m.querySelector('#bq').oninput = e => { clearTimeout(tm); tm = setTimeout(() => { st.q = e.target.value.trim(); load(); }, 300); };
      m.querySelector('#bt').onchange = e => { st.type = e.target.value; load(); };
      const load = async () => {
        const box = m.querySelector('#bd');
        try {
          const items = (await web('tasks', { filter: 'board', q: st.q, type: st.type })).items || [];
          box.innerHTML = STEPS.map(s => { const col = items.filter(x => s === 'closed' ? ['closed', 'cancelled'].includes(x.status) : x.status === s);
            return `<div class="bcol" data-col="${s}"><div class="bh">${sp(s)}<span>${col.length}</span>${s === 'closed' ? `<small>${t('closed7')}</small>` : ''}</div>
              ${col.map(x => `<a class="bcard" href="#task-${x.id}" draggable="true" data-id="${x.id}" data-st="${x.status}">${tp(x.type)}<b>${esc(x.title)}</b>
                <span>#${x.id} · ${x.exec ? esc(x.exec.name) : t('no_exec')}</span>
                ${x.due || x.priority === 'urgent' || x.blocker ? `<span class="bm">${x.priority === 'urgent' ? `<span class="pill p-er">${t('urgent')}</span>` : ''}${x.blocker ? `<span class="pill p-er">${t('a_blocker')}</span>` : ''}${x.due ? `<span class="${x.overdue ? 'od' : ''}">${fd(x.due)}</span>` : ''}</span>` : ''}</a>`).join('')}</div>`; }).join('');
          drag(box);
        } catch (e) { box.innerHTML = `<div class="err">${esc(e.message)}</div>`; }
      };
      const drag = box => {
        let cur = null;
        box.querySelectorAll('.bcard').forEach(c => {
          c.ondragstart = e => { cur = c; c.classList.add('drg'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', c.dataset.id); };
          c.ondragend = () => { c.classList.remove('drg'); box.querySelectorAll('.bcol').forEach(x => x.classList.remove('ovr')); };
        });
        box.querySelectorAll('.bcol').forEach(col => {
          col.ondragover = e => { if (!cur) return; e.preventDefault(); col.classList.add('ovr'); };
          col.ondragleave = e => { if (!col.contains(e.relatedTarget)) col.classList.remove('ovr'); };
          col.ondrop = async e => {
            e.preventDefault(); col.classList.remove('ovr'); if (!cur) return;
            const id = +cur.dataset.id, from = cur.dataset.st, to = col.dataset.col; cur = null;
            if (from === to || (to === 'closed' && ['closed', 'cancelled'].includes(from))) return;
            const mv = MOVE[from + '>' + to];
            if (!mv) return UI.toast(t('no_move'));
            const go = async extra => { try { await web('task_move', Object.assign({ id, to: mv }, extra || {})); ctx.refreshCounts(); load(); } catch (x) { UI.toast(x.message); } };
            if (mv !== 'return') return go();
            UI.modal(`<h2>${t('a_return')}</h2><textarea class="in" id="rt" rows="3" placeholder="${t('reason_ph')}" style="height:auto;padding:10px 14px"></textarea>
              <div class="acts"><button class="btn" data-close>${t('cancel')}</button><button class="btn pri" id="ro">${t('ok')}</button></div>`,
              (el, close) => { el.querySelector('#ro').onclick = () => { const v = el.querySelector('#rt').value.trim(); if (!v) return el.querySelector('#rt').focus(); close(); go({ comment: v }); }; });
          };
        });
      };
      load();
    }

    // ---------- нове завдання ----------
    async function create(m, forId) {
      let types = TYPES.filter(x => x !== 'order' || has('head') || has('lead') || has('admin'));
      let type = null, execId = null, forName = '';
      if (forId) {
        try { const p = (await web('person', { emp_id: forId })).person; forName = p.name_uk; execId = forId; type = 'order'; types = ['order']; } catch (e) { forId = null; }
      }
      const ds = await dirs();
      const paint = () => {
        m.innerHTML = `<h1>${forName ? t('new_t') + ' — ' + esc(forName) : t('new_t')}</h1>
          <div class="tgrid">${types.map(x => `<button class="card tcard ${type === x ? 'on' : ''}" data-ty="${x}">${tp(x)}<span>${t('d_' + x)}</span></button>`).join('')}</div>
          ${type ? `<form class="card sec" id="nf" style="max-width:760px">
            ${type === 'order' ? `<label class="f">${t('who')}<input class="in" id="who" placeholder="${t('who_ph')}" autocomplete="off" value="${esc(forName)}"><input type="hidden" name="exec"></label><div id="whol"></div>` : `<p style="margin:0;color:var(--mu)">${t('auto_exec')}</p>`}
            <label class="f">${t('title')}<input class="in" name="title" placeholder="${t('title_ph')}" maxlength="200" required></label>
            <label class="f">${t('body')}<textarea class="in" name="body" rows="4" style="height:auto;padding:10px 14px"></textarea></label>
            <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end">
              <label class="f">${t('due')}<input class="in" type="date" name="due" style="width:auto"></label>
              <label class="f">${t('dir')}<select class="in" name="dir" style="width:auto"><option value="">${t('none')}</option>${ds.map(d => `<option value="${d.id}">${esc(lang() === 'ru' ? d.name_ru : d.name_uk)}</option>`).join('')}</select></label>
              <label class="chk" style="height:44px"><input type="checkbox" name="urgent"> ${t('urgent')}</label>
            </div><div id="nmed"></div><div class="err" id="ne" hidden></div>
            <div><button class="btn pri" type="submit">${t('create')}</button></div></form>` : ''}`;
        m.querySelectorAll('[data-ty]').forEach(b => b.onclick = () => { type = b.dataset.ty; execId = null; forName = ''; paint(); const f = m.querySelector('#nf'); if (f) (f.querySelector('#who') || f.title).focus(); });
        const f = m.querySelector('#nf'); if (!f) return;
        const pk = window.ZAMedia ? ZAMedia.picker(web, { toast: UI.toast }) : null;
        if (pk) f.querySelector('#nmed').appendChild(pk.el);
        const who = f.querySelector('#who');
        if (who) {
          let tm = null;
          const look = async () => {
            const box = m.querySelector('#whol');
            try { const items = (await web('assignees', { q: who.value.trim() })).items || [];
              box.innerHTML = items.slice(0, 8).map(x => `<div class="sess" style="cursor:pointer" data-p="${x.id}" data-n="${esc(x.name)}"><div class="t"><b>${esc(x.name)}</b><span>${esc(x.tab)} · ${esc(x.pos || '')} · ${esc(x.branch || '')}</span></div></div>`).join('');
              box.querySelectorAll('[data-p]').forEach(r => r.onclick = () => { execId = +r.dataset.p; who.value = r.dataset.n; box.innerHTML = ''; });
            } catch (e) { box.innerHTML = `<div class="err">${esc(e.message)}</div>`; }
          };
          who.oninput = () => { execId = null; forName = ''; clearTimeout(tm); tm = setTimeout(look, 250); };
          who.onfocus = () => { if (!who.value) look(); };
        }
        let busy = false;
        f.onsubmit = async e => {
          e.preventDefault(); if (busy) return;
          if (pk && pk.busy()) { const er = m.querySelector('#ne'); er.textContent = pk.waitMsg; er.hidden = false; return; }
          busy = true;
          try {
            const d = await web('task_new', { type, title: f.title.value, body: f.body.value, due: f.due.value, direction_id: f.dir.value, priority: f.urgent.checked ? 'urgent' : 'normal', exec_emp_id: execId, client_op_id: uuid() });
            if (pk && pk.ids().length) { try { await web('media_attach', { task_id: d.id, ids: pk.ids() }); } catch (x) { UI.toast(x.message); } }
            UI.toast(t('created') + ' #' + d.id); location.hash = '#task-' + d.id;
          } catch (x) { const er = m.querySelector('#ne'); er.textContent = x.message; er.hidden = false; busy = false; }
        };
      };
      paint();
      if (forName) { const f = m.querySelector('#nf'); if (f) f.title.focus(); }
    }

    // ---------- картка завдання ----------
    async function card(m, id) {
      m.innerHTML = t('loading');
      let tk;
      try { tk = (await web('task', { id })).task; } catch (e) { m.innerHTML = `<div class="err">${esc(e.message)}</div>`; return; }
      const paint = () => {
        const a = tk.actions || [];
        const cur = STEPS.indexOf(tk.status === 'cancelled' ? 'closed' : tk.status);
        const btn = (k, pri) => a.includes(k) ? `<button class="btn ${pri ? 'pri' : ''}" data-a="${k}">${t('a_' + k)}</button>` : '';
        m.innerHTML = `<div><a href="javascript:history.back()" class="bk">${ic('back')} ${t('back')}</a></div>
          <div class="mh"><div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${tp(tk.type)}<span class="tn">#${tk.id}</span>${sp(tk.status)}
            ${tk.priority === 'urgent' ? `<span class="pill p-er">${t('urgent')}</span>` : ''}</div><h1 style="margin-top:6px">${esc(tk.title)}</h1></div></div>
          <div class="steps2">${STEPS.map((s, i) => { const mv = MOVE[tk.status + '>' + s], go = mv && a.includes(mv);
            return `<div class="${i < cur ? 'done' : i === cur ? 'cur' : ''}${go ? ' go' : ''}"${go ? ` data-a="${mv}" title="${t('a_' + mv)}"` : ''}>${tk.status === 'cancelled' && s === 'closed' ? t('s_cancelled') : t('s_' + s)}</div>`; }).join('')}</div>
          ${tk.blocker ? `<div class="err"><b>${t('a_blocker')}:</b> ${esc(tk.blocker)}</div>` : ''}
          <div class="acts2">${btn('take', 1)}${btn('done', 1)}${btn('accept', 1)}${btn('return')}${btn('reopen')}${btn('reassign')}
            ${a.includes('blocker') ? `<button class="btn" data-a="${tk.blocker ? 'blocker_clear' : 'blocker'}">${t(tk.blocker ? 'a_blocker_clear' : 'a_blocker')}</button>` : ''}${btn('cancel')}</div>
          <div class="tcols"><div style="display:flex;flex-direction:column;gap:14px">
            ${tk.body ? `<div class="card sec"><div style="white-space:pre-wrap">${esc(tk.body)}</div></div>` : ''}
            <div class="card sec" id="tmed" style="display:none"><h2>${t('media')}</h2><div id="tmedb"></div></div>
            <div class="card sec"><h2>${t('chat')}</h2><div class="msgs">${(tk.messages || []).map(x => `<div class="msg ${x.internal ? 'int' : ''}"><div class="mhd"><b>${esc(x.author && x.author.name || '')}</b><span>${fdt(x.at)}</span>${x.internal ? `<span class="pill p-wa">${t('internal_tag')}</span>` : ''}</div><div style="white-space:pre-wrap">${esc(x.text)}</div></div>`).join('') || `<p style="margin:0;color:var(--mu)">—</p>`}</div>
              <form id="mf" style="display:flex;flex-direction:column;gap:8px"><textarea class="in" name="text" rows="2" placeholder="${t('msg_ph')}" style="height:auto;padding:10px 14px"></textarea>
                <div style="display:flex;gap:10px;align-items:center">${tk.can_internal ? `<label class="chk" style="font-size:14px"><input type="checkbox" name="internal"> ${t('internal')}</label>` : ''}<span style="flex:1"></span><button class="btn pri" type="submit">${t('send')}</button></div></form></div>
          </div><div style="display:flex;flex-direction:column;gap:14px">
            <div class="card sec"><div class="kv" style="grid-template-columns:110px 1fr">
              <span>${t('author')}</span><b>${esc(tk.author && tk.author.name || '')}</b>
              <span>${t('exec')}</span><b>${tk.exec ? esc(tk.exec.name) : `<i style="font-weight:400">${t('no_exec')}</i>`}</b>
              ${tk.due ? `<span>${t('due')}</span><span class="${tk.overdue ? 'od' : ''}">${fd(tk.due)}${tk.overdue ? ' · ' + t('overdue') : ''}</span>` : ''}
              ${tk.direction ? `<span>${t('dir')}</span><span>${esc(tk.direction)}</span>` : ''}
              ${tk.branch ? `<span>${t('branch')}</span><span>${esc(tk.branch)}</span>` : ''}
              <span>${t('created_at')}</span><span>${fdt(tk.created)}</span><span>${t('source')}</span><span>${t('src_' + tk.source)}</span></div></div>
            <div class="card sec"><h2>${t('history')}</h2>${(tk.events || []).slice().reverse().map(e => `<div class="ev"><span>${fdt(e.at)}</span><b>${esc(e.actor || '')}</b>
              <span>${e.kind === 'status' || e.kind === 'create' ? (e.new && e.new.status ? t('s_' + e.new.status) : t('ev_' + e.kind)) : t('ev_' + e.kind)}${e.new && e.new.comment ? ' — ' + esc(e.new.comment) : ''}</span></div>`).join('')}</div>
          </div></div>`;
        m.querySelectorAll('[data-a]').forEach(b => b.onclick = () => act(b.dataset.a));
        loadMedia();
        const mf = m.querySelector('#mf');
        mf.onsubmit = async e => {
          e.preventDefault(); if (!mf.text.value.trim()) return;
          try { tk = (await web('msg_add', { id: tk.id, text: mf.text.value, internal: mf.internal ? mf.internal.checked : false, client_op_id: uuid() })).task; paint(); }
          catch (x) { UI.toast(x.message); }
        };
      };
      const loadMedia = async () => {
        const sec = m.querySelector('#tmed'), box = m.querySelector('#tmedb'); if (!box || !window.ZAMedia) return;
        let items = [];
        try { items = (await web('media_list', { task_id: tk.id })).items || []; } catch (e) { return; }
        const open = !['closed', 'cancelled'].includes(tk.status);
        if (!items.length && !open) return;
        sec.style.display = ''; box.innerHTML = ''; box.style.cssText = 'display:flex;flex-direction:column;gap:10px';
        if (items.length) box.appendChild(ZAMedia.grid(items, async x => { try { await web('media_delete', { id: x.id }); } catch (e) { UI.toast(e.message); } loadMedia(); }));
        if (open) box.appendChild(ZAMedia.picker(web, { toast: UI.toast, onUploaded: async x => { try { await web('media_attach', { task_id: tk.id, ids: [x.id] }); } catch (e) { UI.toast(e.message); } } }).el);
      };
      const move = async (to, extra) => { try { tk = (await web('task_move', Object.assign({ id: tk.id, to }, extra || {}))).task; paint(); ctx.refreshCounts(); } catch (x) { UI.toast(x.message); } };
      const ask = (title, ph, cb) => UI.modal(`<h2>${title}</h2><textarea class="in" id="rt" rows="3" placeholder="${ph}" style="height:auto;padding:10px 14px"></textarea>
          <div class="acts"><button class="btn" data-close>${t('cancel')}</button><button class="btn pri" id="ro">${t('ok')}</button></div>`,
        (el, close) => { el.querySelector('#ro').onclick = () => { const v = el.querySelector('#rt').value.trim(); if (!v) return el.querySelector('#rt').focus(); close(); cb(v); }; });
      const act = k => {
        if (k === 'return') return ask(t('a_return'), t('reason_ph'), v => move('return', { comment: v }));
        if (k === 'cancel') return ask(t('a_cancel'), t('reason_ph'), v => move('cancel', { comment: v }));
        if (k === 'blocker') return ask(t('a_blocker'), t('blocker_ph'), v => move('blocker', { comment: v }));
        if (k === 'blocker_clear') return move('blocker', { clear: 'true' });
        if (k === 'reassign') return UI.modal(`<h2>${t('a_reassign')}</h2><label class="f">${t('pick_exec')}<input class="in" id="rq" placeholder="${t('who_ph')}" autocomplete="off"></label><div id="rl" style="margin-top:8px"></div>
            <div class="acts"><button class="btn" data-close>${t('cancel')}</button></div>`, (el, close) => {
          const q = el.querySelector('#rq'), l = el.querySelector('#rl'); let tm = null;
          const look = async () => { try { const items = (await web('assignees', { q: q.value.trim() })).items || [];
            l.innerHTML = items.slice(0, 8).map(x => `<div class="sess" style="cursor:pointer" data-p="${x.id}"><div class="t"><b>${esc(x.name)}</b><span>${esc(x.tab)} · ${esc(x.pos || '')}</span></div></div>`).join('');
            l.querySelectorAll('[data-p]').forEach(r => r.onclick = () => { close(); move('reassign', { exec_emp_id: +r.dataset.p }); }); } catch (e) { l.innerHTML = `<div class="err">${esc(e.message)}</div>`; } };
          q.oninput = () => { clearTimeout(tm); tm = setTimeout(look, 250); }; look();
        });
        return move(k);
      };
      paint();
    }

    // ---------- дзвіночок ----------
    async function bell(anchor) {
      const old = document.querySelector('.npop'); if (old) { old.remove(); return; }
      const pop = document.createElement('div'); pop.className = 'npop card'; pop.innerHTML = t('loading');
      document.body.appendChild(pop);
      const r = anchor.getBoundingClientRect(); pop.style.top = (r.bottom + 8) + 'px'; pop.style.right = Math.max(12, innerWidth - r.right) + 'px';
      const off = e => { if (!pop.contains(e.target) && !anchor.contains(e.target)) { pop.remove(); document.removeEventListener('click', off); } };
      setTimeout(() => document.addEventListener('click', off), 0);
      try {
        const items = (await web('notif')).items || [];
        pop.innerHTML = `<div style="display:flex;align-items:center;padding:12px 14px;border-bottom:1px solid var(--bd)"><b>${t('notif')}</b><span style="flex:1"></span><button class="btn sm" id="ra">${t('read_all')}</button></div>
          <div style="max-height:420px;overflow:auto">${items.length ? items.map(n => `<a class="nit ${n.read ? '' : 'un'}" href="${n.task_id ? '#task-' + n.task_id : '#home'}"><span>${esc(n.text)}</span><small>${fdt(n.at)}</small></a>`).join('') : `<p style="padding:14px;margin:0">${t('no_notif')}</p>`}</div>`;
        pop.querySelector('#ra').onclick = async () => { try { await web('notif_read', { all: true }); } catch (e) {} pop.remove(); ctx.refreshCounts(); };
        pop.querySelectorAll('.nit').forEach(a => a.onclick = () => { pop.remove(); setTimeout(ctx.refreshCounts, 800); });
      } catch (e) { pop.innerHTML = `<div class="err">${esc(e.message)}</div>`; }
    }

    return { my, board, create, card, bell, t };
  }

  const CSS = `.mh{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap}
.tp{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;padding:3px 10px 3px 8px;border-radius:999px;white-space:nowrap}
.tp .ico{width:16px;height:16px}.tp-order{background:#EEE8FD;color:#5B36B8}.tp-it{background:#E4ECFD;color:#2350B8}.tp-aho{background:#E3F4E6;color:#1E6B33}.tp-car{background:var(--or-soft);color:var(--or-ink)}
.tn{font-family:"PT Mono",monospace;color:var(--mu);font-size:13px}
.tlist{display:flex;flex-direction:column;gap:8px}
.trow{display:flex;flex-direction:column;gap:6px;padding:14px 16px;background:var(--card);border:1px solid var(--bd);border-radius:14px;text-decoration:none;color:var(--ink)}
.trow:hover{border-color:var(--or)}.trow .tl{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.trow .tl b{font-size:16px}
.trow .tm{display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:13px;color:var(--mu)}
.od{color:var(--er)!important;font-weight:700}
.tabs2 .cn:not(:empty){margin-left:6px;background:var(--or);color:#1B1B1B;border-radius:999px;font-size:11px;padding:1px 7px}
.bd{display:grid;grid-template-columns:repeat(4,minmax(220px,1fr));gap:12px;align-items:stretch;overflow:auto;min-height:calc(100vh - 260px)}
.bcol{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:8px;min-height:120px}
.bh{display:flex;align-items:center;gap:8px;font-weight:700;padding:2px 4px}.bh small{color:var(--mu);font-weight:400;margin-left:auto}
.bcard{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border:1px solid var(--bd);border-radius:12px;background:var(--bg);text-decoration:none;color:var(--ink);font-size:14px}
.bcard:hover{border-color:var(--or)}.bcard>span{font-size:12px;color:var(--mu)}.bcard .tp{align-self:flex-start}.bm{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.tgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.tcard{padding:16px;display:flex;flex-direction:column;gap:8px;text-align:left;align-items:flex-start;font-size:14px;color:var(--mu)}.tcard.on{border-color:var(--or);box-shadow:0 0 0 3px var(--or-soft)}
.sec .f{font-size:14px}
.bk{display:inline-flex;align-items:center;gap:4px;color:var(--mu);text-decoration:none;font-size:14px}
.steps2{display:flex;gap:4px}.steps2 div{flex:1;text-align:center;font-size:13px;font-weight:700;padding:8px 4px;border-radius:10px;background:var(--card);border:1px solid var(--bd);color:var(--mu)}
.steps2 .go{cursor:pointer;border:1px dashed var(--or);color:var(--ink)}.steps2 .go:hover{background:var(--or-soft)}
.bcard[draggable]{cursor:grab}.bcard.drg{opacity:.4}.bcol.ovr{outline:2px dashed var(--or);outline-offset:-2px;border-radius:14px}
.steps2 .done{background:var(--ok-bg);color:var(--ok);border-color:transparent}.steps2 .cur{background:var(--or);color:#1B1B1B;border-color:var(--or)}
.acts2{display:flex;gap:10px;flex-wrap:wrap}
.tcols{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:14px;align-items:start}
.msgs{display:flex;flex-direction:column;gap:10px}.msg{padding:10px 12px;border-radius:12px;background:var(--bg)}.msg.int{background:var(--wa-bg)}
.mhd{display:flex;gap:8px;align-items:center;font-size:13px;margin-bottom:4px}.mhd span{color:var(--mu)}
.ev{display:flex;flex-direction:column;font-size:13px;padding:6px 0;border-top:1px solid var(--bd)}.ev:first-of-type{border-top:0}.ev span:first-child{color:var(--mu)}
.npop{position:fixed;z-index:60;width:380px;max-width:calc(100vw - 24px);box-shadow:0 12px 40px rgba(0,0,0,.15);overflow:hidden}
.nit{display:flex;flex-direction:column;gap:2px;padding:10px 14px;border-bottom:1px solid var(--bd);text-decoration:none;color:var(--ink);font-size:14px}
.nit.un{background:var(--or-soft)}.nit small{color:var(--mu)}
@media (max-width:1100px){.tcols{grid-template-columns:1fr}.bd{grid-template-columns:repeat(4,240px)}}`;
  const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
  window.ZATasks = { api };
})();
