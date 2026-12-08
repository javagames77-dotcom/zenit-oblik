// Зеніт-Авто · CRM · кабінет · Правила нагадувань (лише адміністратор) · v1.0
// «Якщо завдання в статусі X довше N днів — нагадати Y». Нагадування йдуть щогодини в робочий час (пн–пт, 9–19), push + дзвіночок.
(function () {
  'use strict';
  const TX = {
    uk: {
      title: 'Нагадування', lead: 'Налаштовуються без програміста: «якщо завдання в статусі X довше N днів — нагадати Y». Перевірка щогодини в робочий час (пн–пт, 9:00–19:00). Одне правило по одному завданню — не частіше ніж раз на N днів.',
      on: 'Вкл', cond: 'Завдання і статус', term: 'Строк', whom: 'Кому нагадати', chan: 'Канал', now: 'Зараз підпадає', add: 'Додати правило', del: 'Видалити', del_q: 'Видалити правило?',
      task: 'Завдання', any: 'будь-яке', in_st: 'у статусі', longer: 'довше', days: 'дн.', remind: 'нагадати', saved: 'Збережено',
      s_new: 'Нова', s_work: 'В роботі', s_check: 'На перевірці',
      t_order: 'доручення', t_it: 'заявка IT', t_aho: 'заявка АГЧ', t_car: 'ремонт машини', t_dev: 'доробка 1С / сайту',
      w_author: 'Автору (замовнику)', w_executor: 'Виконавцю і співвиконавцям', w_manager: 'Керівнику виконавця', w_pm: 'ПМ', w_lead: 'Керівництву',
      push: 'Push + дзвіночок', tg_soon: 'Telegram — пізніше', last: 'останнє', never: 'ще не було', tasks: 'завд.',
      must: 'Обов’язкові сповіщення', must_lead: 'приходять завжди, вимкнути не можна',
      m1: 'Вас призначили на завдання', m2: 'Нова заявка в черзі — виконавцям цього виду', m3: 'Роботу здано — автору прийняти', m4: 'Завдання повернули на доробку',
      m5: 'Вас додали до завдання', m6: 'Нове повідомлення в обговоренні — учасникам', m7: 'Заявка на відсутність — керівнику', m8: 'Нова доробка без розробника — ПМ і керівництву',
      loading: 'Завантаження…', empty: 'Правил ще немає'
    },
    ru: {
      title: 'Напоминания', lead: 'Настраиваются без программиста: «если задача в статусе X дольше N дней — напомнить Y». Проверка каждый час в рабочее время (пн–пт, 9:00–19:00). Одно правило по одной задаче — не чаще раза в N дней.',
      on: 'Вкл', cond: 'Задача и статус', term: 'Срок', whom: 'Кому напомнить', chan: 'Канал', now: 'Сейчас подпадает', add: 'Добавить правило', del: 'Удалить', del_q: 'Удалить правило?',
      task: 'Задача', any: 'любая', in_st: 'в статусе', longer: 'дольше', days: 'дн.', remind: 'напомнить', saved: 'Сохранено',
      s_new: 'Новая', s_work: 'В работе', s_check: 'На проверке',
      t_order: 'поручение', t_it: 'заявка IT', t_aho: 'заявка АХО', t_car: 'ремонт машины', t_dev: 'доработка 1С / сайта',
      w_author: 'Автору (заказчику)', w_executor: 'Исполнителю и соисполнителям', w_manager: 'Руководителю исполнителя', w_pm: 'ПМ', w_lead: 'Руководству',
      push: 'Push + колокольчик', tg_soon: 'Telegram — позже', last: 'последнее', never: 'ещё не было', tasks: 'зад.',
      must: 'Обязательные уведомления', must_lead: 'приходят всегда, отключить нельзя',
      m1: 'Вас назначили на задачу', m2: 'Новая заявка в очереди — исполнителям этого вида', m3: 'Работу сдали — автору принять', m4: 'Задачу вернули на доработку',
      m5: 'Вас добавили в задачу', m6: 'Новое сообщение в обсуждении — участникам', m7: 'Заявка на отсутствие — руководителю', m8: 'Новая доработка без разработчика — ПМ и руководству',
      loading: 'Загрузка…', empty: 'Правил пока нет'
    }
  };
  const CSS = `.rl-t{width:100%;border-collapse:collapse}.rl-t th{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mu);text-align:left;padding:12px 14px;background:var(--bg);border-bottom:1px solid var(--bd)}
.rl-t td{padding:10px 12px;border-bottom:1px solid var(--bd);vertical-align:middle;font-size:15px}.rl-t tr:last-child td{border-bottom:0}.rl-t select,.rl-t input{height:38px;padding:0 10px;width:auto;font-size:14px}.rl-t input[type=number]{width:64px!important}.rl-t select[data-f=type]{max-width:170px}.rl-t select[data-f=to_role]{max-width:220px}.rl-x{width:34px;height:34px;border:1px solid var(--bd);border-radius:10px;background:var(--card);cursor:pointer;font-size:18px;color:var(--mu)}.rl-x:hover{color:var(--er);border-color:var(--er)}
.rl-c{display:flex;gap:8px;align-items:center;flex-wrap:nowrap;white-space:nowrap}.rl-t .in{width:auto!important;display:inline-block;min-width:0}.rl-off td{opacity:.55}.rl-off td:first-child{opacity:1}
.rsw{position:relative;display:inline-block;width:48px;height:28px}.rsw input{opacity:0;width:0;height:0}.rsw span{position:absolute;inset:0;background:var(--bd);border-radius:999px;cursor:pointer;transition:.15s}
.rsw span:before{content:"";position:absolute;width:22px;height:22px;left:3px;top:3px;background:#fff;border-radius:50%;transition:.15s;box-shadow:0 1px 2px rgba(0,0,0,.2)}.rsw input:checked+span{background:var(--or)}.rsw input:checked+span:before{transform:translateX(20px)}
.rsw.lock span{opacity:.6;cursor:default}.rl-m{display:flex;align-items:center;gap:12px;padding:11px 0;border-top:1px solid var(--bd);font-size:15px}.rl-m:first-of-type{border-top:0}`;
  let cssOn = false;

  function mount(m, ctx) {
    const { web, esc, ic, lang } = ctx;
    const t = k => TX[lang()][k] || TX.uk[k] || k;
    if (!cssOn) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); cssOn = true; }
    let items = [];
    const sel = (name, val, opts) => `<select class="in" data-f="${name}">${opts.map(o => `<option value="${o[0]}" ${String(val ?? '') === String(o[0]) ? 'selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`;
    const TYPES = [['', t('any')], ['order', t('t_order')], ['it', t('t_it')], ['aho', t('t_aho')], ['car', t('t_car')], ['dev', t('t_dev')]];
    const STS = ['new', 'work', 'check'].map(s => [s, t('s_' + s)]);
    const WHO = ['author', 'executor', 'manager', 'pm', 'lead'].map(w => [w, t('w_' + w)]);
    const paint = () => {
      m.innerHTML = `<div class="mh"><div><h1>${t('title')}</h1><p class="lead" style="margin:4px 0 0;max-width:900px">${t('lead')}</p></div><button class="btn pri" id="radd">${ic('plus')} ${t('add')}</button></div>
        <p style="margin:0;font-size:14px;color:var(--mu)">${t('chan')}: <b style="color:var(--ink)">${t('push')}</b> · ${t('tg_soon')}</p>
        <section class="card" style="overflow:auto;padding:0">${items.length ? `<table class="rl-t"><thead><tr><th>${t('on')}</th><th>${t('cond')}</th><th>${t('term')}</th><th>${t('whom')}</th><th>${t('now')}</th><th></th></tr></thead><tbody>
          ${items.map(r => `<tr data-id="${r.id}" class="${r.is_active ? '' : 'rl-off'}"><td><label class="rsw"><input type="checkbox" data-f="is_active" ${r.is_active ? 'checked' : ''}><span></span></label></td>
            <td><div class="rl-c">${sel('type', r.type, TYPES)} ${t('in_st')} ${sel('status', r.status, STS)}</div></td>
            <td><div class="rl-c">${t('longer')} <input class="in" type="number" min="1" max="90" data-f="after_days" value="${r.after_days}"> ${t('days')}</div></td>
            <td><div class="rl-c">→ ${sel('to_role', r.to_role, WHO)}</div></td>

            <td style="white-space:nowrap">${r.waiting} ${t('tasks')}<div style="font-size:12px;color:var(--mu)">${r.last ? t('last') + ': ' + r.last.split('-').reverse().slice(0, 2).join('.') : ''}</div></td>
            <td style="text-align:right"><button class="rl-x" data-del="${r.id}" title="${t('del')}">×</button></td></tr>`).join('')}</tbody></table>` : `<p style="padding:18px;margin:0">${t('empty')}</p>`}</section>
        <section class="card sec"><div><b>${t('must')}</b> <span style="color:var(--mu);font-size:14px">${t('must_lead')}</span></div>
          <div>${['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8'].map(k => `<div class="rl-m"><label class="rsw lock"><input type="checkbox" checked disabled><span></span></label>${t(k)}</div>`).join('')}</div></section>`;
      m.querySelector('#radd').onclick = () => save({ type: '', status: 'work', after_days: 3, to_role: 'executor', is_active: true });
      m.querySelectorAll('tr[data-id]').forEach(tr => {
        const r = items.find(x => x.id === +tr.dataset.id);
        tr.querySelectorAll('[data-f]').forEach(el => el.onchange = () => {
          const v = el.type === 'checkbox' ? el.checked : el.value;
          save(Object.assign({}, r, { [el.dataset.f]: el.dataset.f === 'after_days' ? +v : v }));
        });
      });
      m.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm(t('del_q'))) return; try { items = (await web('rule_delete', { id: +b.dataset.del })).items || []; paint(); } catch (e) { UI.toast(e.message); } });
    };
    const save = async r => { try { items = (await web('rule_save', r)).items || []; paint(); UI.toast(t('saved')); } catch (e) { UI.toast(e.message); load(); } };
    const load = async () => { try { items = (await web('rules')).items || []; paint(); } catch (e) { m.innerHTML = `<div class="err">${esc(e.message)}</div>`; } };
    m.innerHTML = t('loading'); load();
  }
  window.ZARules = { mount };
})();
