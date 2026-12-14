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
    // gen — номер поточного коду: відповіді для старого коду ігноруються, таймери не дублюються.
    // Опитуємо лише видиму вкладку; після 10 автооновлень (~20 хв) — пауза до кліку; при помилках — пауза 5 → 60 с.
    let gen = 0, auto = 0, fails = 0;
    const stop = () => { gen++; clearInterval(L.poll); clearInterval(L.tick); clearTimeout(L.tick); clearTimeout(L.retry); L.poll = L.tick = L.retry = null; L.code = null; };
    const st = (cls, txt) => { const el = box.querySelector('#aqs'); if (el) { el.className = 'aq-st ' + cls; el.textContent = txt; } };
    const later = (fn, ms) => { const g = gen; L.retry = setTimeout(() => { if (g === gen && alive()) fn(); }, ms); };
    function pause() { stop(); const q = box.querySelector('#aqq'); if (!q) return; q.innerHTML = '<button type="button" class="btn pri" style="margin:auto">↻</button>'; q.querySelector('button').onclick = () => { auto = 0; fresh(); }; st('', '—'); const tt = box.querySelector('#aqt'); if (tt) tt.textContent = ''; }
    function fail(e) { stop(); fails++; st('er', e && !e.net && e.message ? e.message : t('net')); later(fresh, Math.min(60000, 5000 * 2 ** (fails - 1))); }
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && alive() && (!L.code || Date.now() >= L.exp)) { auto = 0; fresh(); } });
    async function fresh() {
      stop(); if (!alive() || document.visibilityState !== 'visible') return;
      if (auto >= 10) return pause();
      auto++; const g = gen;
      try {
        const d = await call({ action: 'qr_new', target: 'oblik_admin', browser_key: key() });
        if (g !== gen || !alive()) return;
        fails = 0; L.code = d.code; L.exp = Date.now() + (d.expires_in || 120) * 1000;
        box.querySelector('#aqq').innerHTML = UI.qrSvg(d.qr, { margin: 1 });
        st('', t('wait'));
        L.tick = setInterval(tick, 1000); tick();
        L.poll = setInterval(poll, 2000);
      } catch (e) { if (g === gen) fail(e); }
    }
    function tick() {
      if (!alive()) return stop();
      const s = Math.max(0, Math.round((L.exp - Date.now()) / 1000)), el = box.querySelector('#aqt');
      if (el) el.textContent = `${t('renew')} ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      if (s <= 0) fresh();
    }
    async function poll() {
      if (!alive()) return stop();
      if (!L.code || L.busy || document.visibilityState !== 'visible') return;
      const g = gen, code = L.code; L.busy = true;
      try {
        const d = await call({ action: 'qr_wait', code, browser_key: key() });
        if (g !== gen) return;
        if (d.state === 'scanned') { auto = 0; st('s', `${d.name_uk || ''} — ${t('scanned')}`); }
        else if (d.state === 'expired') { st('', t('expired')); fresh(); }
        else if (d.state === 'denied') { stop(); st('er', t('denied')); later(fresh, 4000); }
        else if (d.state === 'ok') { stop(); st('ok', t('ok')); setTimeout(() => onOk({ token: d.token, user: d.user }), 500); }
      } catch (e) { if (g !== gen) return; if (e.status === 410 || e.status === 404) fresh(); else fail(e); }
      finally { L.busy = false; }
    }
    fresh();
    return { stop };
  }
  window.ZAAdminQR = { mount };
})();
