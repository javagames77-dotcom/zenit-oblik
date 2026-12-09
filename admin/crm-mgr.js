// Зеніт-Авто · адмінка «облік» · керівник обов’язковий перед посиланням на застосунок · v1.0 (CRM)
(function () {
  'use strict';
  const C = window.ZA_CONFIG || {};
  const tok = () => { try { return localStorage.getItem('za-admin-token'); } catch (e) { return null; } };
  async function A(action, extra) {
    const r = await fetch(C.API_BASE + '/admin/api', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok() },
      body: JSON.stringify(Object.assign({ action }, extra || {})) });
    let j = null; try { j = await r.json(); } catch (e) {}
    if (!r.ok || !j || j.success === false || j.ok === false) throw new Error((j && j.error) || ('HTTP ' + r.status));
    return 'data' in j ? j.data : j;
  }
  const ru = () => { try { return (localStorage.getItem('za-lang') || '').startsWith('ru'); } catch (e) { return false; } };
  const T = () => ru()
    ? { h: 'Сначала руководитель', p: 'Ссылку на приложение выдаём только с руководителем — так у каждого будет начальник в «Моей команде».', ph: 'Фамилия или таб. №', hint: 'В кадрах указано:', next: 'Сохранить и выдать ссылку', cancel: 'Отмена', none: 'Никого не найдено', pick: 'Выберите руководителя из списка' }
    : { h: 'Спочатку керівник', p: 'Посилання на застосунок видаємо лише з керівником — так у кожного буде начальник у «Моїй команді».', ph: 'Прізвище або таб. №', hint: 'У кадрах вказано:', next: 'Зберегти й видати посилання', cancel: 'Скасувати', none: 'Нікого не знайдено', pick: 'Оберіть керівника зі списку' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  // true — можна видавати посилання
  async function ensure(e) {
    if (window.API && API.mock) return true;
    let d;
    try { d = await A('crm_mgr_get', { empId: e.id }); } catch (x) { return true; }   // CRM не встановлено — не заважаємо
    if (d.manager) return true;
    const t = T();
    return new Promise(res => {
      let sel = null, done = false;
      UI.modal(`<h2>${t.h}</h2><p>${esc((e.name && (e.name.uk || e.name)) || '')}</p><p style="color:var(--mu)">${t.p}</p>
        ${d.hint ? `<p>${t.hint} <b>${esc(d.hint)}</b></p>` : ''}
        <input class="in" id="mq" placeholder="${t.ph}" autocomplete="off" value="${esc(d.hint ? String(d.hint).split(' ')[0] : '')}">
        <div id="ml" style="display:flex;flex-direction:column;gap:6px;max-height:300px;overflow:auto;margin-top:8px"></div>
        <div class="acts"><button class="btn" type="button" data-close>${t.cancel}</button><button class="btn pri" type="button" id="mg" disabled>${t.next}</button></div>`, (m, close) => {
        const q = m.querySelector('#mq'), L = m.querySelector('#ml'), go = m.querySelector('#mg'); let tm = null;
        const find = async () => {
          sel = null; go.disabled = true;
          if (q.value.trim().length < 2) { L.innerHTML = `<small style="color:var(--mu)">${t.pick}</small>`; return; }
          try { const list = await A('crm_mgr_find', { q: q.value.trim(), empId: e.id });
            L.innerHTML = list.length ? list.map(p => `<button type="button" class="btn" data-p="${p.id}" style="justify-content:flex-start;text-align:left;height:auto;padding:8px 12px;display:flex;flex-direction:column;align-items:flex-start"><b>${esc(p.name)}</b><small style="color:var(--mu)">${esc([p.tab, p.pos, p.branch].filter(Boolean).join(' · '))}</small></button>`).join('') : `<small style="color:var(--mu)">${t.none}</small>`;
            L.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { sel = +b.dataset.p; L.querySelectorAll('[data-p]').forEach(x => x.classList.toggle('pri', x === b)); go.disabled = false; });
          } catch (x) { L.innerHTML = `<div class="err">${esc(x.message)}</div>`; }
        };
        q.oninput = () => { clearTimeout(tm); tm = setTimeout(find, 250); };
        find();
        go.onclick = async () => { if (!sel) return; go.disabled = true;
          try { await A('crm_mgr_set', { empId: e.id, managerId: sel }); done = true; close(); res(true); } catch (x) { UI.toast(x.message); go.disabled = false; } };
        const obs = new MutationObserver(() => { if (!document.body.contains(m)) { obs.disconnect(); if (!done) res(false); } });
        obs.observe(document.body, { childList: true });
      });
    });
  }
  window.ZAMgr = { ensure };
})();
