// Зеніт-Авто · CRM у застосунку · вкладка «Команда» (керівники) і «Повідомити про відсутність» (усі) · v1.0
(function () {
  'use strict';
  if (!window.ZACRM) return;
  const { call, page, ic, P, vibe, L } = ZACRM._;
  const esc = UI.esc;
  Object.assign(P, { cal: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>', team: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M17 11a3 3 0 1 0 0-6M21 20c0-2-1.5-4-4-4.5"/>' });
  const TX = {
    uk: {
      tab: 'Команда', subs_n: 'підлеглих · з кадрів', of: 'з', c_late2: 'Запізнились / немає', wait_dec: 'Чекає вашого рішення', sub_of: 'підлеглий', report_hint: 'Захворів, відпустка, відгул, з дому — керівнику', c_in: 'На роботі', c_late: 'Запізнилися', c_none: 'Не відмітилися', c_away: 'Відсутні', reqs: 'Чекають рішення', approve: 'Погодити', reject: 'Відхилити',
      reason: 'Причина відмови', ok: 'Готово', empty: 'Підлеглих поки немає', ask: 'Запитати, де він', asked: 'Запитання надіслано',
      s_in: 'На роботі', s_lunch: 'Обід', s_duty: 'По службі', s_out: 'Пішов', s_off: 'Вихідний', s_none: 'Не відмітився', s_notyet: 'Ще не прийшов', s_nocontrol: 'Не підключений', s_away: 'Відсутній',
      k_vacation: 'Відпустка', k_sick: 'Захворів', k_trip: 'Відрядження', k_leave: 'Відгул', k_unpaid: 'Без збереження з/п', k_remote: 'З дому', k_other: 'Інше',
      late: 'запізн.', min: 'хв', report: 'Повідомити про відсутність', why: 'Що сталося', from: 'З', to: 'По', note: 'Коментар (необов’язково)', send: 'Надіслати керівнику',
      sent: 'Надіслано керівнику', mine: 'Мої заявки', st_new: 'чекає рішення', st_approved: 'погоджено', st_rejected: 'відхилено', absence: 'Оформити відсутність', saved: 'Збережено',
      today: 'Сьогодні', give_task: 'Поставити завдання', ts_new: 'Нова', ts_work: 'В роботі', ts_check: 'На перевірці', no_punch: 'Відміток немає', e_IN: 'Прихід', e_OUT: 'Ухід', e_BREAK_OUT: 'На обід', e_BREAK_IN: 'З обіду', e_DUTY_OUT: 'По службі', e_DUTY_IN: 'Зі служби', month: 'Цей місяць', lates: 'Запізнень', absents: 'Неявок', tasks: 'Відкриті завдання'
    },
    ru: {
      tab: 'Команда', subs_n: 'подчинённых · из кадров', of: 'из', c_late2: 'Опоздали / нет', wait_dec: 'Ждёт вашего решения', sub_of: 'подчинён', report_hint: 'Заболел, отпуск, отгул, из дома — руководителю', c_in: 'На работе', c_late: 'Опоздали', c_none: 'Не отметились', c_away: 'Отсутствуют', reqs: 'Ждут решения', approve: 'Согласовать', reject: 'Отклонить',
      reason: 'Причина отказа', ok: 'Готово', empty: 'Подчинённых пока нет', ask: 'Спросить, где он', asked: 'Вопрос отправлен',
      s_in: 'На работе', s_lunch: 'Обед', s_duty: 'По службе', s_out: 'Ушёл', s_off: 'Выходной', s_none: 'Не отметился', s_notyet: 'Ещё не пришёл', s_nocontrol: 'Не подключён', s_away: 'Отсутствует',
      k_vacation: 'Отпуск', k_sick: 'Заболел', k_trip: 'Командировка', k_leave: 'Отгул', k_unpaid: 'Без сохранения з/п', k_remote: 'Из дома', k_other: 'Другое',
      late: 'опозд.', min: 'мин', report: 'Сообщить об отсутствии', why: 'Что случилось', from: 'С', to: 'По', note: 'Комментарий (необязательно)', send: 'Отправить руководителю',
      sent: 'Отправлено руководителю', mine: 'Мои заявки', st_new: 'ждёт решения', st_approved: 'согласовано', st_rejected: 'отклонено', absence: 'Оформить отсутствие', saved: 'Сохранено',
      today: 'Сегодня', give_task: 'Поставить задачу', ts_new: 'Новая', ts_work: 'В работе', ts_check: 'На проверке', no_punch: 'Отметок нет', e_IN: 'Приход', e_OUT: 'Уход', e_BREAK_OUT: 'На обед', e_BREAK_IN: 'С обеда', e_DUTY_OUT: 'По службе', e_DUTY_IN: 'Со службы', month: 'Этот месяц', lates: 'Опозданий', absents: 'Неявок', tasks: 'Открытые задачи'
    }
  };
  const t = k => TX[L()][k] || TX.uk[k] || k;
  const KINDS = ['sick', 'vacation', 'leave', 'remote', 'trip', 'unpaid', 'other'];
  const ST = { in: 'p-ok', lunch: 'p-wa', duty: 'p-bl', out: 'p-mu', off: 'p-mu', none: 'p-er', notyet: 'p-mu', nocontrol: 'p-mu', away: 'p-bl' };
  const fd = s => s ? new Date(s + 'T00:00:00').toLocaleDateString(L() === 'ru' ? 'ru-RU' : 'uk-UA', { day: '2-digit', month: '2-digit' }) : '';
  const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const pill = n => `<span class="pill ${ST[n.state] || 'p-mu'}">${esc(n.state === 'away' && n.away ? t('k_' + n.away) : t('s_' + n.state))}</span>`;
  const css = document.createElement('style');
  css.textContent = `.tm-c{display:grid;grid-template-columns:1fr 1fr;gap:8px}.tm-c div{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:12px 14px;font-size:13px;color:var(--mu)}
.tm-c b{display:block;font-size:24px;color:var(--ink);margin-top:2px}
.tm-li{background:var(--card);border:1px solid var(--bd);border-radius:16px;overflow:hidden}.tm-row{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:12px;align-items:center;width:100%;text-align:left;padding:11px 14px;background:none;border:0;border-top:1px solid var(--bd);color:var(--ink)}.tm-row:first-child{border-top:0}
.tm-av{width:40px;height:40px;border-radius:50%;background:var(--or-soft);color:var(--or-ink);display:grid;place-items:center;font-weight:800;font-size:14px}.tm-m{min-width:0;display:flex;flex-direction:column;gap:2px}.tm-m b{font-size:15.5px}.tm-m small{font-size:12.5px;color:var(--mu);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tm-rr{display:flex;flex-direction:column;align-items:flex-end;gap:4px;font-size:12px;color:var(--mu);white-space:nowrap}.tm-bt{display:grid;grid-template-columns:1fr 1fr;gap:8px}.tm-bt .btn{height:50px}.tm-c .er b{color:var(--er)}
.tm-p{display:flex;flex-direction:column;gap:4px;width:100%;text-align:left;padding:12px 14px;background:var(--card);border:1px solid var(--bd);border-radius:14px;color:var(--ink)}
.tm-p b{font-size:16px}.tm-p .m{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:13px;color:var(--mu)}
.tm-r{background:var(--card);border:1px solid var(--or);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:8px}
.tm-r .a{display:flex;gap:8px}.tm-r .a .btn{flex:1;height:46px}
.tm-k{display:grid;grid-template-columns:1fr 1fr;gap:8px}.tm-k button{height:52px;border-radius:12px;border:1px solid var(--bd);background:var(--card);font-weight:700;font-size:15px;color:var(--ink)}
.tm-k button.on{border-color:var(--or);background:var(--or-soft)}`;
  document.head.appendChild(css);

  let ME = null;
  async function me(S) { try { ME = (await call(S.token, 'me')).user; } catch (e) {} return ME; }
  const isHead = u => u && (u.roles || []).some(r => ['head', 'lead', 'admin', 'hr'].includes(r));

  // ---------- вкладка «Команда» ----------
  async function view(v, S) {
    v.innerHTML = `<h2 class="t">${t('tab')}</h2><div id="tmb">…</div>`;
    const box = v.querySelector('#tmb'); box.style.cssText = 'display:flex;flex-direction:column;gap:10px';
    let d, rq = [];
    const [r1, r2] = await Promise.allSettled([call(S.token, 'team'), call(S.token, 'absence_reqs')]);   // паралельно
    if (r1.status !== 'fulfilled') { box.innerHTML = `<div class="zc-err">${esc(r1.reason.message)}</div>`; return; }
    d = r1.value; rq = r2.status === 'fulfilled' ? (r2.value.items || []) : [];
    const c = d.counts || {}, items = d.items || [];
    const sh = n => (n || '').split(' ').slice(0, 2).join(' ');
    const ini = n => (n || '').split(' ').slice(0, 2).map(w => w[0] || '').join('').toUpperCase();
    const tm = x => x.now.arrival ? esc(x.now.arrival) : '';
    v.querySelector('.t').insertAdjacentHTML('afterend', `<p class="sub" style="margin:-6px 0 4px">${items.length} ${t('subs_n')}</p>`);
    box.innerHTML = `<div class="tm-c"><div><span>${t('c_in')}</span><b style="color:var(--ok)">${c.in || 0} ${t('of')} ${c.total || items.length}</b></div>
        <div><span>${t('c_late2')}</span><b style="color:${c.late || c.none ? 'var(--er)' : 'inherit'}">${c.late || 0} / ${c.none || 0}</b></div></div>
      ${rq.map(r => `<div class="tm-r"><span style="color:var(--mu);font-size:13px">${t('wait_dec')}</span><b>${esc(sh(r.emp.name))}: ${t('k_' + r.kind).toLowerCase()} ${fd(r.from)}${r.to !== r.from ? '–' + fd(r.to) : ''}</b>${r.note ? `<span style="font-size:14px;color:var(--mu)">${esc(r.note)}</span>` : ''}
          <div class="a"><button class="btn pri" type="button" data-ok="${r.id}">${t('approve')}</button><button class="btn" type="button" data-no="${r.id}">${t('reject')}</button></div></div>`).join('')}
      ${items.length ? `<div class="tm-li">${items.map(x => `<button type="button" class="tm-row" data-id="${x.id}" style="${x.depth > 1 ? 'padding-left:' + (14 + (x.depth - 1) * 22) + 'px' : ''}">
          <span class="tm-av">${esc(ini(x.name))}</span><span class="tm-m"><b>${esc(sh(x.name))}</b><small>${esc(x.pos || '')}${x.depth > 1 && x.manager ? ' · ' + t('sub_of') + ' ' + esc(sh(x.manager)) : ''}</small></span>
          <span class="tm-rr">${pill(x.now)}<small>${x.now.late ? `+${x.now.late} ${t('min')} · ` : ''}${tm(x)}</small></span></button>`).join('')}</div>` : `<p class="zc-mu">${t('empty')}</p>`}
      <div class="tm-bt"><button class="btn" type="button" id="tabs">${t('absence')}</button><button class="btn pri" type="button" id="tgt">${t('give_task')}</button></div>`;
    box.querySelector('#tabs').onclick = () => {   // спершу обрати людину
      const w = page(t('absence'), `<div class="tm-li">${items.map(x => `<button type="button" class="tm-row" data-pk="${x.id}"><span class="tm-av">${esc(ini(x.name))}</span><span class="tm-m"><b>${esc(sh(x.name))}</b><small>${esc(x.pos || '')}</small></span><span class="tm-rr">›</span></button>`).join('')}</div>`, true);
      w.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => { w.remove(); absPage(S, +b.dataset.pk, () => view(v, S)); });
    };
    box.querySelector('#tgt').onclick = () => ZACRM.taskCreate && ZACRM.taskCreate(S, ['head'], () => view(v, S));
    box.querySelectorAll('[data-ok]').forEach(b => b.onclick = async () => { try { await call(S.token, 'absence_decide', { id: +b.dataset.ok, ok: true }); vibe(40); view(v, S); } catch (e) { UI.toast(e.message); } });
    box.querySelectorAll('[data-no]').forEach(b => b.onclick = () => {
      const w = page(t('reject'), `<div class="zt-lb">${t('reason')}</div><textarea class="zt-in" id="rs" rows="3"></textarea><div class="zc-acts"><button class="btn pri" type="button" id="ok">${t('ok')}</button></div>`);
      w.querySelector('#ok').onclick = async () => { try { await call(S.token, 'absence_decide', { id: +b.dataset.no, ok: false, reason: w.querySelector('#rs').value }); w.remove(); view(v, S); } catch (e) { UI.toast(e.message); } };
    });
    box.querySelectorAll('[data-id]').forEach(b => b.onclick = () => personPage(S, +b.dataset.id, () => view(v, S)));
  }

  // ---------- картка людини (коротко) ----------
  async function personPage(S, id, done) {
    const el = page('…', `<div id="pp">…</div>`); const box = el.querySelector('#pp'); box.style.cssText = 'display:flex;flex-direction:column;gap:12px';
    let d; try { d = await call(S.token, 'person', { emp_id: id }); } catch (e) { box.innerHTML = `<div class="zc-err">${esc(e.message)}</div>`; return; }
    const p = d.person, mo = p.month || {};
    el.querySelector('.zc-hd').lastChild.textContent = p.name_uk;
    box.innerHTML = `<div class="zc-mu">${esc(p.tab)} · ${esc(p.pos_uk || '')}</div>
      <div class="zt-kv"><span>${t('today')}</span><span>${pill(p.now)}</span>${(p.today || []).map(x => `<span>${esc(x.at)}</span><span>${t('e_' + x.event)} · ${esc(x.gate || '')}</span>`).join('') || `<span></span><span>${t('no_punch')}</span>`}</div>
      <div class="zt-kv"><span>${t('month')}</span><span></span><span>${t('lates')}</span><b>${mo.late}</b><span>${t('absents')}</span><b>${mo.absent}</b></div>
      ${(p.tasks || []).length ? `<div class="zt-lb">${t('tasks')}</div>` + p.tasks.map(x => `<button type="button" class="tm-p" data-tk="${x.id}"><b>${esc(x.title)}</b><span class="m"><span>#${x.id}</span><span>${esc(t('ts_' + x.status))}</span><span style="margin-left:auto">›</span></span></button>`).join('') : ''}
      <div class="zt-acts" style="margin-top:6px">${d.can_task && ZACRM.taskNew ? `<button class="btn pri" type="button" id="gt">${t('give_task')}</button>` : ''}${p.now.state === 'none' && d.can_absence ? `<button class="btn" type="button" id="ask">${t('ask')}</button>` : ''}
        ${d.can_absence ? `<button class="btn pri" type="button" id="abs">${t('absence')}</button>` : ''}</div>`;
    const ask = box.querySelector('#ask'); if (ask) ask.onclick = async () => { try { await call(S.token, 'where_ask', { emp_id: id }); UI.toast(t('asked')); } catch (e) { UI.toast(e.message); } };
    box.querySelectorAll('[data-tk]').forEach(b => b.onclick = () => ZACRM.taskOpen && ZACRM.taskOpen(S, +b.dataset.tk, () => {}));
    const gt = box.querySelector('#gt'); if (gt) gt.onclick = () => ZACRM.taskNew(S, { id: p.id, name: p.name_uk }, () => { el.remove(); personPage(S, id, done); });
    const ab = box.querySelector('#abs'); if (ab) ab.onclick = () => absPage(S, id, () => { el.remove(); done && done(); });
  }

  // ---------- форма відсутності: своя (заявка) або підлеглого (одразу) ----------
  function absPage(S, empId, done) {
    let kind = 'sick';
    const el = page(empId ? t('absence') : t('report'), `<div class="zt-lb">${t('why')}</div><div class="tm-k" id="kk">${KINDS.map(k => `<button type="button" data-k="${k}" class="${k === kind ? 'on' : ''}">${t('k_' + k)}</button>`).join('')}</div>
      <div style="display:flex;gap:8px"><div style="flex:1;display:flex;flex-direction:column;gap:6px"><div class="zt-lb">${t('from')}</div><input class="zt-in" type="date" id="f" value="${today()}"></div>
        <div style="flex:1;display:flex;flex-direction:column;gap:6px"><div class="zt-lb">${t('to')}</div><input class="zt-in" type="date" id="tt" value="${today()}"></div></div>
      <div class="zt-lb">${t('note')}</div><input class="zt-in" id="nt" maxlength="300"><div class="zc-err" id="er" hidden></div>
      ${empId ? '' : `<div id="my"></div>`}
      <div class="zc-acts"><button class="btn pri" type="button" id="go">${empId ? t('absence') : t('send')}</button></div>`);
    el.querySelector('#kk').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; kind = b.dataset.k; el.querySelectorAll('#kk button').forEach(x => x.classList.toggle('on', x === b)); };
    const f = el.querySelector('#f'), to = el.querySelector('#tt'); f.onchange = () => { if (to.value < f.value) to.value = f.value; };
    if (!empId) (async () => { try { const d = await call(S.token, 'my_absences'); const rs = d.requests || [];
      if (rs.length) el.querySelector('#my').innerHTML = `<div class="zt-lb">${t('mine')}</div>` + rs.slice(0, 5).map(r => `<div class="zt-msg">${t('k_' + r.kind)}, ${fd(r.from)}${r.to !== r.from ? '–' + fd(r.to) : ''} — <b>${t('st_' + r.status)}</b>${r.reason ? ' · ' + esc(r.reason) : ''}</div>`).join(''); } catch (e) {} })();
    let busy = false;
    el.querySelector('#go').onclick = async () => {
      if (busy) return; busy = true; const er = el.querySelector('#er'); er.hidden = true;
      try {
        if (empId) await call(S.token, 'absence_save', { emp_id: empId, kind, from: f.value, to: to.value, note: el.querySelector('#nt').value });
        else await call(S.token, 'absence_req', { kind, from: f.value, to: to.value, note: el.querySelector('#nt').value });
        vibe(40); UI.toast(empId ? t('saved') : t('sent')); el.remove(); done && done();
      } catch (e) { er.textContent = e.message; er.hidden = false; busy = false; }
    };
  }

  // рядок у профілі: «Повідомити про відсутність»
  const baseButtons = ZACRM.profileButtons, baseBind = ZACRM.bindProfile;
  ZACRM.profileButtons = S => (S && S.token && !S.pending ? `<button class="zc-li" type="button" data-zc="absreq">${ic('cal')}<span>${t('report')}<small style="display:block;font-weight:400;color:var(--mu);font-size:12.5px">${t('report_hint')}</small></span><span class="r">›</span></button>` : '') + baseButtons(S);
  ZACRM.bindProfile = (root, S) => { baseBind(root, S); const b = root.querySelector('[data-zc=absreq]'); if (b) b.onclick = () => absPage(S, null); };

  async function badge(S) {
    if (!S || !S.token || S.pending) return;
    let n = 0; try { n = ((await call(S.token, 'absence_reqs')).items || []).length; } catch (e) { return; }
    const b = document.querySelector('.tabbar [data-tab=team]'); if (!b) return;
    let s = b.querySelector('.zt-bd'); if (!s) { s = document.createElement('span'); s.className = 'zt-bd'; b.appendChild(s); }
    s.textContent = n || ''; s.style.display = n ? '' : 'none';
  }
  Object.assign(window.ZACRM, { teamBadge: badge, teamView: view, teamLabel: () => t('tab'), teamMe: me, isHead });
})();
