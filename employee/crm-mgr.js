// Зеніт-Авто · застосунок працівника · «Хто ваш керівник?» і підтвердження команди · v1.0
// Без керівника — при відкритті застосунку просимо обрати (можна «Пізніше» — спитаємо завтра).
// Керівнику — запити «Іванов вказав вас керівником»: Так / Ні.
(function () {
  'use strict';
  if (!window.ZACRM) return;
  const { call, page, L, vibe } = ZACRM._;
  const TX = {
    uk: { q: 'Хто ваш керівник?', lead: 'Знайдіть свого безпосереднього керівника. Він отримає запит і підтвердить.', ph: 'Прізвище або посада', later: 'Пізніше',
      send: 'Надіслати запит', sent: 'Запит надіслано. Коли керівник підтвердить — прийде сповіщення.', refused: 'не підтвердив, що він ваш керівник. Оберіть іншого.',
      req_t: 'Підтвердіть свою команду', req_l: 'Ці люди вказали вас своїм керівником.', yes: 'Так, мій', no: 'Ні', none: 'Нікого не знайдено', min: 'Введіть щонайменше 2 літери',
      done_yes: 'Підтверджено', done_no: 'Відхилено', confirm: 'Надіслати запит керівнику' },
    ru: { q: 'Кто ваш руководитель?', lead: 'Найдите своего непосредственного руководителя. Он получит запрос и подтвердит.', ph: 'Фамилия или должность', later: 'Позже',
      send: 'Отправить запрос', sent: 'Запрос отправлен. Когда руководитель подтвердит — придёт уведомление.', refused: 'не подтвердил, что он ваш руководитель. Выберите другого.',
      req_t: 'Подтвердите свою команду', req_l: 'Эти люди указали вас своим руководителем.', yes: 'Да, мой', no: 'Нет', none: 'Никого не найдено', min: 'Введите минимум 2 буквы',
      done_yes: 'Подтверждено', done_no: 'Отклонено', confirm: 'Отправить запрос руководителю' }
  };
  const t = k => (TX[L()] || TX.uk)[k];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const css = document.createElement('style');
  css.textContent = `.mg-r{display:flex;align-items:center;gap:10px;padding:10px 2px;border-bottom:1px solid var(--bd)}.mg-r:last-child{border-bottom:0}
.mg-r .m{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.mg-r .m b{font-size:15.5px}.mg-r .m small{color:var(--mu);font-size:13px}
.mg-p{width:100%;text-align:left;font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:2px;cursor:pointer}
.mg-p.on{border:2px solid var(--or);background:var(--or-soft)}.mg-p b{font-size:15.5px}.mg-p small{color:var(--mu);font-size:13px}`;
  document.head.appendChild(css);
  let busy = false, shownAt = 0;

  const today = () => new Date().toISOString().slice(0, 10);
  const skipKey = 'zacrm-mgr-later';

  async function check(S) {
    if (busy || !S || !S.token || S.pending || document.querySelector('.mg-pg')) return;
    if (Date.now() - shownAt < 30 * 60e3) return;   // не частіше ніж раз на 30 хв
    busy = true;
    try {
      const d = await call(S.token, 'mgr_state', {});
      shownAt = Date.now();
      if (d.requests && d.requests.length) return requests(S, d.requests);
      let later = null; try { later = localStorage.getItem(skipKey); } catch (e) {}
      if (d.need && later !== today()) return pick(S, d.refused);
    } catch (e) {} finally { busy = false; }
  }

  function requests(S, list) {
    const el = page(t('req_t'), `<p style="margin:0 0 10px;color:var(--mu)">${t('req_l')}</p><div id="mgl">${list.map(r => `<div class="mg-r" data-id="${r.id}">
        <span class="m"><b>${esc(r.emp.name)}</b><small>${esc([r.emp.pos, r.emp.branch].filter(Boolean).join(' · '))}</small></span>
        <button class="btn pri sm" type="button" data-ok="1">${t('yes')}</button><button class="btn sm" type="button" data-ok="0">${t('no')}</button></div>`).join('')}</div>`, true);
    el.classList.add('mg-pg');
    el.querySelectorAll('[data-ok]').forEach(b => b.onclick = async () => {
      const row = b.closest('[data-id]'); const ok = b.dataset.ok === '1';
      row.querySelectorAll('button').forEach(x => { x.disabled = true; });
      try { await call(S.token, 'mgr_decide', { id: +row.dataset.id, ok }); vibe && vibe(30);
        row.querySelectorAll('button').forEach(x => x.remove());
        row.insertAdjacentHTML('beforeend', `<small style="color:${ok ? 'var(--ok)' : 'var(--mu)'};font-weight:700">${ok ? t('done_yes') : t('done_no')}</small>`);
        if (!el.querySelector('[data-ok]')) setTimeout(() => el.remove(), 900);
      } catch (e) { UI.toast(e.message); row.querySelectorAll('button').forEach(x => { x.disabled = false; }); }
    });
  }

  function pick(S, refused) {
    let sel = null, tm = null;
    const el = page(t('q'), `${refused ? `<div class="zc-err" style="margin-bottom:10px">${esc(refused.head.name)} ${t('refused')}</div>` : ''}
      <p style="margin:0 0 10px;color:var(--mu)">${t('lead')}</p>
      <input class="zt-in" id="mgq" placeholder="${t('ph')}" autocomplete="off" style="width:100%;box-sizing:border-box">
      <div id="mgr" style="display:flex;flex-direction:column;gap:8px;margin-top:10px;min-height:120px"></div>
      <div class="zc-acts" style="display:flex;flex-direction:column;gap:8px;margin-top:12px"><button class="btn pri" type="button" id="mgs" disabled>${t('confirm')}</button>
        <button class="btn" type="button" id="mgl">${t('later')}</button></div>`, true);
    el.classList.add('mg-pg');
    const q = el.querySelector('#mgq'), R = el.querySelector('#mgr'), go = el.querySelector('#mgs');
    R.innerHTML = `<small style="color:var(--mu)">${t('min')}</small>`;
    q.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => {
      const v = q.value.trim(); sel = null; go.disabled = true;
      if (v.length < 2) { R.innerHTML = `<small style="color:var(--mu)">${t('min')}</small>`; return; }
      try {
        const d = await call(S.token, 'chat_find', { q: v }); const ps = (d.people || []).slice(0, 15);
        R.innerHTML = ps.length ? ps.map(p => `<button type="button" class="mg-p" data-p="${p.id}"><b>${esc(p.name)}</b><small>${esc([p.pos, p.branch].filter(Boolean).join(' · '))}</small></button>`).join('') : `<small style="color:var(--mu)">${t('none')}</small>`;
        R.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { sel = +b.dataset.p; R.querySelectorAll('[data-p]').forEach(x => x.classList.toggle('on', x === b)); go.disabled = false; });
      } catch (e) { R.innerHTML = `<div class="zc-err">${esc(e.message)}</div>`; }
    }, 250); };
    go.onclick = async () => {
      if (!sel) return; go.disabled = true;
      try { await call(S.token, 'mgr_pick', { head_id: sel }); el.remove(); UI.toast(t('sent')); vibe && vibe(30); }
      catch (e) { UI.toast(e.message); go.disabled = false; }
    };
    el.querySelector('#mgl').onclick = () => { try { localStorage.setItem(skipKey, today()); } catch (e) {} el.remove(); };
    const back = el.querySelector('[data-back]'); if (back) back.addEventListener('click', () => { try { localStorage.setItem(skipKey, today()); } catch (e) {} });
    setTimeout(() => q.focus(), 50);
  }

  Object.assign(window.ZACRM, { mgrCheck: check });
})();
