// Зеніт-Авто · CRM · кабінет · Черги співробітників · v1.1
// Черга = відкриті завдання людини по порядку. Порядок задає її керівник (по ланцюжку), керівництво, адмін; для розробників — ще ПМ.
// Закріплену позицію зсуває лише той, хто закріпив, або адміністратор. Вкладка «Черги» в «Моїй команді» і блок у картці співробітника.
(function () {
  'use strict';
  const TX = {
    uk: {
      title: 'Черги', edit: 'Ви задаєте фактичний порядок роботи', view: 'Лише перегляд: порядок задає керівник',
      tasks: 'завдань', empty: 'Черга порожня', pin: 'Закріпити', unpin: 'Відкріпити', pinned: 'закріпив(ла)', wish: 'побажання замовника: №',
      unassigned: 'Чекають призначення розробника', assign: 'Призначити', none: 'Підлеглих поки немає.', main: 'головний', co: 'співвиконавець', q_title: 'Черга завдань',
      s_new: 'Нова', s_work: 'В роботі', s_check: 'На перевірці', t_order: 'Доручення', t_it: 'Заявка IT', t_aho: 'Заявка АГЧ', t_car: 'Ремонт машини', k_bug: 'Помилка', k_improve: 'Доробка', k_feature: 'Нова функція', urgent: 'Терміново',
      lead: 'Ви задаєте, в якому порядку кожен співробітник бере завдання. Нові стають у кінець, термінові — вище. Співробітник бачить свій порядок у «Мої завдання».', loading: 'Завантаження…', pick: 'Кому призначити', cancel: 'Скасувати'
    },
    ru: {
      title: 'Очереди', edit: 'Вы задаёте фактический порядок работы', view: 'Только просмотр: порядок задаёт руководитель',
      tasks: 'задач', empty: 'Очередь пуста', pin: 'Закрепить', unpin: 'Открепить', pinned: 'закрепил(а)', wish: 'пожелание заказчика: №',
      unassigned: 'Ждут назначения разработчика', assign: 'Назначить', none: 'Подчинённых пока нет.', main: 'главный', co: 'соисполнитель', q_title: 'Очередь задач',
      s_new: 'Новая', s_work: 'В работе', s_check: 'На проверке', t_order: 'Поручение', t_it: 'Заявка IT', t_aho: 'Заявка АХО', t_car: 'Ремонт машины', k_bug: 'Ошибка', k_improve: 'Доработка', k_feature: 'Новая функция', urgent: 'Срочно',
      lead: 'Вы задаёте, в каком порядке каждый сотрудник берёт задачи. Новые встают в конец, срочные — выше. Сотрудник видит свой порядок в «Мои задачи».', loading: 'Загрузка…', pick: 'Кому назначить', cancel: 'Отмена'
    }
  };
  const CSS = `.qs{display:flex;gap:14px;overflow-x:auto;padding-bottom:8px;align-items:flex-start}
.qcol{flex:0 0 380px;background:rgba(0,0,0,.045);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:10px}
.qh{display:flex;align-items:center;gap:10px;padding:2px 2px 4px}.qh b{display:block;font-size:16px}.qh span{font-size:13px;color:var(--mu)}
.qcol .qi{cursor:default;grid-template-columns:30px minmax(0,1fr);align-items:start}.qcol .qi .pos{padding-top:2px}.qb2{display:flex;gap:6px;margin-top:10px}.qb2 .ico{width:15px;height:15px}.qcol .qi[draggable]{cursor:grab}.qcol .qi.drg{opacity:.4}.qcol.ovr{outline:2px dashed var(--or);outline-offset:-2px}
.qi .tt{color:var(--ink);font-weight:700;text-decoration:none;font-size:15px;line-height:1.3}.qi .tt:hover{color:var(--or-ink)}
.qi .ml{margin-top:5px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:12.5px;color:var(--mu)}
.qpin{display:inline-flex;align-items:center;gap:4px;background:var(--or-soft);color:var(--or-ink);border-radius:999px;padding:2px 9px;font-weight:700}.qpin .ico{width:13px;height:13px}
.qi.pn{border-color:var(--or)}.qempty{padding:16px;text-align:center;color:var(--mu);font-size:14px;border:1px dashed var(--bd);border-radius:12px}
.qun{display:flex;flex-direction:column;gap:8px}.qsingle{overflow:visible}.qsingle .qcol{flex:1 1 auto;background:none;padding:0}`;
  let cssOn = false;

  function mount(m, ctx, opt) {
    opt = opt || {};
    const { web, esc, ic, lang } = ctx;
    const t = k => TX[lang()][k] || TX.uk[k] || k;
    if (!cssOn) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); cssOn = true; }
    const PAL = [['#1B1B1B', '#fff'], ['#2350B8', '#fff'], ['#E36A1C', '#fff'], ['#1E6B33', '#fff'], ['#5B36B8', '#fff'], ['#0F766E', '#fff']];
    const av = (name, sz) => { const w = (name || '').trim().split(/\s+/); const ini = ((w[0] || '')[0] || '') + ((w[1] || '')[0] || ''); let h = 0; for (const c of name || '') h = (h * 31 + c.charCodeAt(0)) >>> 0; const c = PAL[h % PAL.length];
      return `<span class="tav" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * .38)}px;background:${c[0]};color:${c[1]};margin:0">${esc(ini.toUpperCase())}</span>`; };
    const SP = { new: 'p-mu', work: 'p-wa', check: 'p-bl' };
    const sp = s => `<span class="pill ${SP[s] || 'p-mu'}">${t('s_' + s)}</span>`;
    const kind = x => x.type === 'dev' && x.dev_kind ? `<span class="tp tp-dk-${x.dev_kind}">${t('k_' + x.dev_kind)}</span>` : `<span class="tp tp-${x.type}">${t('t_' + x.type)}</span>`;
    let D = null;

    const item = (x, i, n, ed) => `<div class="qi ${x.pinned ? 'pn' : ''}" data-id="${x.id}" ${ed && !x.pinned ? 'draggable="true"' : ''}><span class="pos">${i + 1}</span>
        <div style="min-width:0"><a class="tt" href="#task-${x.id}">${esc(x.title)}</a>
          <div class="ml">${kind(x)}${sp(x.status)}${x.priority === 'urgent' ? `<span class="pill p-er">${t('urgent')}</span>` : ''}${x.pinned ? `<span class="qpin">${ic('tack')}${t('pinned')} ${esc((x.pinned.name || '').split(' ')[1] || x.pinned.name || '')}</span>` : ''}${x.main === false ? `<span>${t('co')}</span>` : ''}${x.wish ? `<span>${t('wish')} ${x.wish}</span>` : ''}</div>
        ${ed ? `<div class="qb2"><button class="btn sm" data-mv="${x.id}" data-d="-1" ${i === 0 ? 'disabled' : ''} title="↑">${ic('up')}</button><button class="btn sm" data-mv="${x.id}" data-d="1" ${i === n - 1 ? 'disabled' : ''} title="↓">${ic('dn')}</button>
          <button class="btn sm" data-pin="${x.id}">${ic('tack')} ${x.pinned ? t('unpin') : t('pin')}</button></div>` : ''}</div></div>`;

    const paint = () => {
      const anyEdit = D.items.some(q => q.can_edit);
      m.innerHTML = `${opt.single ? '' : opt.embedded ? `<p class="mu" style="margin:0 0 12px;font-size:14px">${t('lead')}</p>` : `<div class="mh"><div><h1>${t('title')}</h1><p class="lead" style="margin:4px 0 0">${t('lead')}</p></div><span class="mu">${anyEdit ? t('edit') : t('view')}</span></div>`}
        ${(D.unassigned || []).length ? `<section class="card sec"><h2>${t('unassigned')} · ${D.unassigned.length}</h2><div class="qun">${D.unassigned.map(x => `<div class="qi"><span class="pos">·</span>
            <div style="min-width:0"><a class="tt" href="#task-${x.id}">${esc(x.title)}</a><div class="ml">${kind(x)}${sp(x.status)}<span>${esc(x.author && x.author.name || '')}</span></div></div>
            <div class="qb"><a class="btn sm pri" href="#task-${x.id}">${t('assign')}</a></div></div>`).join('')}</div></section>` : ''}
        ${D.items.length ? `<div class="qs ${opt.single ? 'qsingle' : ''}">${D.items.map(q => `<section class="qcol" data-dev="${q.id}">${opt.single ? '' : `<div class="qh">${av(q.name, 36)}<div><b>${esc(q.name)}</b><span>${esc(q.pos || '')} · ${t('tasks')}: ${q.tasks.length}</span></div></div>`}
            ${q.tasks.length ? q.tasks.map((x, i) => item(x, i, q.tasks.length, q.can_edit)).join('') : `<div class="qempty">${t('empty')}</div>`}</section>`).join('')}</div>`
          : `<div class="card sec"><p style="margin:0">${t('none')}</p></div>`}`;
      const run = async (act, body) => { try { const r = await web(act, body); const q = D.items.find(x => x.id === r.emp_id); if (q) q.tasks = r.tasks; paint(); } catch (e) { UI.toast(e.message); } };
      m.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => run('q_move', { emp_id: +b.closest('[data-dev]').dataset.dev, task_id: +b.dataset.mv, dir: +b.dataset.d }));
      m.querySelectorAll('[data-pin]').forEach(b => b.onclick = () => run('q_pin', { emp_id: +b.closest('[data-dev]').dataset.dev, task_id: +b.dataset.pin }));
      // перетягування всередині колонки: послідовні кроки ↑/↓ до потрібного місця
      m.querySelectorAll('.qcol').forEach(col => {
        let drag = null;
        col.querySelectorAll('.qi[draggable]').forEach(el => {
          el.ondragstart = e => { drag = el; el.classList.add('drg'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', el.dataset.id); };
          el.ondragend = () => { el.classList.remove('drg'); col.classList.remove('ovr'); };
        });
        col.ondragover = e => { if (!drag) return; e.preventDefault(); col.classList.add('ovr'); };
        col.ondragleave = e => { if (!col.contains(e.relatedTarget)) col.classList.remove('ovr'); };
        col.ondrop = async e => {
          e.preventDefault(); col.classList.remove('ovr'); if (!drag) return;
          const rows = [...col.querySelectorAll('.qi')], from = rows.indexOf(drag);
          let to = rows.findIndex(r => { const b = r.getBoundingClientRect(); return e.clientY < b.top + b.height / 2; }); if (to < 0) to = rows.length - 1; else if (to > from) to -= 1;
          const id = +drag.dataset.id; drag = null; if (to === from) return;
          try { const r = await web('q_place', { emp_id: +col.dataset.dev, task_id: id, to: to + 1 }); const q = D.items.find(x => x.id === r.emp_id); if (q) q.tasks = r.tasks; paint(); } catch (x) { UI.toast(x.message); }
        };
      });
    };
    const load = async () => { try { D = await web('queues'); paint(); } catch (e) { m.innerHTML = `<div class="err">${esc(e.message)}</div>`; } };
    m.innerHTML = t('loading'); load();
  }
  // черга одного співробітника — для картки співробітника
  function one(box, ctx, empId) {
    const { web } = ctx;
    const load = async () => {
      let r; try { r = await web('queue', { emp_id: empId }); } catch (e) { box.innerHTML = `<div class="err">${ctx.esc(e.message)}</div>`; return; }
      // перевикористовуємо колонку з mount: малюємо як одну колонку без заголовка
      const holder = document.createElement('div'); box.innerHTML = ''; box.appendChild(holder);
      mount(holder, Object.assign({}, ctx, { web: async (act, body) => act === 'queues' ? { items: [{ id: empId, name: '', pos: '', can_edit: r.can_edit, tasks: r.tasks }], unassigned: [] } : web(act, body) }), { embedded: true, single: true });
    };
    load();
  }
  window.ZAQueues = { mount, one };
})();
