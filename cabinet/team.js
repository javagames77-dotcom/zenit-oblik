// Зеніт-Авто · кабінет · моя команда, картка співробітника, відсутності · v1.0
(function () {
  'use strict';
  const TX = {
    uk: {
      of: 'з', req_from: 'Заявка працівника', subs: 'Підлеглі', queues_tab: 'Черги', q_title: 'Черга завдань', ts_tab: 'Табель', team_tasks: 'Завдання команди', emp: 'Співробітник', marks: 'Відмітки', lates_h: 'Запізнення', tasks_h: 'Завдання', sub_of: 'підлеглий', task_b: 'Завдання', foot: 'Підлеглі — з кадрів (керівник у картці). Відмітки — з прохідної, як у застосунку «облік».', team: 'Моя команда', lead: 'Хто зараз на роботі — з відміток «обліку». Підлеглі підлеглих — з відступом.', c_in: 'На роботі', c_late: 'Запізнилися',
      c_none: 'Не відмітилися', c_away: 'Відсутні', c_req: 'Чекають рішення', search: 'Пошук: ПІБ або табельний', empty: 'Підлеглих поки немає. Керівника вказує адміністратор у «Користувачі».',
      s_in: 'На роботі', s_lunch: 'Обід', s_duty: 'По службі', s_out: 'Пішов', s_off: 'Вихідний', s_none: 'Не відмітився', s_notyet: 'Ще не прийшов', s_nocontrol: 'Не підключений', s_away: 'Відсутній',
      k_vacation: 'Відпустка', k_sick: 'Лікарняний', k_trip: 'Відрядження', k_leave: 'Відгул', k_unpaid: 'Без збереження з/п', k_remote: 'З дому', k_other: 'Інше',
      late: 'запізнення', min: 'хв', tasks: 'задач', card: 'Картка', give_task: 'Поставити завдання', ts_new: 'Нова', ts_work: 'В роботі', ts_check: 'На перевірці', urgent: 'Терміново', due: 'строк', t_from: 'Від', no_tasks: 'Відкритих завдань немає', no_abs: 'Відсутностей немає', absence: 'Відсутність', ask: 'Запитати, де він', asked: 'Запитання надіслано',
      abs: 'Відсутності', abs_lead: 'Заявки від працівників і журнал відсутностей вашої команди. Оформлені тут дні «облік» не рахує неявками.',
      reqs: 'Чекають рішення', no_reqs: 'Нових заявок немає', approve: 'Погодити', reject: 'Відхилити', reason: 'Причина відмови', journal: 'Журнал', add_abs: 'Оформити відсутність',
      who: 'Співробітник', kind: 'Причина', from: 'З', to: 'По', note: 'Коментар', save: 'Зберегти', cancel: 'Скасувати', saved: 'Збережено', del: 'Видалити', del_q: 'Видалити відсутність?',
      by: 'оформив', nothing: 'Немає записів', back: 'Назад', today: 'Сьогодні', month: 'Цей місяць', worked: 'Відпрацьовано', days: 'Днів з відмітками', lates: 'Запізнень',
      earlies: 'Ранніх уходів / без уходу', absents: 'Неявок', excused: 'Поважних', abs_list: 'Відсутності', open_tasks: 'Відкриті завдання', no_punch: 'Сьогодні відміток немає',
      manager: 'Керівник', m_chg: 'Змінити', m_set: 'Призначити', m_del: 'Прибрати', m_pick: 'Новий керівник для', m_q: 'Почніть вводити ПІБ або табельний номер', m_del_q: 'Прибрати керівника? Співробітник у застосунку знову побачить «Хто ваш керівник?». Якщо керівник вказаний у кадрах, нічна синхронізація може підставити його знову.', phone: 'Телефон', app: 'Застосунок', linked: 'прив’язаний', not_linked: 'не прив’язаний',
      e_IN: 'Прихід', e_OUT: 'Ухід', e_BREAK_OUT: 'На обід', e_BREAK_IN: 'З обіду', e_DUTY_OUT: 'По службі', e_DUTY_IN: 'Зі служби', h: 'год', req_new: 'чекає', req_approved: 'погоджено', req_rejected: 'відхилено'
    },
    ru: {
      of: 'из', req_from: 'Заявка сотрудника', subs: 'Подчинённые', queues_tab: 'Очереди', q_title: 'Очередь задач', ts_tab: 'Табель', team_tasks: 'Задачи команды', emp: 'Сотрудник', marks: 'Отметки', lates_h: 'Опоздания', tasks_h: 'Задачи', sub_of: 'подчинён', task_b: 'Задача', foot: 'Подчинённые — из кадров (руководитель в карточке). Отметки — с проходной, как в приложении «облік».', team: 'Моя команда', lead: 'Кто сейчас на работе — по отметкам «обліку». Подчинённые подчинённых — с отступом.', c_in: 'На работе', c_late: 'Опоздали',
      c_none: 'Не отметились', c_away: 'Отсутствуют', c_req: 'Ждут решения', search: 'Поиск: ФИО или табельный', empty: 'Подчинённых пока нет. Руководителя указывает администратор в «Пользователи».',
      s_in: 'На работе', s_lunch: 'Обед', s_duty: 'По службе', s_out: 'Ушёл', s_off: 'Выходной', s_none: 'Не отметился', s_notyet: 'Ещё не пришёл', s_nocontrol: 'Не подключён', s_away: 'Отсутствует',
      k_vacation: 'Отпуск', k_sick: 'Больничный', k_trip: 'Командировка', k_leave: 'Отгул', k_unpaid: 'Без сохранения з/п', k_remote: 'Из дома', k_other: 'Другое',
      late: 'опоздание', min: 'мин', tasks: 'задач', card: 'Карточка', give_task: 'Поставить задачу', ts_new: 'Новая', ts_work: 'В работе', ts_check: 'На проверке', urgent: 'Срочно', due: 'срок', t_from: 'От', no_tasks: 'Открытых задач нет', no_abs: 'Отсутствий нет', absence: 'Отсутствие', ask: 'Спросить, где он', asked: 'Вопрос отправлен',
      abs: 'Отсутствия', abs_lead: 'Заявки сотрудников и журнал отсутствий вашей команды. Оформленные здесь дни «облік» не считает неявками.',
      reqs: 'Ждут решения', no_reqs: 'Новых заявок нет', approve: 'Согласовать', reject: 'Отклонить', reason: 'Причина отказа', journal: 'Журнал', add_abs: 'Оформить отсутствие',
      who: 'Сотрудник', kind: 'Причина', from: 'С', to: 'По', note: 'Комментарий', save: 'Сохранить', cancel: 'Отмена', saved: 'Сохранено', del: 'Удалить', del_q: 'Удалить отсутствие?',
      by: 'оформил', nothing: 'Нет записей', back: 'Назад', today: 'Сегодня', month: 'Этот месяц', worked: 'Отработано', days: 'Дней с отметками', lates: 'Опозданий',
      earlies: 'Ранних уходов / без ухода', absents: 'Неявок', excused: 'Уважительных', abs_list: 'Отсутствия', open_tasks: 'Открытые задачи', no_punch: 'Сегодня отметок нет',
      manager: 'Руководитель', m_chg: 'Изменить', m_set: 'Назначить', m_del: 'Убрать', m_pick: 'Новый руководитель для', m_q: 'Начните вводить ФИО или табельный номер', m_del_q: 'Убрать руководителя? Сотрудник в приложении снова увидит «Хто ваш керівник?». Если руководитель указан в кадрах, ночная синхронизация может подставить его снова.', phone: 'Телефон', app: 'Приложение', linked: 'привязано', not_linked: 'не привязано',
      e_IN: 'Приход', e_OUT: 'Уход', e_BREAK_OUT: 'На обед', e_BREAK_IN: 'С обеда', e_DUTY_OUT: 'По службе', e_DUTY_IN: 'Со службы', h: 'ч', req_new: 'ждёт', req_approved: 'согласовано', req_rejected: 'отклонено'
    }
  };
  const KINDS = ['vacation', 'sick', 'leave', 'remote', 'trip', 'unpaid', 'other'];
  const ST_CLS = { in: 'p-ok', lunch: 'p-wa', duty: 'p-bl', out: 'p-mu', off: 'p-mu', none: 'p-er', notyet: 'p-mu', nocontrol: 'p-mu', away: 'p-bl' };

  const PCSS = `.tabs3{display:flex;flex-wrap:wrap;gap:2px;border-bottom:1px solid var(--bd)}.tabs3 a{padding:12px 18px;font-weight:700;color:var(--mu);text-decoration:none;border-bottom:3px solid transparent;margin-bottom:-1px;display:flex;align-items:center;gap:8px;font-size:15px}.tabs3 a.on{color:var(--ink);border-bottom-color:var(--or)}.tabs3 .k{background:var(--bg);border:1px solid var(--bd);border-radius:999px;font-size:12px;padding:1px 8px;color:var(--mu);font-weight:700}
.trq{padding:14px 16px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;border-color:var(--or)!important}
.pc-h{display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap;margin:10px 0 14px}.pc-b{display:flex;gap:8px;flex-wrap:wrap}
.pc-g{display:grid;grid-template-columns:minmax(230px,1.7fr) repeat(5,minmax(110px,1fr));margin-bottom:14px;padding:0;overflow:hidden}
.pc-t{padding:16px 18px;border-left:1px solid var(--bd);display:flex;flex-direction:column;gap:6px;min-width:0}.pc-t:first-child{border-left:0}
.pc-t>p:first-child{margin:0;color:var(--mu);font-size:14px}.pc-t b{font-size:22px;font-weight:800;line-height:1.15;white-space:nowrap}.pc-t p{margin:0}
@media (max-width:1100px){.pc-g{grid-template-columns:repeat(3,1fr)}.pc-t:first-child{grid-column:1/-1;border-bottom:1px solid var(--bd)}.pc-t:nth-child(2),.pc-t:nth-child(5){border-left:0}.pc-t:nth-child(n+5){border-top:1px solid var(--bd)}}`;
  { const st = document.createElement('style'); st.textContent = PCSS; document.head.appendChild(st); }

  function api(ctx) {
    const { web, esc, ic, lang } = ctx;
    const t = k => TX[lang()][k] || TX.uk[k] || k;
    const fd = s => s ? new Date(s + 'T00:00:00').toLocaleDateString(lang() === 'ru' ? 'ru-RU' : 'uk-UA', { day: '2-digit', month: '2-digit' }) : '';
    const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const stPill = n => { const s = n.state === 'away' && n.away ? t('k_' + n.away) : t('s_' + n.state); return `<span class="pill ${ST_CLS[n.state] || 'p-mu'}">${esc(s)}</span>`; };
    const hm = m => `${Math.floor((m || 0) / 60)} ${t('h')} ${String((m || 0) % 60).padStart(2, '0')} ${t('min')}`;

    // ---------- команда (як у макеті: показники, заявки, вкладки) ----------
    const PAL = [['#1B1B1B', '#fff'], ['#2350B8', '#fff'], ['#E36A1C', '#fff'], ['#1E6B33', '#fff'], ['#5B36B8', '#fff'], ['#0F766E', '#fff'], ['#B42318', '#fff'], ['#FBE3D2', '#9A3D0B']];
    const av = (name, sz) => { const w = (name || '').trim().split(/\s+/); const ini = ((w[0] || '')[0] || '') + ((w[1] || '')[0] || ''); let h = 0; for (const c of name || '') h = (h * 31 + c.charCodeAt(0)) >>> 0; const c = PAL[h % PAL.length];
      return `<span class="tav" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * .38)}px;background:${c[0]};color:${c[1]};margin:0">${esc(ini.toUpperCase())}</span>`; };
    const moShort = () => new Date().toLocaleDateString(lang() === 'ru' ? 'ru-RU' : 'uk-UA', { month: 'short' }).replace('.', '') + '.';
    const moLong = () => { const s = new Date().toLocaleDateString(lang() === 'ru' ? 'ru-RU' : 'uk-UA', { month: 'long' }); return s.charAt(0).toUpperCase() + s.slice(1); };
    async function team(m, sub) {
      sub = ['list', 'queues', 'ts', 'abs', 'tasks'].includes(sub) ? sub : 'list';
      m.innerHTML = `<div class="mh"><h1>${t('team')}</h1><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="tabs_a">${t('add_abs')}</button><a class="btn pri" href="#new">${ic('plus')} ${t('give_task')}</a></div></div>
        <div class="card kpis" id="tk">…</div><div id="trq" style="display:flex;flex-direction:column;gap:10px"></div>
        <div class="tabs3" id="tt"></div><div id="tc">…</div>`;
      m.querySelector('#tabs_a').onclick = () => absForm(null, () => team(m, sub));
      let d = { items: [], counts: {} }, reqs = [];
      // список і заявки — паралельно; відмітки дня й підсумки місяця догружаються окремо, сторінка не чекає на них
      const [r1, r2] = await Promise.allSettled([web('team'), web('absence_reqs')]);
      if (r1.status === 'fulfilled') d = r1.value; else if (sub === 'list') { m.querySelector('#tc').innerHTML = `<div class="err">${esc(r1.reason.message)}</div>`; }
      reqs = r2.status === 'fulfilled' ? (r2.value.items || []) : [];
      const c = d.counts || {}, items = d.items || [];
      const k = (n, l, col) => `<div><b style="color:${col || 'var(--ink)'}">${n}</b><span>${l}</span></div>`;
      m.querySelector('#tk').innerHTML = k(`${c.in || 0} ${t('of')} ${c.total || 0}`, t('c_in'), 'var(--ok)') + k(c.late || 0, t('c_late'), '#B45309') + k(c.none || 0, t('c_none'), 'var(--er)') + k(c.away || 0, t('c_away')) + k(reqs.length, t('c_req'), 'var(--or-ink)');
      // заявки працівників — одразу зверху
      const rq = m.querySelector('#trq');
      rq.innerHTML = reqs.map(r => `<div class="card trq"><span><span style="color:var(--mu)">${t('req_from')}:</span> <b>${esc(r.emp.name)} — ${t('k_' + r.kind).toLowerCase()} ${fd(r.from)}${r.to !== r.from ? '–' + fd(r.to) : ''}</b>${r.note ? ` <span style="color:var(--mu)">· ${esc(r.note)}</span>` : ''}</span>
          <span style="display:flex;gap:8px"><button class="btn pri sm" data-ok="${r.id}">${t('approve')}</button><button class="btn sm" data-no="${r.id}">${t('reject')}</button></span></div>`).join('');
      rq.querySelectorAll('[data-ok]').forEach(b => b.onclick = async () => { try { await web('absence_decide', { id: +b.dataset.ok, ok: true }); ctx.refreshCounts(); team(m, sub); } catch (e) { UI.toast(e.message); } });
      rq.querySelectorAll('[data-no]').forEach(b => b.onclick = () => UI.modal(`<h2>${t('reject')}</h2><label class="f">${t('reason')}<input class="in" id="rr"></label><div class="acts"><button class="btn" data-close>${t('cancel')}</button><button class="btn pri" id="ro">${t('reject')}</button></div>`,
        (el, close) => { el.querySelector('#ro').onclick = async () => { try { await web('absence_decide', { id: +b.dataset.no, ok: false, reason: el.querySelector('#rr').value }); close(); ctx.refreshCounts(); team(m, sub); } catch (e) { UI.toast(e.message); } }; }));
      // запити «вказав вас керівником»
      web('mgr_state').then(ms => {
        if (!ms.requests || !ms.requests.length) return;
        const ru = lang() === 'ru';
        const box = document.createElement('div'); box.style.cssText = 'display:flex;flex-direction:column;gap:10px';
        box.innerHTML = ms.requests.map(r => `<div class="card trq"><span><span style="color:var(--mu)">${ru ? 'Указал вас руководителем' : 'Вказав вас керівником'}:</span> <b>${esc(r.emp.name)}</b> <span class="mu">${esc([r.emp.pos, r.emp.branch].filter(Boolean).join(' · '))}</span></span>
          <span style="display:flex;gap:8px"><button class="btn pri sm" data-mok="${r.id}">${ru ? 'Да, мой' : 'Так, мій'}</button><button class="btn sm" data-mno="${r.id}">${ru ? 'Нет' : 'Ні'}</button></span></div>`).join('');
        rq.prepend(box);
        box.querySelectorAll('[data-mok],[data-mno]').forEach(b => b.onclick = async () => {
          try { await web('mgr_decide', { id: +(b.dataset.mok || b.dataset.mno), ok: !!b.dataset.mok }); team(m, sub); } catch (e) { UI.toast(e.message); }
        });
      }).catch(() => {});
      // вкладки
      const nTasks = items.reduce((a, x) => a + (x.tasks || 0), 0);
      m.querySelector('#tt').innerHTML = [['list', t('subs'), items.length], ['queues', t('queues_tab'), ''], ['ts', t('ts_tab'), moShort()], ['abs', t('abs'), ''], ['tasks', t('team_tasks'), nTasks]]
        .map(x => `<a href="#team${x[0] === 'list' ? '' : '-' + x[0]}" class="${sub === x[0] ? 'on' : ''}">${x[1]}${x[2] !== '' ? `<span class="k">${x[2]}</span>` : ''}</a>`).join('');
      const tc = m.querySelector('#tc');
      if (sub === 'queues') { if (window.ZAQueues) ZAQueues.mount(tc, ctx, { embedded: true }); return; }
      if (sub === 'ts') { if (ctx.tabel) ctx.tabel(tc); return; }
      if (sub === 'abs') { return absences(tc, true); }
      if (sub === 'tasks') { if (ctx.tasksTable) ctx.tasksTable(tc, 'team'); return; }
      const marks = x => (x.marks || []).map(p => `${p[0]} ${t('e_' + p[1]).toLowerCase()}`).join(', ');
      tc.innerHTML = items.length ? `<div class="card tw"><table class="tt2"><thead><tr><th>${t('emp')}</th><th>${t('today')}</th><th>${t('marks')}</th><th>${moLong()}</th><th>${t('lates_h')}</th><th>${t('tasks_h')}</th><th></th></tr></thead><tbody>
          ${items.map(x => `<tr data-id="${x.id}"><td style="padding-left:${14 + (x.depth - 1) * 28}px"><span style="display:flex;align-items:center;gap:10px">${av(x.name, 32)}<span><b>${esc(x.name)}</b><br><span class="mu" style="font-size:13px">${esc(x.pos || '')}${x.depth > 1 && x.manager ? ' · ' + t('sub_of') + ' ' + esc(x.manager) : ''}</span></span></span></td>
            <td>${stPill(x.now)}<div class="mu" style="font-size:13px;margin-top:3px">${x.now.late ? `${t('late')} ${x.now.late} ${t('min')} · ` : ''}${esc(x.now.arrival || '')}</div></td>
            <td class="mu" style="font-size:13px;max-width:260px" data-mk="${x.id}">…</td>
            <td style="white-space:nowrap" data-mh="${x.id}">…</td>
            <td data-ml="${x.id}">…</td>
            <td>${x.tasks ? `<a href="#person-${x.id}">${x.tasks}</a>` : '—'}</td>
            <td style="text-align:right;white-space:nowrap">${x.now.state === 'none' ? `<button class="btn sm" data-ask="${x.id}">${t('ask')}</button> ` : ''}<a class="btn sm" href="#new-${x.id}">${t('task_b')}</a> <button class="btn sm" data-abs="${x.id}" data-n="${esc(x.name)}">${t('absence')}</button></td></tr>`).join('')}</tbody></table></div>
          <p class="mu" style="margin:10px 0 0;font-size:13px">${t('foot')}</p>`
        : `<div class="card sec"><p style="margin:0">${t('empty')}</p></div>`;
      tc.querySelectorAll('tr[data-id]').forEach(r => r.onclick = e => { if (e.target.closest('button,a')) return; location.hash = '#person-' + r.dataset.id; });
      tc.querySelectorAll('[data-abs]').forEach(b => b.onclick = () => absForm({ id: +b.dataset.abs, name: b.dataset.n }, () => team(m, sub)));
      tc.querySelectorAll('[data-ask]').forEach(b => b.onclick = async () => { try { await web('where_ask', { emp_id: +b.dataset.ask }); UI.toast(t('asked')); } catch (e) { UI.toast(e.message); } });
      if (items.length) web('team_stats').then(r => (r.items || []).forEach(x => {
        const set = (a, v, st) => { const el = tc.querySelector(`[${a}="${x.id}"]`); if (el) { el.innerHTML = v; if (st) el.style.cssText += st; } };
        set('data-mk', esc(marks(x)) || '—'); set('data-mh', Math.round(x.month.worked_min / 60) + ' ' + t('h')); set('data-ml', x.month.late || '—', x.month.late ? ';color:var(--er);font-weight:700' : '');
      })).catch(() => tc.querySelectorAll('[data-mk],[data-mh],[data-ml]').forEach(el => { el.textContent = '—'; }));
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
    async function absences(m, inner) {
      m.innerHTML = `${inner ? `<p class="mu" style="margin:0;font-size:14px">${t('abs_lead')}</p><button id="aa" hidden></button><div id="rq" hidden></div>`
          : `<div class="mh"><div><h1>${t('abs')}</h1><p class="lead" style="margin:4px 0 0">${t('abs_lead')}</p></div><button class="btn pri" id="aa">${ic('plus')} ${t('add_abs')}</button></div>
        <section class="card sec"><h2>${t('reqs')}</h2><div id="rq">…</div></section>`}<section class="card sec"><h2>${t('journal')}</h2><div id="jr">…</div></section>`;
      m.querySelector('#aa').onclick = () => absForm(null, () => absences(m, inner));
      try {
        const items = (await web('absence_reqs')).items || [];
        const box = m.querySelector('#rq');
        box.innerHTML = items.length ? items.map(r => `<div class="sess"><div class="t"><b>${esc(r.emp.name)} — ${t('k_' + r.kind)}, ${fd(r.from)}${r.to !== r.from ? '–' + fd(r.to) : ''}</b><span>${esc(r.note || '')}</span></div>
            <button class="btn sm pri" data-ok="${r.id}">${t('approve')}</button><button class="btn sm" data-no="${r.id}">${t('reject')}</button></div>`).join('') : `<p style="margin:0">${t('no_reqs')}</p>`;
        box.querySelectorAll('[data-ok]').forEach(b => b.onclick = async () => { try { await web('absence_decide', { id: +b.dataset.ok, ok: true }); absences(m, inner); ctx.refreshCounts(); } catch (e) { UI.toast(e.message); } });
        box.querySelectorAll('[data-no]').forEach(b => b.onclick = () => UI.modal(`<h2>${t('reject')}</h2><label class="f">${t('reason')}<input class="in" id="rr"></label><div class="acts"><button class="btn" data-close>${t('cancel')}</button><button class="btn pri" id="ro">${t('reject')}</button></div>`,
          (el, close) => { el.querySelector('#ro').onclick = async () => { try { await web('absence_decide', { id: +b.dataset.no, ok: false, reason: el.querySelector('#rr').value }); close(); absences(m, inner); } catch (e) { UI.toast(e.message); } }; }));
      } catch (e) { m.querySelector('#rq').innerHTML = `<div class="err">${esc(e.message)}</div>`; }
      try {
        const items = (await web('absences')).items || [];
        const box = m.querySelector('#jr');
        box.innerHTML = items.length ? `<table class="tb"><tbody>${items.map(a => `<tr style="cursor:default"><td><b>${esc(a.emp.name)}</b> <span class="mono" style="color:var(--mu)">${esc(a.emp.tab)}</span></td>
            <td><span class="pill p-bl">${t('k_' + a.kind)}</span></td><td>${fd(a.from)}${a.to !== a.from ? ' – ' + fd(a.to) : ''}</td><td style="color:var(--mu);font-size:13px">${esc(a.note || '')}${a.by ? ' · ' + t('by') + ': ' + esc(a.by) : ''}</td>
            <td style="text-align:right"><button class="btn sm" data-del="${a.id}">${t('del')}</button></td></tr>`).join('')}</tbody></table>` : `<p style="margin:0">${t('nothing')}</p>`;
        box.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm(t('del_q'))) return; try { await web('absence_delete', { id: +b.dataset.del }); absences(m, inner); } catch (e) { UI.toast(e.message); } });
      } catch (e) { m.querySelector('#jr').innerHTML = `<div class="err">${esc(e.message)}</div>`; }
    }

    // ---------- картка співробітника ----------
    async function person(m, id) {
      m.innerHTML = '…';
      let d; try { d = await web('person', { emp_id: id }); } catch (e) { m.innerHTML = `<div class="err">${esc(e.message)}</div>`; return; }
      const p = d.person, mo = p.month || {}, n = p.now || {};
      const tile = (lbl, val, red) => `<div class="pc-t"><p>${lbl}</p><b style="${red ? 'color:var(--er)' : ''}">${val}</b></div>`;
      const TS = { new: 'p-mu', work: 'p-wa', check: 'p-bl' };
      const reqs = (p.requests || []).filter(r => r.status === 'new');
      const canMgr = ctx.has && (ctx.has('admin') || ctx.has('hr'));   // змінити / прибрати керівника — адміністратор або кадри
      m.innerHTML = `<div><a href="javascript:history.back()" class="bk">${ic('back')} ${t('back')}</a></div>
        <div class="card sec pc-h"><div style="min-width:0;flex:1">
            <h1 style="margin:0">${esc(p.name_uk)}</h1>
            <p class="lead" style="margin:4px 0 0">${esc(p.tab)} · ${esc(p.pos_uk || '')} · ${esc(p.branch_uk || '')}</p>
            <p style="margin:8px 0 0;color:var(--mu);font-size:14px">${t('manager')}: <b style="color:var(--ink)">${esc(p.manager || '—')}</b>${canMgr ? ` <button id="mchg" style="border:0;background:none;font:inherit;font-weight:600;cursor:pointer;padding:0 4px;color:var(--ac,#E8590C)">${p.manager ? t('m_chg') : t('m_set')}</button>${p.manager ? ` <button id="mdel" style="border:0;background:none;font:inherit;font-weight:600;cursor:pointer;padding:0 4px;color:var(--er)">${t('m_del')}</button>` : ''}` : ''}${p.phone_tel ? ` · <a href="tel:${esc(p.phone_tel)}" style="color:var(--ink)">${esc(p.phone_tel)}</a>` : ''} · ${t('app')}: ${n.phone ? t('linked') : `<span style="color:var(--er)">${t('not_linked')}</span>`}</p></div>
          <div class="pc-b">${d.can_task ? `<a class="btn pri" href="#new-${p.id}">${ic('plus')} ${t('give_task')}</a>` : ''}<a class="btn" href="#chat-e-${p.id}">${ic('msg')} ${lang() === 'ru' ? 'Написать' : 'Написати'}</a>${d.can_absence ? `<button class="btn" id="pa">${t('absence')}</button>` : ''}</div></div>
        <div class="card pc-g">
          <div class="pc-t"><p>${t('today')}</p><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">${stPill(n)}${n.late ? `<span class="pill p-er">${t('late')} ${n.late} ${t('min')}</span>` : ''}</div>
            <p style="font-size:13px">${(p.today || []).length ? p.today.map(x => `${esc(x.at)} ${t('e_' + x.event).toLowerCase()}`).join(' · ') : t('no_punch')}</p></div>
          ${tile(t('worked'), hm(mo.worked_min))}${tile(t('days'), mo.days || 0)}
          ${tile(t('lates'), (mo.late || 0) + (mo.late_min ? ` <small style="font-weight:400;color:var(--mu)">${mo.late_min} ${t('min')}</small>` : ''), mo.late)}
          ${tile(t('absents'), mo.absent || 0, mo.absent)}${tile(t('excused'), mo.excused || 0)}</div>
        <div class="tcols">
          <section class="card sec"><h2>${t('q_title')} <span style="color:var(--mu);font-weight:400">${(p.tasks || []).length || ''}</span></h2><div id="pq">…</div></section>
          <section class="card sec"><h2>${t('abs_list')}</h2>
            ${reqs.map(r => `<div class="ev"><span>${fd(r.from)}${r.to !== r.from ? ' – ' + fd(r.to) : ''}</span><b>${t('k_' + r.kind)} <span class="pill p-wa">${t('req_new')}</span></b><span>${esc(r.note || '')}</span></div>`).join('')}
            ${(p.absences || []).map(a => `<div class="ev"><span>${fd(a.from)}${a.to !== a.from ? ' – ' + fd(a.to) : ''}</span><b>${t('k_' + a.kind)}</b><span>${esc(a.note || '')}</span></div>`).join('')}
            ${!reqs.length && !(p.absences || []).length ? `<p style="margin:0;color:var(--mu)">${t('no_abs')}</p>` : ''}</section>
        </div>`;
      if (canMgr) {
        const setMgr = async (head) => { await web('mgr_assign', { emp_id: p.id, head_id: head }); UI.toast(t('saved') !== 'saved' ? t('saved') : '✓'); person(m, id); };
        const del = m.querySelector('#mdel');
        if (del) del.onclick = async () => { if (!confirm(t('m_del_q'))) return; try { await setMgr(null); } catch (e) { UI.toast(e.message); } };
        m.querySelector('#mchg').onclick = () => UI.modal(`<h2>${t('m_pick')} ${esc(p.name_uk)}</h2>
            <input class="in" id="mq" placeholder="${t('m_q')}" autocomplete="off"><div id="ml" style="display:flex;flex-direction:column;gap:6px;max-height:320px;overflow:auto;margin-top:8px"></div>
            <div class="acts"><button class="btn" data-close>${lang() === 'ru' ? 'Отмена' : 'Скасувати'}</button></div>`, (el, close) => {
          const q = el.querySelector('#mq'), L2 = el.querySelector('#ml'); let tm = null;
          const find = async () => {
            if (q.value.trim().length < 2) { L2.innerHTML = ''; return; }
            try { const items = ((await web('emp_search', { q: q.value.trim() })).items || []).filter(x => x.id !== p.id);
              L2.innerHTML = items.map(x => `<button class="btn" data-h="${x.id}" style="justify-content:flex-start;height:auto;padding:8px 12px;display:flex;flex-direction:column;align-items:flex-start"><b>${esc(x.name_uk)}</b><small class="mu">${esc(x.tab)} · ${esc(x.pos_uk || '')} · ${esc(x.branch_uk || '')}</small></button>`).join('');
              L2.querySelectorAll('[data-h]').forEach(b => b.onclick = async () => { try { await setMgr(+b.dataset.h); close(); } catch (e) { UI.toast(e.message); } });
            } catch (e) { L2.innerHTML = `<div class="err">${esc(e.message)}</div>`; } };
          q.oninput = () => { clearTimeout(tm); tm = setTimeout(find, 250); }; q.focus();
        });
      }
      const pa = m.querySelector('#pa'); if (pa) pa.onclick = () => absForm({ id: p.id, name: p.name_uk }, () => person(m, id));
      if (window.ZAQueues) ZAQueues.one(m.querySelector('#pq'), ctx, p.id);
    }
    return { team, absences, person };
  }
  window.ZATeam = { api };
})();
