// Зеніт-Авто · кабінет · моя команда, картка співробітника, відсутності · v1.0
(function () {
  'use strict';
  const TX = {
    uk: {
      team: 'Моя команда', lead: 'Хто зараз на роботі — з відміток «обліку». Підлеглі підлеглих — з відступом.', c_in: 'На роботі', c_late: 'Запізнилися',
      c_none: 'Не відмітилися', c_away: 'Відсутні', c_req: 'Чекають рішення', search: 'Пошук: ПІБ або табельний', empty: 'Підлеглих поки немає. Керівника вказує адміністратор у «Користувачі».',
      s_in: 'На роботі', s_lunch: 'Обід', s_duty: 'По службі', s_out: 'Пішов', s_off: 'Вихідний', s_none: 'Не відмітився', s_notyet: 'Ще не прийшов', s_nocontrol: 'Не підключений', s_away: 'Відсутній',
      k_vacation: 'Відпустка', k_sick: 'Лікарняний', k_trip: 'Відрядження', k_leave: 'Відгул', k_unpaid: 'Без збереження з/п', k_remote: 'З дому', k_other: 'Інше',
      late: 'запізнення', min: 'хв', tasks: 'задач', card: 'Картка', give_task: 'Поставити завдання', absence: 'Відсутність', ask: 'Запитати, де він', asked: 'Запитання надіслано',
      abs: 'Відсутності', abs_lead: 'Заявки від працівників і журнал відсутностей вашої команди. Оформлені тут дні «облік» не рахує неявками.',
      reqs: 'Чекають рішення', no_reqs: 'Нових заявок немає', approve: 'Погодити', reject: 'Відхилити', reason: 'Причина відмови', journal: 'Журнал', add_abs: 'Оформити відсутність',
      who: 'Співробітник', kind: 'Причина', from: 'З', to: 'По', note: 'Коментар', save: 'Зберегти', cancel: 'Скасувати', saved: 'Збережено', del: 'Видалити', del_q: 'Видалити відсутність?',
      by: 'оформив', nothing: 'Немає записів', back: 'Назад', today: 'Сьогодні', month: 'Цей місяць', worked: 'Відпрацьовано', days: 'Днів з відмітками', lates: 'Запізнень',
      earlies: 'Ранніх уходів / без уходу', absents: 'Неявок', excused: 'Поважних', abs_list: 'Відсутності', open_tasks: 'Відкриті завдання', no_punch: 'Сьогодні відміток немає',
      manager: 'Керівник', phone: 'Телефон', app: 'Застосунок', linked: 'прив’язаний', not_linked: 'не прив’язаний',
      e_IN: 'Прихід', e_OUT: 'Ухід', e_BREAK_OUT: 'На обід', e_BREAK_IN: 'З обіду', e_DUTY_OUT: 'По службі', e_DUTY_IN: 'Зі служби', h: 'год', req_new: 'чекає', req_approved: 'погоджено', req_rejected: 'відхилено'
    },
    ru: {
      team: 'Моя команда', lead: 'Кто сейчас на работе — по отметкам «обліку». Подчинённые подчинённых — с отступом.', c_in: 'На работе', c_late: 'Опоздали',
      c_none: 'Не отметились', c_away: 'Отсутствуют', c_req: 'Ждут решения', search: 'Поиск: ФИО или табельный', empty: 'Подчинённых пока нет. Руководителя указывает администратор в «Пользователи».',
      s_in: 'На работе', s_lunch: 'Обед', s_duty: 'По службе', s_out: 'Ушёл', s_off: 'Выходной', s_none: 'Не отметился', s_notyet: 'Ещё не пришёл', s_nocontrol: 'Не подключён', s_away: 'Отсутствует',
      k_vacation: 'Отпуск', k_sick: 'Больничный', k_trip: 'Командировка', k_leave: 'Отгул', k_unpaid: 'Без сохранения з/п', k_remote: 'Из дома', k_other: 'Другое',
      late: 'опоздание', min: 'мин', tasks: 'задач', card: 'Карточка', give_task: 'Поставить задачу', absence: 'Отсутствие', ask: 'Спросить, где он', asked: 'Вопрос отправлен',
      abs: 'Отсутствия', abs_lead: 'Заявки сотрудников и журнал отсутствий вашей команды. Оформленные здесь дни «облік» не считает неявками.',
      reqs: 'Ждут решения', no_reqs: 'Новых заявок нет', approve: 'Согласовать', reject: 'Отклонить', reason: 'Причина отказа', journal: 'Журнал', add_abs: 'Оформить отсутствие',
      who: 'Сотрудник', kind: 'Причина', from: 'С', to: 'По', note: 'Комментарий', save: 'Сохранить', cancel: 'Отмена', saved: 'Сохранено', del: 'Удалить', del_q: 'Удалить отсутствие?',
      by: 'оформил', nothing: 'Нет записей', back: 'Назад', today: 'Сегодня', month: 'Этот месяц', worked: 'Отработано', days: 'Дней с отметками', lates: 'Опозданий',
      earlies: 'Ранних уходов / без ухода', absents: 'Неявок', excused: 'Уважительных', abs_list: 'Отсутствия', open_tasks: 'Открытые задачи', no_punch: 'Сегодня отметок нет',
      manager: 'Руководитель', phone: 'Телефон', app: 'Приложение', linked: 'привязано', not_linked: 'не привязано',
      e_IN: 'Приход', e_OUT: 'Уход', e_BREAK_OUT: 'На обед', e_BREAK_IN: 'С обеда', e_DUTY_OUT: 'По службе', e_DUTY_IN: 'Со службы', h: 'ч', req_new: 'ждёт', req_approved: 'согласовано', req_rejected: 'отклонено'
    }
  };
  const KINDS = ['vacation', 'sick', 'leave', 'remote', 'trip', 'unpaid', 'other'];
  const ST_CLS = { in: 'p-ok', lunch: 'p-wa', duty: 'p-bl', out: 'p-mu', off: 'p-mu', none: 'p-er', notyet: 'p-mu', nocontrol: 'p-mu', away: 'p-bl' };

  function api(ctx) {
    const { web, esc, ic, lang } = ctx;
    const t = k => TX[lang()][k] || TX.uk[k] || k;
    const fd = s => s ? new Date(s + 'T00:00:00').toLocaleDateString(lang() === 'ru' ? 'ru-RU' : 'uk-UA', { day: '2-digit', month: '2-digit' }) : '';
    const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const stPill = n => { const s = n.state === 'away' && n.away ? t('k_' + n.away) : t('s_' + n.state); return `<span class="pill ${ST_CLS[n.state] || 'p-mu'}">${esc(s)}</span>`; };
    const hm = m => `${Math.floor((m || 0) / 60)} ${t('h')} ${String((m || 0) % 60).padStart(2, '0')} ${t('min')}`;

    // ---------- команда ----------
    async function team(m) {
      m.innerHTML = `<div class="mh"><div><h1>${t('team')}</h1><p class="lead" style="margin:4px 0 0">${t('lead')}</p></div></div><div id="tb">…</div>`;
      let d; try { d = await web('team'); } catch (e) { m.querySelector('#tb').innerHTML = `<div class="err">${esc(e.message)}</div>`; return; }
      const c = d.counts || {};
      const box = m.querySelector('#tb');
      box.innerHTML = `<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(170px,1fr));margin-bottom:14px">
          ${[['in', 'c_in'], ['late', 'c_late'], ['none', 'c_none'], ['away', 'c_away'], ['requests', 'c_req']].map(x => `<${x[0] === 'requests' ? 'a href="#abs"' : 'div'} class="card tile" style="text-decoration:none;color:inherit"><p>${t(x[1])}</p><b style="font-size:30px;${x[0] === 'none' && c.none ? 'color:var(--er)' : ''}">${c[x[0]] || 0}</b></${x[0] === 'requests' ? 'a' : 'div'}>`).join('')}</div>
        <input class="in" id="tq" placeholder="${t('search')}" style="width:300px;margin-bottom:10px">
        <div class="card" style="overflow:auto"><div id="tl"></div></div>`;
      const draw = q => {
        const items = (d.items || []).filter(x => !q || x.name.toLowerCase().includes(q) || String(x.tab) === q);
        m.querySelector('#tl').innerHTML = items.length ? `<table class="tb"><tbody>${items.map(x => `<tr data-id="${x.id}">
            <td style="padding-left:${12 + (x.depth - 1) * 24}px"><b>${esc(x.name)}</b><div style="font-size:13px;color:var(--mu)">${esc(x.tab)} · ${esc(x.pos || '')}</div></td>
            <td>${stPill(x.now)}${x.now.late ? ` <span class="pill p-er">${t('late')} ${x.now.late} ${t('min')}</span>` : ''}</td>
            <td style="color:var(--mu);font-size:14px">${x.now.arrival ? esc(x.now.arrival) : ''}${x.now.last_at && x.now.last_at !== x.now.arrival ? ' → ' + esc(x.now.last_at) : ''}</td>
            <td style="color:var(--mu);font-size:14px">${x.tasks ? x.tasks + ' ' + t('tasks') : ''}</td>
            <td style="text-align:right;white-space:nowrap">${x.now.state === 'none' ? `<button class="btn sm" data-ask="${x.id}">${t('ask')}</button> ` : ''}<button class="btn sm" data-abs="${x.id}" data-n="${esc(x.name)}">${t('absence')}</button></td></tr>`).join('')}</tbody></table>`
          : `<p style="padding:14px;margin:0">${t('empty')}</p>`;
        m.querySelectorAll('tr[data-id]').forEach(r => r.onclick = e => { if (e.target.closest('button')) return; location.hash = '#person-' + r.dataset.id; });
        m.querySelectorAll('[data-abs]').forEach(b => b.onclick = () => absForm({ id: +b.dataset.abs, name: b.dataset.n }, () => team(m)));
        m.querySelectorAll('[data-ask]').forEach(b => b.onclick = async () => { try { await web('where_ask', { emp_id: +b.dataset.ask }); UI.toast(t('asked')); } catch (e) { UI.toast(e.message); } });
      };
      let tm = null; m.querySelector('#tq').oninput = e => { clearTimeout(tm); tm = setTimeout(() => draw(e.target.value.trim().toLowerCase()), 200); };
      draw('');
    }

    // ---------- форма відсутності (керівник) ----------
    function absForm(emp, done) {
      UI.modal(`<h2>${t('add_abs')}</h2><form id="af" style="display:flex;flex-direction:column;gap:10px">
          ${emp ? `<div><b>${esc(emp.name)}</b></div>` : `<label class="f">${t('who')}<input class="in" id="aw" autocomplete="off"></label><div id="awl"></div>`}
          <label class="f">${t('kind')}<select class="in" name="kind">${KINDS.map(k => `<option value="${k}">${t('k_' + k)}</option>`).join('')}</select></label>
          <div style="display:flex;gap:10px"><label class="f" style="flex:1">${t('from')}<input class="in" type="date" name="from" value="${today()}" required></label>
            <label class="f" style="flex:1">${t('to')}<input class="in" type="date" name="to" value="${today()}" required></label></div>
          <label class="f">${t('note')}<input class="in" name="note" maxlength="300"></label><div class="err" id="ae" hidden></div>
          <div class="acts"><button class="btn" type="button" data-close>${t('cancel')}</button><button class="btn pri" type="submit">${t('save')}</button></div></form>`,
        (el, close) => {
          let empId = emp ? emp.id : null;
          const aw = el.querySelector('#aw');
          if (aw) { let tm = null; aw.oninput = () => { empId = null; clearTimeout(tm); tm = setTimeout(async () => {
            const l = el.querySelector('#awl');
            try { const items = (await web('assignees', { q: aw.value.trim() })).items || [];
              l.innerHTML = items.slice(0, 6).map(x => `<div class="sess" style="cursor:pointer" data-p="${x.id}" data-n="${esc(x.name)}"><div class="t"><b>${esc(x.name)}</b><span>${esc(x.tab)} · ${esc(x.pos || '')}</span></div></div>`).join('');
              l.querySelectorAll('[data-p]').forEach(r => r.onclick = () => { empId = +r.dataset.p; aw.value = r.dataset.n; l.innerHTML = ''; });
            } catch (e) { l.innerHTML = `<div class="err">${esc(e.message)}</div>`; } }, 250); }; }
          const f = el.querySelector('#af');
          f.from.onchange = () => { if (f.to.value < f.from.value) f.to.value = f.from.value; };
          f.onsubmit = async e => { e.preventDefault(); const er = el.querySelector('#ae');
            if (!empId) { er.textContent = t('who'); er.hidden = false; return; }
            try { await web('absence_save', { emp_id: empId, kind: f.kind.value, from: f.from.value, to: f.to.value, note: f.note.value }); close(); UI.toast(t('saved')); done && done(); }
            catch (x) { er.textContent = x.message; er.hidden = false; } };
        });
    }

    // ---------- відсутності ----------
    async function absences(m) {
      m.innerHTML = `<div class="mh"><div><h1>${t('abs')}</h1><p class="lead" style="margin:4px 0 0">${t('abs_lead')}</p></div><button class="btn pri" id="aa">${ic('plus')} ${t('add_abs')}</button></div>
        <section class="card sec"><h2>${t('reqs')}</h2><div id="rq">…</div></section><section class="card sec"><h2>${t('journal')}</h2><div id="jr">…</div></section>`;
      m.querySelector('#aa').onclick = () => absForm(null, () => absences(m));
      try {
        const items = (await web('absence_reqs')).items || [];
        const box = m.querySelector('#rq');
        box.innerHTML = items.length ? items.map(r => `<div class="sess"><div class="t"><b>${esc(r.emp.name)} — ${t('k_' + r.kind)}, ${fd(r.from)}${r.to !== r.from ? '–' + fd(r.to) : ''}</b><span>${esc(r.note || '')}</span></div>
            <button class="btn sm pri" data-ok="${r.id}">${t('approve')}</button><button class="btn sm" data-no="${r.id}">${t('reject')}</button></div>`).join('') : `<p style="margin:0">${t('no_reqs')}</p>`;
        box.querySelectorAll('[data-ok]').forEach(b => b.onclick = async () => { try { await web('absence_decide', { id: +b.dataset.ok, ok: true }); absences(m); ctx.refreshCounts(); } catch (e) { UI.toast(e.message); } });
        box.querySelectorAll('[data-no]').forEach(b => b.onclick = () => UI.modal(`<h2>${t('reject')}</h2><label class="f">${t('reason')}<input class="in" id="rr"></label><div class="acts"><button class="btn" data-close>${t('cancel')}</button><button class="btn pri" id="ro">${t('reject')}</button></div>`,
          (el, close) => { el.querySelector('#ro').onclick = async () => { try { await web('absence_decide', { id: +b.dataset.no, ok: false, reason: el.querySelector('#rr').value }); close(); absences(m); } catch (e) { UI.toast(e.message); } }; }));
      } catch (e) { m.querySelector('#rq').innerHTML = `<div class="err">${esc(e.message)}</div>`; }
      try {
        const items = (await web('absences')).items || [];
        const box = m.querySelector('#jr');
        box.innerHTML = items.length ? `<table class="tb"><tbody>${items.map(a => `<tr style="cursor:default"><td><b>${esc(a.emp.name)}</b> <span class="mono" style="color:var(--mu)">${esc(a.emp.tab)}</span></td>
            <td><span class="pill p-bl">${t('k_' + a.kind)}</span></td><td>${fd(a.from)}${a.to !== a.from ? ' – ' + fd(a.to) : ''}</td><td style="color:var(--mu);font-size:13px">${esc(a.note || '')}${a.by ? ' · ' + t('by') + ': ' + esc(a.by) : ''}</td>
            <td style="text-align:right"><button class="btn sm" data-del="${a.id}">${t('del')}</button></td></tr>`).join('')}</tbody></table>` : `<p style="margin:0">${t('nothing')}</p>`;
        box.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm(t('del_q'))) return; try { await web('absence_delete', { id: +b.dataset.del }); absences(m); } catch (e) { UI.toast(e.message); } });
      } catch (e) { m.querySelector('#jr').innerHTML = `<div class="err">${esc(e.message)}</div>`; }
    }

    // ---------- картка співробітника ----------
    async function person(m, id) {
      m.innerHTML = '…';
      let d; try { d = await web('person', { emp_id: id }); } catch (e) { m.innerHTML = `<div class="err">${esc(e.message)}</div>`; return; }
      const p = d.person, mo = p.month || {};
      m.innerHTML = `<div><a href="javascript:history.back()" class="bk">${ic('back')} ${t('back')}</a></div>
        <div class="mh"><div><h1>${esc(p.name_uk)}</h1><p class="lead" style="margin:4px 0 0">${esc(p.tab)} · ${esc(p.pos_uk || '')} · ${esc(p.branch_uk || '')}</p></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">${d.can_task ? `<a class="btn" href="#new">${t('give_task')}</a>` : ''}${d.can_absence ? `<button class="btn" id="pa">${t('absence')}</button>` : ''}</div></div>
        <div class="tcols"><div style="display:flex;flex-direction:column;gap:14px">
          <section class="card sec"><h2>${t('today')} ${stPill(p.now)}${p.now.late ? ` <span class="pill p-er">${t('late')} ${p.now.late} ${t('min')}</span>` : ''}</h2>
            ${(p.today || []).length ? (p.today).map(x => `<div class="ev"><span>${esc(x.at)}</span><b>${t('e_' + x.event)}</b><span>${esc(x.gate || '')}</span></div>`).join('') : `<p style="margin:0;color:var(--mu)">${t('no_punch')}</p>`}</section>
          <section class="card sec"><h2>${t('month')}</h2><div class="kv"><span>${t('worked')}</span><b>${hm(mo.worked_min)}</b><span>${t('days')}</span><span style="color:var(--ink)">${mo.days}</span>
            <span>${t('lates')}</span><span style="color:${mo.late ? 'var(--er)' : 'var(--ink)'}">${mo.late}${mo.late_min ? ` (${mo.late_min} ${t('min')})` : ''}</span><span>${t('earlies')}</span><span style="color:var(--ink)">${mo.early}</span>
            <span>${t('absents')}</span><span style="color:${mo.absent ? 'var(--er)' : 'var(--ink)'}">${mo.absent}</span><span>${t('excused')}</span><span style="color:var(--ink)">${mo.excused}</span></div></section>
          <section class="card sec"><h2>${t('open_tasks')}</h2>${(p.tasks || []).length ? p.tasks.map(x => `<a class="trow" href="#task-${x.id}"><div class="tl"><b>${esc(x.title)}</b><span class="tn">#${x.id}</span></div></a>`).join('') : `<p style="margin:0;color:var(--mu)">—</p>`}</section>
        </div><div style="display:flex;flex-direction:column;gap:14px">
          <section class="card sec"><div class="kv" style="grid-template-columns:110px 1fr"><span>${t('manager')}</span><span style="color:var(--ink)">${esc(p.manager || '—')}</span>
            <span>${t('phone')}</span><span style="color:var(--ink)">${esc(p.phone_tel || '—')}</span><span>${t('app')}</span><span style="color:var(--ink)">${p.now.phone ? t('linked') : t('not_linked')}</span></div></section>
          <section class="card sec"><h2>${t('abs_list')}</h2>${(p.absences || []).length ? p.absences.map(a => `<div class="ev"><span>${fd(a.from)}${a.to !== a.from ? ' – ' + fd(a.to) : ''}</span><b>${t('k_' + a.kind)}</b><span>${esc(a.note || '')}</span></div>`).join('') : `<p style="margin:0;color:var(--mu)">—</p>`}
            ${(p.requests || []).filter(r => r.status === 'new').map(r => `<div class="ev"><span>${fd(r.from)}${r.to !== r.from ? ' – ' + fd(r.to) : ''}</span><b>${t('k_' + r.kind)} <span class="pill p-wa">${t('req_new')}</span></b></div>`).join('')}</section>
        </div></div>`;
      const pa = m.querySelector('#pa'); if (pa) pa.onclick = () => absForm({ id: p.id, name: p.name_uk }, () => person(m, id));
    }
    return { team, absences, person };
  }
  window.ZATeam = { api };
})();
