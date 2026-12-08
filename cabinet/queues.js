// Зеніт-Авто · CRM · кабінет · Черги розробників · v1.0
// Колонка на кожного розробника. Порядок задають керівництво, адмін, ПМ і керівник розробника (↑ ↓ або перетягуванням).
// Закріплену позицію зсуває лише той, хто закріпив, або адміністратор. Розробник бачить свою чергу, без змін.
(function () {
  'use strict';
  const TX = {
    uk: {
      title: 'Черги розробників', edit: 'Ви задаєте фактичний порядок роботи', view: 'Лише перегляд: порядок задає керівник',
      tasks: 'завдань', empty: 'Черга порожня', pin: 'Закріпити', unpin: 'Відкріпити', pinned: 'закріпив(ла)', wish: 'побажання замовника: №',
      unassigned: 'Чекають призначення розробника', assign: 'Призначити', none: 'Розробників ще немає — видайте роль «Розробник» у «Користувачах».',
      s_new: 'Нова', s_work: 'В роботі', s_check: 'На перевірці', k_bug: 'Помилка', k_improve: 'Доробка', k_feature: 'Нова функція', urgent: 'Терміново',
      lead: 'Тут керівник задає, в якому порядку кожен розробник бере доробки. Нові доробки стають у кінець черги.', loading: 'Завантаження…', pick: 'Кому призначити', cancel: 'Скасувати'
    },
    ru: {
      title: 'Очереди разработчиков', edit: 'Вы задаёте фактический порядок работы', view: 'Только просмотр: порядок задаёт руководитель',
      tasks: 'задач', empty: 'Очередь пуста', pin: 'Закрепить', unpin: 'Открепить', pinned: 'закрепил(а)', wish: 'пожелание заказчика: №',
      unassigned: 'Ждут назначения разработчика', assign: 'Назначить', none: 'Разработчиков пока нет — выдайте роль «Разработчик» в «Пользователях».',
      s_new: 'Новая', s_work: 'В работе', s_check: 'На проверке', k_bug: 'Ошибка', k_improve: 'Доработка', k_feature: 'Новая функция', urgent: 'Срочно',
      lead: 'Здесь руководитель задаёт, в каком порядке каждый разработчик берёт доработки. Новые доработки встают в конец очереди.', loading: 'Загрузка…', pick: 'Кому назначить', cancel: 'Отмена'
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
.qun{display:flex;flex-direction:column;gap:8px}`;
  let cssOn = false;

  function mount(m, ctx) {
    const { web, esc, ic, lang } = ctx;
    const t = k => TX[lang()][k] || TX.uk[k] || k;
    if (!cssOn) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); cssOn = true; }
    const PAL = [['#1B1B1B', '#fff'], ['#2350B8', '#fff'], ['#E36A1C', '#fff'], ['#1E6B33', '#fff'], ['#5B36B8', '#fff'], ['#0F766E', '#fff']];
    const av = (name, sz) => { const w = (name || '').trim().split(/\s+/); const ini = ((w[0] || '')[0] || '') + ((w[1] || '')[0] || ''); let h = 0; for (const c of name || '') h = (h * 31 + c.charCodeAt(0)) >>> 0; const c = PAL[h % PAL.length];
      return `<span class="tav" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * .38)}px;background:${c[0]};color:${c[1]};margin:0">${esc(ini.toUpperCase())}</span>`; };
    const SP = { new: 'p-mu', work: 'p-wa', check: 'p-bl' };
    const sp = s => `<span class="pill ${SP[s] || 'p-mu'}">${t('s_' + s)}</span>`;
    const kind = x => x.dev_kind ? `<span class="tp tp-dk-${x.dev_kind}">${t('k_' + x.dev_kind)}</span>` : '';
    let D = null;

    const item = (x, i, n, ed) => `<div class="qi ${x.pinned ? 'pn' : ''}" data-id="${x.id}" ${ed && !x.pinned ? 'draggable="true"' : ''}><span class="pos">${i + 1}</span>
        <div style="min-width:0"><a class="tt" href="#task-${x.id}">${esc(x.title)}</a>
          <div class="ml">${kind(x)}${sp(x.status)}${x.priority === 'urgent' ? `<span class="pill p-er">${t('urgent')}</span>` : ''}${x.pinned ? `<span class="qpin">${ic('tack')}${t('pinned')} ${esc((x.pinned.name || '').split(' ')[1] || x.pinned.name || '')}</span>` : ''}${x.wish ? `<span>${t('wish')} ${x.wish}</span>` : ''}</div>
        ${ed ? `<div class="qb2"><button class="btn sm" data-mv="${x.id}" data-d="-1" ${i === 0 ? 'disabled' : ''} title="↑">${ic('up')}</button><button class="btn sm" data-mv="${x.id}" data-d="1" ${i === n - 1 ? 'disabled' : ''} title="↓">${ic('dn')}</button>
          <button class="btn sm" data-pin="${x.id}">${ic('tack')} ${x.pinned ? t('unpin') : t('pin')}</button></div>` : ''}</div></div>`;

    const paint = () => {
      const anyEdit = D.items.some(q => q.can_edit);
      m.innerHTML = `<div class="mh"><div><h1>${t('title')}</h1><p class="lead" style="margin:4px 0 0">${t('lead')}</p></div><span class="mu">${anyEdit ? t('edit') : t('view')}</span></div>
        ${(D.unassigned || []).length ? `<section class="card sec"><h2>${t('unassigned')} · ${D.unassigned.length}</h2><div class="qun">${D.unassigned.map(x => `<div class="qi"><span class="pos">·</span>
            <div style="min-width:0"><a class="tt" href="#task-${x.id}">${esc(x.title)}</a><div class="ml">${kind(x)}${sp(x.status)}<span>${esc(x.author && x.author.name || '')}</span></div></div>
            <div class="qb"><a class="btn sm pri" href="#task-${x.id}">${t('assign')}</a></div></div>`).join('')}</div></section>` : ''}
        ${D.items.length ? `<div class="qs">${D.items.map(q => `<section class="qcol" data-dev="${q.id}"><div class="qh">${av(q.name, 36)}<div><b>${esc(q.name)}</b><span>${esc(q.pos || '')} · ${t('tasks')}: ${q.tasks.length}</span></div></div>
            ${q.tasks.length ? q.tasks.map((x, i) => item(x, i, q.tasks.length, q.can_edit)).join('') : `<div class="qempty">${t('empty')}</div>`}</section>`).join('')}</div>`
          : `<div class="card sec"><p style="margin:0">${t('none')}</p></div>`}`;
      const run = async (act, body) => { try { const r = await web(act, body); const q = D.items.find(x => x.id === r.dev); if (q) q.tasks = r.tasks; paint(); } catch (e) { UI.toast(e.message); } };
      m.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => run('q_move', { task_id: +b.dataset.mv, dir: +b.dataset.d }));
      m.querySelectorAll('[data-pin]').forEach(b => b.onclick = () => run('q_pin', { task_id: +b.dataset.pin }));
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
          const dir = to < from ? -1 : 1; let r = null;
          try { for (let k = 0; k < Math.abs(to - from); k++) r = await web('q_move', { task_id: id, dir }); } catch (x) { UI.toast(x.message); }
          if (r) { const q = D.items.find(x => x.id === r.dev); if (q) q.tasks = r.tasks; }
          load();
        };
      });
    };
    const load = async () => { try { D = await web('queues'); paint(); } catch (e) { m.innerHTML = `<div class="err">${esc(e.message)}</div>`; } };
    m.innerHTML = t('loading'); load();
  }
  window.ZAQueues = { mount };
})();
