// Зеніт-Авто · CRM · кабінет · Водії і склад · v1.1
// Хто водій (вкладка «Рейси» в застосунку) і хто комірник (вкладка «Талони»). Видає керівництво, кадри або адміністратор.
(function () {
  'use strict';
  const TX = {
    uk: { title: 'Водії і склад', lead: 'Роль водія відкриває в застосунку працівника вкладку «Рейси», роль комірника — «Талони» (фото талону на завантаження). Логіст отримує сповіщення, коли для талону немає маршрутного листа. Працівник має бути з активованим застосунком.',
          add: 'Додати працівника', name: 'Працівник', driver: 'Водій', storekeeper: 'Комірник', logist: 'Логіст', app: 'Застосунок', app_on: 'активовано', app_off: 'не активовано',
          empty: 'Ще нікого не додано', search: 'Прізвище або табельний номер', hint: 'Введіть щонайменше 2 літери', saved: 'Збережено', loading: 'Завантаження…', close: 'Закрити',
          pick_role: 'Яку роль видати?' },
    ru: { title: 'Водители и склад', lead: 'Роль водителя открывает в приложении сотрудника вкладку «Рейсы», роль кладовщика — «Талоны» (фото талона на загрузку). Логист получает уведомление, когда для талона нет маршрутного листа. Приложение у сотрудника должно быть активировано.',
          add: 'Добавить сотрудника', name: 'Сотрудник', driver: 'Водитель', storekeeper: 'Кладовщик', logist: 'Логист', app: 'Приложение', app_on: 'активировано', app_off: 'не активировано',
          empty: 'Пока никого не добавлено', search: 'Фамилия или табельный номер', hint: 'Введите хотя бы 2 буквы', saved: 'Сохранено', loading: 'Загрузка…', close: 'Закрыть',
          pick_role: 'Какую роль выдать?' }
  };
  const CSS = `.dr-t{width:100%;border-collapse:collapse}.dr-t th{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mu);text-align:left;padding:12px 14px;background:var(--bg);border-bottom:1px solid var(--bd)}
.dr-t td{padding:10px 14px;border-bottom:1px solid var(--bd);vertical-align:middle;font-size:15px}.dr-t tr:last-child td{border-bottom:0}.dr-t small{display:block;color:var(--mu);font-size:13px}
.dr-sw{position:relative;display:inline-block;width:48px;height:28px}.dr-sw input{opacity:0;width:0;height:0}.dr-sw span{position:absolute;inset:0;background:var(--bd);border-radius:999px;cursor:pointer;transition:.15s}
.dr-sw span:before{content:"";position:absolute;width:22px;height:22px;left:3px;top:3px;background:#fff;border-radius:50%;transition:.15s;box-shadow:0 1px 2px rgba(0,0,0,.2)}.dr-sw input:checked+span{background:var(--or)}.dr-sw input:checked+span:before{transform:translateX(20px)}
.dr-pl{display:flex;flex-direction:column;gap:6px;max-height:320px;overflow:auto}.dr-pl button{display:flex;flex-direction:column;align-items:flex-start;text-align:left;padding:10px 12px;border:1px solid var(--bd);border-radius:12px;background:var(--card);cursor:pointer;font-weight:700}
.dr-pl button span{font-weight:400;font-size:13px;color:var(--mu)}.dr-pl button:hover{border-color:var(--or)}`;
  let cssOn = false;
  function mount(m, ctx) {
    const { web, esc, ic, lang } = ctx;
    const t = k => TX[lang()][k] || TX.uk[k] || k;
    if (!cssOn) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); cssOn = true; }
    let items = [];
    const sw = (x, role) => `<label class="dr-sw"><input type="checkbox" data-emp="${x.emp_id}" data-role="${role}" ${(x.roles || []).includes(role) ? 'checked' : ''}><span></span></label>`;
    const paint = () => {
      m.innerHTML = `<div class="mh"><div><h1>${t('title')}</h1><p class="lead" style="margin:4px 0 0;max-width:900px">${t('lead')}</p></div><button class="btn pri" id="dradd">${ic('plus')} ${t('add')}</button></div>
        <section class="card" style="overflow:auto;padding:0">${items.length ? `<table class="dr-t"><thead><tr><th>${t('name')}</th><th>${t('driver')}</th><th>${t('storekeeper')}</th><th>${t('logist')}</th><th>${t('app')}</th></tr></thead><tbody>
          ${items.map(x => `<tr><td><b>${esc(lang() === 'ru' ? x.name_ru || x.name : x.name)}</b><small>${esc(x.tab_no || '')} · ${esc(x.pos || '')}</small></td>
            <td>${sw(x, 'driver')}</td><td>${sw(x, 'storekeeper')}</td><td>${sw(x, 'logist')}</td><td>${x.app ? `<span class="pill p-ok">${t('app_on')}</span>` : `<span class="pill p-mu">${t('app_off')}</span>`}</td></tr>`).join('')}</tbody></table>`
          : `<p style="padding:18px;margin:0">${t('empty')}</p>`}</section>`;
      m.querySelector('#dradd').onclick = add;
      m.querySelectorAll('[data-emp]').forEach(el => el.onchange = () => set(+el.dataset.emp, el.dataset.role, el.checked));
    };
    const set = async (emp, role, on) => { try { await web('drv_member_set', { emp_id: emp, role, on }); UI.toast(t('saved')); } catch (e) { UI.toast(e.message); } load(); };
    const add = () => UI.modal(`<h2>${t('add')}</h2><input class="in" id="drq" placeholder="${esc(t('search'))}"><div class="dr-pl" id="drl" style="margin-top:10px"><p style="margin:0;color:var(--mu);font-size:14px">${t('hint')}</p></div>
        <div class="acts"><button class="btn" data-close>${t('close')}</button></div>`, (el, close) => {
      const q = el.querySelector('#drq'), pl = el.querySelector('#drl'); let tm = null; q.focus();
      q.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => {
        if (q.value.trim().length < 2) { pl.innerHTML = `<p style="margin:0;color:var(--mu);font-size:14px">${t('hint')}</p>`; return; }
        try {
          const list = (await web('emp_search', { q: q.value.trim() })).items || [];
          pl.innerHTML = list.map(x => `<button data-p="${x.id}">${esc(x.name_uk)}<span>${esc(x.tab || '')} · ${esc(x.pos_uk || '')} · ${esc(x.branch_uk || '')}</span>
              <span style="display:flex;gap:6px;margin-top:6px"><span class="btn sm" data-r="driver">${t('driver')}</span><span class="btn sm" data-r="storekeeper">${t('storekeeper')}</span><span class="btn sm" data-r="logist">${t('logist')}</span></span></button>`).join('') || '<p style="margin:0;color:var(--mu)">—</p>';
          pl.querySelectorAll('[data-p]').forEach(b => b.onclick = async e => {
            const r = e.target.closest('[data-r]'); if (!r) return;
            await set(+b.dataset.p, r.dataset.r, true); close();
          });
        } catch (e) { pl.innerHTML = `<div class="err">${esc(e.message)}</div>`; }
      }, 250); };
    });
    const load = async () => { try { items = (await web('drv_members')).items || []; paint(); } catch (e) { m.innerHTML = `<div class="err">${esc(e.message)}</div>`; } };
    m.innerHTML = t('loading'); load();
  }
  window.ZADrivers = { mount, can: has => has('admin') || has('lead') || has('hr') };
})();
