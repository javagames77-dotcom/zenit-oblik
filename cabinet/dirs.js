// Зеніт-Авто · CRM · кабінет · Напрями й виконавці (лише адміністратор) · v1.0
// Хто виконує заявки IT / АГЧ / ремонт машини в кожній філії, хто головний (отримує заявку одразу), список напрямів.
(function () {
  'use strict';
  const TX = {
    uk: {
      title: 'Напрями й виконавці', lead: 'Кому приходять заявки. ★ — головний: нова заявка філії одразу йде йому. Якщо головного немає, а виконавців кілька — заявка в загальній черзі, хто перший візьме, той і виконує.',
      t_it: 'Заявки IT', t_aho: 'Заявки АГЧ', t_car: 'Ремонт машин', all: 'Усі філії', all_hint: 'працюють для кожної філії',
      branch: 'Філія', execs: 'Виконавці', result: 'Нова заявка піде', add: 'Додати', none: 'нікого',
      r_main: 'одразу', r_one: 'одразу', r_pool: 'в чергу', r_people: 'людям', r_nobody: 'нікому — заявки зависнуть', r_all: 'як для всіх філій',
      inherited: 'усі філії', main_on: 'Зробити головним', main_off: 'Зняти «головний»', remove: 'Прибрати', remove_q: 'Прибрати виконавця з цієї філії?',
      pick: 'Додати виконавця', pick_ph: 'ПІБ або табельний №', pick_hint: 'Почніть вводити — мінімум 2 літери', close: 'Закрити',
      dirs: 'Напрями', dirs_lead: 'Напрям вибирають при створенні завдання — для звітів і фільтрів.', dir_add: 'Новий напрям', name_uk: 'Назва українською', name_ru: 'Назва російською',
      save: 'Зберегти', cancel: 'Скасувати', edit: 'Змінити', hide: 'Сховати', show: 'Показати', hidden: 'приховано', tasks: 'завдань', saved: 'Збережено', loading: 'Завантаження…'
    },
    ru: {
      title: 'Направления и исполнители', lead: 'Кому приходят заявки. ★ — главный: новая заявка филиала сразу идёт ему. Если главного нет, а исполнителей несколько — заявка в общей очереди, кто первый возьмёт, тот и выполняет.',
      t_it: 'Заявки IT', t_aho: 'Заявки АХО', t_car: 'Ремонт машин', all: 'Все филиалы', all_hint: 'работают для каждого филиала',
      branch: 'Филиал', execs: 'Исполнители', result: 'Новая заявка пойдёт', add: 'Добавить', none: 'никого',
      r_main: 'сразу', r_one: 'сразу', r_pool: 'в очередь', r_people: 'людям', r_nobody: 'никому — заявки зависнут', r_all: 'как для всех филиалов',
      inherited: 'все филиалы', main_on: 'Сделать главным', main_off: 'Снять «главный»', remove: 'Убрать', remove_q: 'Убрать исполнителя из этого филиала?',
      pick: 'Добавить исполнителя', pick_ph: 'ФИО или табельный №', pick_hint: 'Начните вводить — минимум 2 буквы', close: 'Закрыть',
      dirs: 'Направления', dirs_lead: 'Направление выбирают при создании задачи — для отчётов и фильтров.', dir_add: 'Новое направление', name_uk: 'Название на украинском', name_ru: 'Название на русском',
      save: 'Сохранить', cancel: 'Отмена', edit: 'Изменить', hide: 'Скрыть', show: 'Показать', hidden: 'скрыто', tasks: 'задач', saved: 'Сохранено', loading: 'Загрузка…'
    }
  };
  const CSS = `.dx-seg{display:flex;width:fit-content;background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:3px;height:44px;margin-bottom:12px}.dx-seg button{border:0;background:none;padding:0 16px;border-radius:9px;font-weight:700;cursor:pointer;color:var(--mu);font-size:14px}.dx-seg button.on{background:var(--or);color:#1B1B1B}
.dx-t{width:100%;border-collapse:collapse}.dx-t td,.dx-t th{padding:12px 14px;border-bottom:1px solid var(--bd);text-align:left;vertical-align:middle}.dx-t th{font-size:13px;color:var(--mu);font-weight:700}
.dx-t tr.allr td{background:var(--bg)}.dx-t td.br{width:200px;font-weight:700}.dx-t td.br small{display:block;font-weight:400;color:var(--mu);font-size:12px}.dx-t td.rs{width:260px;font-size:14px}.dx-t td.ad{width:120px;text-align:right}
.dx-c{display:inline-flex;align-items:center;gap:2px;background:var(--card);border:1px solid var(--bd);border-radius:999px;padding:3px 4px 3px 12px;margin:3px 6px 3px 0;font-size:14px}
.dx-c.mn{border-color:var(--or);background:var(--or-soft)}.dx-c.inh{color:var(--mu);padding-right:12px;border-style:dashed}.dx-c.inh i{font-style:normal;font-size:12px;margin-left:4px}
.dx-c button{border:0;background:none;width:28px;height:28px;border-radius:50%;cursor:pointer;color:var(--mu);font-size:15px;line-height:1}.dx-c button:hover{background:var(--bg);color:var(--ink)}.dx-c button.st.on{color:var(--or)}
.dx-ok{color:var(--ok);font-weight:700}.dx-wa{color:#B45309;font-weight:700}.dx-er{color:var(--er);font-weight:700}
.dx-d{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--bd)}.dx-d:last-child{border-bottom:0}.dx-d b{flex:1}.dx-d b small{font-weight:400;color:var(--mu);margin-left:8px}.dx-d.off b{color:var(--mu)}
.dx-pk{display:flex;flex-direction:column;gap:6px;max-height:340px;overflow:auto;margin-top:10px}.dx-pk button{text-align:left;border:1px solid var(--bd);background:var(--card);border-radius:10px;padding:10px 12px;cursor:pointer;font-size:14px;color:var(--ink)}.dx-pk button:hover{border-color:var(--or)}.dx-pk button span{display:block;color:var(--mu);font-size:12px}`;
  let cssOn = false;

  function mount(m, ctx) {
    const { web, esc, lang } = ctx;
    const t = k => TX[lang()][k] || TX.uk[k] || k;
    if (!cssOn) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); cssOn = true; }
    const st = mount.st || (mount.st = { type: 'it' });
    let D = null;
    const call = async (act, body) => { try { D = await web(act, body || {}); paint(); return true; } catch (e) { UI.toast(e.message); return false; } };

    const execsFor = br => D.execs.filter(x => x.type === st.type && (br === null ? !x.branches.length : x.branches.includes(br)));
    const mainOf = br => (D.mains.find(x => x.type === st.type && (x.branch_id === br || (br === null && x.branch_id == null))) || {}).emp_id;
    // що станеться з новою заявкою філії (повторює zenit_crm.auto_exec)
    const result = br => {
      const all = execsFor(null), own = br === null ? [] : execsFor(br);
      const pool = br === null ? all : own.concat(all.filter(a => !own.some(o => o.emp_id === a.emp_id)));
      const mOwn = br === null ? null : mainOf(br), mAll = mainOf(null);
      const nm = id => esc((pool.find(x => x.emp_id === id) || {}).name || '');
      if (mOwn && pool.some(x => x.emp_id === mOwn)) return `<span class="dx-ok">${t('r_main')} → ${nm(mOwn)}</span>`;
      if (mAll && pool.some(x => x.emp_id === mAll)) return `<span class="dx-ok">${t('r_main')} → ${nm(mAll)}</span>`;
      if (pool.length === 1) return `<span class="dx-ok">${t('r_one')} → ${esc(pool[0].name)}</span>`;
      if (pool.length > 1) return `<span class="dx-wa">${t('r_pool')} · ${pool.length} ${t('r_people')}</span>`;
      return `<span class="dx-er">${t('r_nobody')}</span>`;
    };
    const chip = (x, br) => { const main = mainOf(br) === x.emp_id;
      return `<span class="dx-c ${main ? 'mn' : ''}" title="${esc(x.tab + ' · ' + (x.pos || '') + ' · ' + (x.branch || ''))}">${esc(x.name)}
        <button class="st ${main ? 'on' : ''}" data-main="${x.emp_id}" data-br="${br === null ? '' : br}" title="${main ? t('main_off') : t('main_on')}">${main ? '★' : '☆'}</button>
        <button data-rm="${x.emp_id}" data-br="${br === null ? '' : br}" title="${t('remove')}">×</button></span>`; };
    const row = (br, name) => {
      const own = execsFor(br), inh = br === null ? [] : execsFor(null).filter(a => !own.some(o => o.emp_id === a.emp_id));
      return `<tr class="${br === null ? 'allr' : ''}"><td class="br">${esc(name)}${br === null ? `<small>${t('all_hint')}</small>` : ''}</td>
        <td>${own.map(x => chip(x, br)).join('')}${inh.map(x => `<span class="dx-c inh">${esc(x.name)}<i>· ${t('inherited')}</i></span>`).join('')}${!own.length && !inh.length ? `<span style="color:var(--mu)">${t('none')}</span>` : ''}</td>
        <td class="rs">${result(br)}</td><td class="ad"><button class="btn sm" data-add="${br === null ? '' : br}">+ ${t('add')}</button></td></tr>`;
    };
    let paint = () => {
      m.innerHTML = `<div class="mh"><div><h1>${t('title')}</h1><p class="lead" style="margin:4px 0 0;max-width:900px">${t('lead')}</p></div></div>
        <div class="dx-seg">${['it', 'aho', 'car'].map(x => `<button data-ty="${x}" class="${st.type === x ? 'on' : ''}">${t('t_' + x)}</button>`).join('')}</div>
        <section class="card" style="overflow:auto;margin-bottom:18px"><table class="dx-t"><thead><tr><th>${t('branch')}</th><th>${t('execs')}</th><th>${t('result')}</th><th></th></tr></thead>
          <tbody>${row(null, t('all'))}${D.branches.map(b => row(b.id, b.name)).join('')}</tbody></table></section>
        <section class="card sec"><div style="display:flex;align-items:flex-start;gap:12px"><div style="flex:1"><h2 style="margin:0">${t('dirs')}</h2><p style="margin:4px 0 0;color:var(--mu);font-size:14px">${t('dirs_lead')}</p></div>
          <button class="btn pri" id="dadd">+ ${t('dir_add')}</button></div>
          <div style="margin-top:8px">${D.dirs.map((d, i) => `<div class="dx-d ${d.active ? '' : 'off'}"><b>${esc(lang() === 'ru' ? d.name_ru : d.name_uk)}<small>${d.tasks} ${t('tasks')}${d.active ? '' : ' · ' + t('hidden')}</small></b>
            <button class="btn sm" data-mv="${d.id}" data-dir="-1" ${i === 0 ? 'disabled' : ''}>↑</button><button class="btn sm" data-mv="${d.id}" data-dir="1" ${i === D.dirs.length - 1 ? 'disabled' : ''}>↓</button>
            <button class="btn sm" data-ed="${d.id}">${t('edit')}</button><button class="btn sm" data-tg="${d.id}">${d.active ? t('hide') : t('show')}</button></div>`).join('')}</div></section>`;
      m.querySelectorAll('[data-ty]').forEach(b => b.onclick = () => { st.type = b.dataset.ty; paint(); });
      const br = b => b.dataset.br === '' ? null : +b.dataset.br;
      m.querySelectorAll('[data-main]').forEach(b => b.onclick = () => call('dx_main', { type: st.type, branch_id: br(b), emp_id: mainOf(br(b)) === +b.dataset.main ? null : +b.dataset.main }));
      m.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { if (confirm(t('remove_q'))) call('dx_remove', { type: st.type, branch_id: br(b), emp_id: +b.dataset.rm }); });
      m.querySelectorAll('[data-add]').forEach(b => b.onclick = () => pick(b.dataset.add === '' ? null : +b.dataset.add));
      m.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => call('dx_dir_move', { id: +b.dataset.mv, dir: +b.dataset.dir }));
      m.querySelectorAll('[data-tg]').forEach(b => b.onclick = () => call('dx_dir_toggle', { id: +b.dataset.tg }));
      m.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => dirForm(D.dirs.find(d => d.id === +b.dataset.ed)));
      m.querySelector('#dadd').onclick = () => dirForm(null);
    };
    const pick = br => UI.modal(`<h2>${t('pick')} · ${t('t_' + st.type)} · ${esc(br === null ? t('all') : (D.branches.find(x => x.id === br) || {}).name || '')}</h2>
        <input class="in" id="pq" placeholder="${t('pick_ph')}" autocomplete="off"><div class="dx-pk" id="pl"><p style="margin:0;color:var(--mu);font-size:14px">${t('pick_hint')}</p></div>
        <div class="acts"><button class="btn" data-close>${t('close')}</button></div>`, (el, close) => {
      const q = el.querySelector('#pq'), pl = el.querySelector('#pl'); let tm = null; q.focus();
      q.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => {
        if (q.value.trim().length < 2) { pl.innerHTML = `<p style="margin:0;color:var(--mu);font-size:14px">${t('pick_hint')}</p>`; return; }
        try { const items = (await web('emp_search', { q: q.value.trim() })).items || [];
          pl.innerHTML = items.map(x => `<button data-p="${x.id}">${esc(x.name_uk)}<span>${esc(x.tab)} · ${esc(x.pos_uk || '')} · ${esc(x.branch_uk || '')}</span></button>`).join('') || `<p style="margin:0;color:var(--mu)">—</p>`;
          pl.querySelectorAll('[data-p]').forEach(b => b.onclick = async () => { if (await call('dx_add', { type: st.type, branch_id: br, emp_id: +b.dataset.p })) { close(); UI.toast(t('saved')); } });
        } catch (e) { pl.innerHTML = `<div class="err">${esc(e.message)}</div>`; }
      }, 250); };
    });
    const dirForm = d => UI.modal(`<h2>${d ? t('edit') : t('dir_add')}</h2>
        <label class="f">${t('name_uk')}<input class="in" id="nu" value="${esc(d ? d.name_uk : '')}"></label>
        <label class="f">${t('name_ru')}<input class="in" id="nr" value="${esc(d ? d.name_ru : '')}"></label>
        <div class="acts"><button class="btn" data-close>${t('cancel')}</button><button class="btn pri" id="ds">${t('save')}</button></div>`, (el, close) => {
      el.querySelector('#nu').focus();
      el.querySelector('#ds').onclick = async () => { if (await call('dx_dir_save', { id: d ? d.id : null, name_uk: el.querySelector('#nu').value, name_ru: el.querySelector('#nr').value })) close(); };
    });

    // ---------- погодження ----------
    const AT = lang() === 'ru'
      ? { h: 'Согласование', lead: 'Какие задачи сначала согласовывают. Пока не согласовано — задача в «Новых» с пометкой «На согласовании», исполнители её не видят. Автору-ПМ и руководству согласовывать свои задачи не нужно.', add: 'Добавить правило', type: 'Вид задачи', any_type: 'Все виды', dir: 'Направление', any_dir: 'Любое', who: 'Кто согласует', pm: 'ПМ', boss: 'Руководитель автора', emp: 'Конкретный человек', urgent: 'Только «Срочно»', active: 'Включено', off: 'выключено', none: 'Правил нет — всё без согласования.', del_q: 'Удалить правило?', pending: 'Сейчас ждут согласования', no_pm: 'ПМ не назначен — согласует руководитель автора.', t_order: 'Поручения', t_dev: 'Доработки 1С / сайта', t_it: 'Заявки IT', t_aho: 'Заявки АХО', t_car: 'Ремонт машин', del: 'Удалить' }
      : { h: 'Погодження', lead: 'Які завдання спочатку погоджують. Поки не погоджено — завдання в «Нових» з позначкою «На погодженні», виконавці його не бачать. Автору-ПМ і керівництву погоджувати свої завдання не потрібно.', add: 'Додати правило', type: 'Вид завдання', any_type: 'Усі види', dir: 'Напрям', any_dir: 'Будь-який', who: 'Хто погоджує', pm: 'ПМ', boss: 'Керівник автора', emp: 'Конкретна людина', urgent: 'Лише «Терміново»', active: 'Увімкнено', off: 'вимкнено', none: 'Правил немає — усе без погодження.', del_q: 'Видалити правило?', pending: 'Зараз чекають погодження', no_pm: 'ПМ не призначено — погоджує керівник автора.', t_order: 'Доручення', t_dev: 'Доробки 1С / сайту', t_it: 'Заявки IT', t_aho: 'Заявки АГЧ', t_car: 'Ремонт машин', del: 'Видалити' };
    let AR = null;
    const apCall = async (act, body) => { try { AR = await web(act, body || {}); paintAppr(); return true; } catch (e) { UI.toast(e.message); return false; } };
    function paintAppr() {
      let box = m.querySelector('#apr');
      if (!box) { box = document.createElement('section'); box.className = 'card sec'; box.id = 'apr'; box.style.marginTop = '18px'; m.appendChild(box); }
      if (!AR) { box.innerHTML = t('loading'); return; }
      const whoTxt = r => r.who === 'emp' ? esc(r.emp ? r.emp.name : '?') : r.who === 'pm' ? AT.pm + (AR.has_pm ? '' : ' · <span style="color:var(--wa)">' + AT.no_pm + '</span>') : AT.boss;
      box.innerHTML = `<div style="display:flex;align-items:flex-start;gap:12px"><div style="flex:1"><h2 style="margin:0">${AT.h}</h2><p style="margin:4px 0 0;color:var(--mu);font-size:14px;max-width:820px">${AT.lead}</p></div>
          ${AR.can_edit ? `<button class="btn pri" id="apadd">+ ${AT.add}</button>` : ''}</div>
        ${AR.pending ? `<p style="margin:10px 0 0;font-size:14px">${AT.pending}: <b>${AR.pending}</b></p>` : ''}
        <div style="margin-top:8px">${AR.items.length ? AR.items.map(r => `<div class="dx-d ${r.active ? '' : 'off'}"><b>${r.type ? AT['t_' + r.type] : AT.any_type}${r.direction ? ' · ' + esc(r.direction) : ''}${r.urgent_only ? ' · ' + AT.urgent : ''}
            <small>${AT.who}: ${whoTxt(r)}${r.active ? '' : ' · ' + AT.off}</small></b>
            ${AR.can_edit ? `<button class="btn sm" data-are="${r.id}">${t('edit')}</button><button class="btn sm" data-ard="${r.id}">${AT.del}</button>` : ''}</div>`).join('') : `<p style="color:var(--mu)">${AT.none}</p>`}</div>`;
      const a = box.querySelector('#apadd'); if (a) a.onclick = () => apForm(null);
      box.querySelectorAll('[data-are]').forEach(b => b.onclick = () => apForm(AR.items.find(r => r.id === +b.dataset.are)));
      box.querySelectorAll('[data-ard]').forEach(b => b.onclick = () => { if (confirm(AT.del_q)) apCall('appr_rule_delete', { id: +b.dataset.ard }); });
    }
    const apForm = r => UI.modal(`<h2>${r ? t('edit') : AT.add}</h2>
        <label class="f">${AT.type}<select class="in" id="aty"><option value="">${AT.any_type}</option>${['dev', 'order', 'it', 'aho', 'car'].map(x => `<option value="${x}"${r && r.type === x ? ' selected' : ''}>${AT['t_' + x]}</option>`).join('')}</select></label>
        <label class="f">${AT.dir}<select class="in" id="adr"><option value="">${AT.any_dir}</option>${(D.dirs || []).filter(d => d.active).map(d => `<option value="${d.id}"${r && r.direction_id === d.id ? ' selected' : ''}>${esc(lang() === 'ru' ? d.name_ru : d.name_uk)}</option>`).join('')}</select></label>
        <label class="f">${AT.who}<select class="in" id="awh">${['pm', 'boss', 'emp'].map(x => `<option value="${x}"${(r ? r.who : 'pm') === x ? ' selected' : ''}>${AT[x]}</option>`).join('')}</select></label>
        <div id="aemp" style="display:none"><input class="in" id="aq" placeholder="${t('pick_ph')}" autocomplete="off" value="${esc(r && r.emp ? r.emp.name : '')}"><div class="dx-pk" id="apl"></div></div>
        <label class="chk"><input type="checkbox" id="aur" ${r && r.urgent_only ? 'checked' : ''}> ${AT.urgent}</label>
        <label class="chk"><input type="checkbox" id="aac" ${!r || r.active ? 'checked' : ''}> ${AT.active}</label>
        <div class="acts"><button class="btn" data-close>${t('cancel')}</button><button class="btn pri" id="asv">${t('save')}</button></div>`, (el, close) => {
      let emp = r ? r.emp_id : null;
      const wh = el.querySelector('#awh'), eb = el.querySelector('#aemp'), q = el.querySelector('#aq'), pl = el.querySelector('#apl'); let tm = null;
      const sync = () => { eb.style.display = wh.value === 'emp' ? '' : 'none'; }; wh.onchange = sync; sync();
      q.oninput = () => { emp = null; clearTimeout(tm); tm = setTimeout(async () => {
        if (q.value.trim().length < 2) { pl.innerHTML = ''; return; }
        try { const items = (await web('emp_search', { q: q.value.trim() })).items || [];
          pl.innerHTML = items.map(x => `<button data-p="${x.id}" data-n="${esc(x.name_uk)}">${esc(x.name_uk)}<span>${esc(x.tab)} · ${esc(x.pos_uk || '')}</span></button>`).join('');
          pl.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { emp = +b.dataset.p; q.value = b.dataset.n; pl.innerHTML = ''; });
        } catch (e) { pl.innerHTML = `<div class="err">${esc(e.message)}</div>`; } }, 250); };
      el.querySelector('#asv').onclick = async () => {
        if (await apCall('appr_rule_save', { id: r ? r.id : null, type: el.querySelector('#aty').value, direction_id: el.querySelector('#adr').value, who: wh.value, emp_id: emp,
          urgent_only: el.querySelector('#aur').checked, active: el.querySelector('#aac').checked })) { close(); UI.toast(t('saved')); }
      };
    });
    const paint0 = paint;
    paint = () => { paint0(); paintAppr(); };

    m.innerHTML = t('loading');
    call('dx_get');
    web('appr_rules').then(d => { AR = d; if (D) paintAppr(); }).catch(() => {});
  }
  window.ZADirs = { mount };
})();
