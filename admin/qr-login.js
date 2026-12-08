// Зеніт-Авто · адмінка «облік» · вхід через телефон (QR) · v1.0
// QR на екрані → сканують застосунком «облік» → підтверджують на телефоні → адмінка відкривається без пароля.
// Працює через вхід CRM (zenit-crm/auth, target = oblik_admin). Пароль лишається запасним.
(function () {
  'use strict';
  const TX = {
    uk: { title: 'Вхід через телефон', hint: 'Відкрийте застосунок «облік» → Профіль → «Увійти на комп’ютері» і наведіть камеру на код.', wait: 'Чекаю сканування', scanned: 'підтвердіть вхід на телефоні',
      ok: 'Вхід підтверджено', denied: 'Вхід відхилено на телефоні', expired: 'Код застарів — оновлюю', renew: 'Новий код через', net: 'Немає зв’язку з сервером', or: 'або логін і пароль' },
    ru: { title: 'Вход через телефон', hint: 'Откройте приложение «облік» → Профиль → «Войти на компьютере» и наведите камеру на код.', wait: 'Жду сканирования', scanned: 'подтвердите вход на телефоне',
      ok: 'Вход подтверждён', denied: 'Вход отклонён на телефоне', expired: 'Код устарел — обновляю', renew: 'Новый код через', net: 'Нет связи с сервером', or: 'или логин и пароль' }
  };
  const CSS = `.aq{display:flex;flex-direction:column;gap:10px;align-items:center;text-align:center}.aq b{font-size:16px}.aq p{margin:0;font-size:13px;color:#6b6f78;line-height:1.4}
.aq-qr{width:200px;height:200px;border:1px solid #e6e6ea;border-radius:14px;padding:8px;background:#fff}.aq-qr svg{width:100%;height:100%;display:block}
.aq-st{font-size:13.5px;font-weight:700;padding:6px 12px;border-radius:999px;background:#f3f4f6;color:#111318}.aq-st.s{background:#fff1e6;color:#9a3d0b}.aq-st.ok{background:#e7f6ec;color:#1e6b33}.aq-st.er{background:#fdecea;color:#b3261e}
.aq-t{font-size:12px;color:#6b6f78}.ac-or{margin-top:6px;display:flex;align-items:center;gap:10px;color:#6b6f78;font-size:13px}.ac-or:before,.ac-or:after{content:"";flex:1;height:1px;background:#e6e6ea}`;
  let cssOn = false;

  function mount(box, onOk) {
    const CFG = window.ZA_CONFIG || {};
    const BASE = String(CFG.API_BASE || '').replace(/\/zenit-oblik\/?$/, '/zenit-crm');
    if (!BASE || (window.API && API.mock && !API.live('admin.login'))) { box.remove(); return; }   // демо без сервера — без QR
    const lang = () => (window.I18N && I18N.lang) || 'uk';
    const t = k => (TX[lang()] || TX.uk)[k];
    if (!cssOn) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); cssOn = true; }
    const L = { code: null, exp: 0, poll: null, tick: null, busy: false };
    const key = () => {
      let k = null; try { k = localStorage.getItem('za-admin-bk'); } catch (e) {}
      if (!k || k.length < 32) { const a = new Uint8Array(24); crypto.getRandomValues(a); k = Array.from(a, x => x.toString(16).padStart(2, '0')).join(''); try { localStorage.setItem('za-admin-bk', k); } catch (e) {} }
      return k;
    };
    const call = async body => {
      const r = await fetch(BASE + '/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      let j = null; try { j = await r.json(); } catch (e) {}
      if (!j) throw Object.assign(new Error(t('net')), { status: r.status, net: true });
      if (!j.success) throw Object.assign(new Error(j.error || 'error'), { status: r.status });
      return j.data || {};
    };
    box.innerHTML = `<div class="aq"><b>${t('title')}</b><div class="aq-qr" id="aqq"></div><span class="aq-st" id="aqs">…</span><span class="aq-t" id="aqt"></span><p>${t('hint')}</p></div><div class="ac-or">${t('or')}</div>`;
    const alive = () => document.body.contains(box);
    const stop = () => { clearInterval(L.poll); clearInterval(L.tick); clearTimeout(L.tick); L.poll = L.tick = null; };
    const st = (cls, txt) => { const el = box.querySelector('#aqs'); if (el) { el.className = 'aq-st ' + cls; el.textContent = txt; } };
    async function fresh() {
      stop(); if (!alive()) return;
      try {
        const d = await call({ action: 'qr_new', target: 'oblik_admin', browser_key: key() });
        L.code = d.code; L.exp = Date.now() + (d.expires_in || 120) * 1000;
        box.querySelector('#aqq').innerHTML = UI.qrSvg(d.qr, { margin: 1 });
        st('', t('wait'));
        L.tick = setInterval(tick, 1000); tick();
        L.poll = setInterval(poll, 2000);
      } catch (e) { st('er', e.net ? t('net') : e.message); L.tick = setTimeout(fresh, 5000); }
    }
    function tick() {
      if (!alive()) return stop();
      const s = Math.max(0, Math.round((L.exp - Date.now()) / 1000)), el = box.querySelector('#aqt');
      if (el) el.textContent = `${t('renew')} ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      if (s <= 0) fresh();
    }
    async function poll() {
      if (!alive()) return stop();
      if (!L.code || L.busy) return; L.busy = true;
      try {
        const d = await call({ action: 'qr_wait', code: L.code, browser_key: key() });
        if (d.state === 'scanned') st('s', `${d.name_uk || ''} — ${t('scanned')}`);
        else if (d.state === 'expired') { st('', t('expired')); fresh(); }
        else if (d.state === 'denied') { stop(); st('er', t('denied')); setTimeout(fresh, 4000); }
        else if (d.state === 'ok') { stop(); st('ok', t('ok')); setTimeout(() => onOk({ token: d.token, user: d.user }), 500); }
      } catch (e) { if (e.status === 410 || e.status === 404) fresh(); else st('er', e.net ? t('net') : e.message); }
      finally { L.busy = false; }
    }
    fresh();
    return { stop };
  }
  window.ZAAdminQR = { mount };
})();
