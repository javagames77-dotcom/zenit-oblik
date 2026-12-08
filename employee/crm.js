// Зеніт-Авто · CRM у застосунку працівника · v1.1
// «Увійти на комп'ютері» (скан QR кабінету / адмінки → підтвердження) і «Мої входи».
// Адреса сервера: API_BASE «обліку» …/zenit-oblik → …/zenit-crm. Токен — той самий, що в застосунку.
(function () {
  'use strict';
  const C = window.ZA_CONFIG || {};
  const API = String(C.API_BASE || '').replace(/\/zenit-oblik\/?$/, '/zenit-crm');
  const esc = UI.esc;
  const L = () => (window.I18N && I18N.lang === 'ru' ? 'ru' : 'uk');
  const TX = {
    uk: {
      login_pc: 'Увійти на комп’ютері', sessions: 'Мої входи', hint: 'Наведіть камеру на код на екрані комп’ютера',
      not_code: 'Це не код входу. Відкрийте кабінет на комп’ютері й скануйте код з екрана', cam_err: 'Немає доступу до камери. Дозвольте камеру в налаштуваннях браузера',
      cancel: 'Скасувати', confirm_h_cabinet: 'Увійти у веб-кабінет?', confirm_h_oblik_admin: 'Увійти в адмінку «облік»?',
      where: 'Куди', pc: 'Комп’ютер', time: 'Час', cabinet: 'Веб-кабінет', oblik_admin: 'Адмінка «облік»',
      not_me_hint: 'Якщо ви зараз не входите на комп’ютері — натисніть «Це не я».', confirm: 'Підтвердити', not_me: 'Це не я',
      ok_h: 'Вхід підтверджено', ok_p: 'Кабінет відкривається на комп’ютері', deny_h: 'Вхід відхилено', deny_p: 'Ми повідомили службу безпеки',
      done: 'Готово', net: 'Немає зв’язку. Спробуйте ще раз', back: 'Назад', sess_lead: 'Комп’ютери, де ви зараз увійшли',
      logout: 'Вийти', logout_all: 'Вийти скрізь', none: 'Ви ніде не увійшли на комп’ютері', in_at: 'увійшли', active: 'активність',
      by_password: 'за паролем', closed: 'Закрито входів: ', all_q: 'Вийти на всіх комп’ютерах?', lost: 'Загубили телефон? Керівник або адміністратор натискає «Телефон втрачено» у вашій картці — усі входи закриваються одразу, видається нове посилання для нового телефону.',
      pending: 'Спочатку підтвердіть телефон на прохідній'
    },
    ru: {
      login_pc: 'Войти на компьютере', sessions: 'Мои входы', hint: 'Наведите камеру на код на экране компьютера',
      not_code: 'Это не код входа. Откройте кабинет на компьютере и сканируйте код с экрана', cam_err: 'Нет доступа к камере. Разрешите камеру в настройках браузера',
      cancel: 'Отмена', confirm_h_cabinet: 'Войти в веб-кабинет?', confirm_h_oblik_admin: 'Войти в админку «облік»?',
      where: 'Куда', pc: 'Компьютер', time: 'Время', cabinet: 'Веб-кабинет', oblik_admin: 'Админка «облік»',
      not_me_hint: 'Если вы сейчас не входите на компьютере — нажмите «Это не я».', confirm: 'Подтвердить', not_me: 'Это не я',
      ok_h: 'Вход подтверждён', ok_p: 'Кабинет открывается на компьютере', deny_h: 'Вход отклонён', deny_p: 'Мы сообщили службе безопасности',
      done: 'Готово', net: 'Нет связи. Попробуйте ещё раз', back: 'Назад', sess_lead: 'Компьютеры, где вы сейчас вошли',
      logout: 'Выйти', logout_all: 'Выйти везде', none: 'Вы нигде не вошли на компьютере', in_at: 'вошли', active: 'активность',
      by_password: 'по паролю', closed: 'Закрыто входов: ', all_q: 'Выйти на всех компьютерах?', lost: 'Потеряли телефон? Руководитель или администратор нажимает «Телефон втрачено» в вашей карточке — все входы закрываются сразу, выдаётся новая ссылка для нового телефона.',
      pending: 'Сначала подтвердите телефон на проходной'
    }
  };
  const t = k => TX[L()][k] || TX.uk[k] || k;
  const P = {
    pc: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>', act: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    check: '<path d="M5 12l5 5L20 7"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>', back: '<path d="M15 18l-6-6 6-6"/>', chev: '<path d="M9 6l6 6-6 6"/>',
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>', users: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'
  };
  const ic = (n, s) => `<svg viewBox="0 0 24 24" width="${s || 20}" height="${s || 20}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">${P[n]}</svg>`;

  const css = document.createElement('style');
  css.textContent = `.zc-list{display:flex;flex-direction:column;gap:8px}a.zc-li{text-decoration:none}.zc-li{display:flex;align-items:center;gap:12px;width:100%;padding:14px 16px;background:var(--card);border:1px solid var(--bd);border-radius:14px;font-size:16px;font-weight:600;color:var(--ink);text-align:left}
.zc-li .r{margin-left:auto;color:var(--mu);display:flex}
.zc-pg{position:fixed;inset:0;z-index:85;background:var(--bg);display:flex;flex-direction:column;overflow:auto}
.zc-sheet{background:rgba(17,19,24,.45);justify-content:flex-end;overflow:hidden;animation:zcf .15s ease}.zc-shp{background:var(--bg);border-radius:20px 20px 0 0;max-height:92vh;overflow:auto;display:flex;flex-direction:column;animation:zcu .2s ease}
.zc-sheet .zc-hd{border-radius:20px 20px 0 0;border-bottom:0;padding:4px 10px 4px 18px}.zc-grab{width:42px;height:5px;border-radius:3px;background:var(--bd);margin:8px auto 0;flex:none}
@keyframes zcu{from{transform:translateY(40px);opacity:.6}to{transform:none;opacity:1}}@keyframes zcf{from{background:rgba(17,19,24,0)}}
.zc-hd{position:sticky;top:0;display:flex;align-items:center;gap:8px;padding:12px 14px;background:var(--card);border-bottom:1px solid var(--bd);font-weight:800;font-size:17px}
.zc-hd button{width:40px;height:40px;border:0;background:none;display:flex;align-items:center;justify-content:center;color:var(--ink)}
.zc-bd{padding:18px 16px calc(24px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px;flex:1;max-width:520px;width:100%;margin:0 auto}
.zc-big{width:64px;height:64px;border-radius:18px;background:var(--or-soft);color:var(--or-ink);display:flex;align-items:center;justify-content:center;margin:6px auto 0}
.zc-h{font-size:21px;font-weight:800;text-align:center;margin:0}
.zc-kv{background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:14px 16px;display:grid;grid-template-columns:auto 1fr;gap:8px 16px;font-size:15px}
.zc-kv span{color:var(--mu)}
.zc-mu{color:var(--mu);font-size:14px;margin:0}
.zc-acts{margin-top:auto;display:flex;flex-direction:column;gap:10px}
.zc-acts .btn{width:100%;height:52px;font-size:17px}
.zc-dang{color:var(--er)!important}
.zc-s{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:12px 14px;display:flex;gap:12px;align-items:flex-start}
.zc-s .t{flex:1;display:flex;flex-direction:column;gap:2px;font-size:13px;color:var(--mu)}.zc-s .t b{font-size:15px;color:var(--ink)}
.zc-err{background:var(--er-bg);color:var(--er);border-radius:12px;padding:10px 12px;font-size:14px}`;
  document.head.appendChild(css);

  async function call(token, action, body) {
    let r;
    try {
      r = await fetch(API + '/app', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify(Object.assign({ action }, body || {})) });
    } catch (e) { throw Object.assign(new Error(t('net')), { net: true }); }
    let j = null; try { j = await r.json(); } catch (e) {}
    if (!j) throw Object.assign(new Error(t('net')), { net: true, status: r.status });
    if (!j.success) throw Object.assign(new Error(j.error || t('net')), { status: r.status });
    return j.data || {};
  }
  const fdt = s => { if (!s) return ''; return new Date(s).toLocaleString(L() === 'ru' ? 'ru-RU' : 'uk-UA', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); };
  const vibe = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

  // сторінка на весь екран або шторка знизу (sheet: true) — як у макеті
  function page(title, html, sheet) {
    const el = document.createElement('div'); el.className = 'zc-pg' + (sheet ? ' zc-sheet' : '');
    el.innerHTML = sheet
      ? `<div class="zc-shp"><div class="zc-grab"></div><div class="zc-hd"><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(title)}</span><button type="button" data-back aria-label="${t('back')}">${ic('x', 22)}</button></div><div class="zc-bd">${html}</div></div>`
      : `<div class="zc-hd"><button type="button" data-back aria-label="${t('back')}">${ic('back', 22)}</button>${esc(title)}</div><div class="zc-bd">${html}</div>`;
    document.body.appendChild(el);
    el.querySelector('[data-back]').onclick = () => el.remove();
    if (sheet) el.addEventListener('click', e => { if (e.target === el) el.remove(); });
    return el;
  }

  // ---------- скан коду з екрана ----------
  function scan(token) {
    const ov = document.createElement('div'); ov.className = 'gs-ov';
    ov.innerHTML = `<video playsinline muted></video><div class="gs-vf"></div><div class="gs-tx">${t('hint')}</div><div class="gs-err hidden"></div>
      <button class="btn big" type="button" data-x>${t('cancel')}</button>`;
    document.body.appendChild(ov);
    let stream = null, loop = null, done = false, det = null, busy = false;
    const stop = () => { clearTimeout(loop); if (stream) stream.getTracks().forEach(x => x.stop()); stream = null; };
    const close = () => { stop(); ov.remove(); };
    ov.querySelector('[data-x]').onclick = close;
    const err = msg => { const e = ov.querySelector('.gs-err'); if (e) { e.textContent = msg; e.classList.remove('hidden'); } };
    const onText = async txt => {
      if (done || busy || !txt) return;
      txt = String(txt).trim();
      if (!/^ZAL1\.[A-Z0-9]{10,}$/.test(txt)) return err(t('not_code'));
      busy = true;
      try { const d = await call(token, 'login_scan', { qr: txt }); done = true; close(); vibe(40); confirmPage(token, d); }
      catch (e) { err(e.message); vibe([80, 60, 80]); setTimeout(() => { busy = false; }, 1500); }
    };
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
        const v = ov.querySelector('video'); v.srcObject = stream; await v.play();
        if ('BarcodeDetector' in window) { try { det = new BarcodeDetector({ formats: ['qr_code'] }); } catch (e) { det = null; } }
        const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
        const step = async () => {
          if (!stream || done) return;
          if (v.readyState >= 2) {
            try {
              if (det) { const r = await det.detect(v); if (r[0]) onText(r[0].rawValue); }
              else if (window.jsQR) {
                const w = 640, h = Math.round(640 * v.videoHeight / v.videoWidth) || 360; cv.width = w; cv.height = h; cx.drawImage(v, 0, 0, w, h);
                const r = window.jsQR(cx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'dontInvert' }); if (r && r.data) onText(r.data);
              }
            } catch (e) {}
          }
          loop = setTimeout(step, 160);
        };
        step();
      } catch (e) { err(t('cam_err')); }
    })();
    window.__crmLoginTest = onText; // для автотестів
  }

  // ---------- підтвердження ----------
  function confirmPage(token, d) {
    const el = page(t('login_pc'), `<div class="zc-big">${ic('pc', 32)}</div>
      <h2 class="zc-h">${t('confirm_h_' + d.target)}</h2>
      <div class="zc-kv"><span>${t('where')}</span><b>${t(d.target)}</b><span>${t('pc')}</span><span>${esc(d.device || '—')}</span>
        ${d.ip ? `<span>IP</span><span>${esc(d.ip)}</span>` : ''}<span>${t('time')}</span><span>${fdt(d.at)}</span></div>
      <p class="zc-mu">${t('not_me_hint')}</p><div class="zc-err" hidden></div>
      <div class="zc-acts"><button class="btn pri" type="button" data-ok>${t('confirm')}</button><button class="btn zc-dang" type="button" data-no>${t('not_me')}</button></div>`);
    const er = el.querySelector('.zc-err'); let busy = false;
    const go = async (action) => {
      if (busy) return; busy = true;
      try { await call(token, action, { code: d.code }); el.remove(); result(action === 'login_confirm'); }
      catch (e) { er.textContent = e.message; er.hidden = false; busy = false; }
    };
    el.querySelector('[data-ok]').onclick = () => go('login_confirm');
    el.querySelector('[data-no]').onclick = () => go('login_deny');
  }
  function result(ok) {
    const ov = document.createElement('div'); ov.className = 'gs-ov res ' + (ok ? 'ok' : 'er');
    ov.innerHTML = `<div class="gs-res"><div class="gs-ic">${ic(ok ? 'check' : 'x', 52)}</div><h2>${t(ok ? 'ok_h' : 'deny_h')}</h2><p>${t(ok ? 'ok_p' : 'deny_p')}</p>
      <button class="btn big" type="button" data-x>${t('done')}</button></div>`;
    document.body.appendChild(ov); vibe(ok ? 60 : [80, 60, 80]);
    const close = () => ov.remove();
    ov.querySelector('[data-x]').onclick = close; setTimeout(() => { if (document.body.contains(ov)) close(); }, 6000);
  }

  // ---------- мої входи ----------
  function sessions(token) {
    const el = page(t('sessions'), `<p class="zc-mu">${t('sess_lead')}</p><div id="zc-sl">…</div><p class="zc-mu" style="margin-top:auto">${t('lost')}</p>`);
    const box = el.querySelector('#zc-sl');
    const load = async () => {
      try {
        const items = (await call(token, 'my_sessions')).items || [];
        box.innerHTML = items.length ? `<div style="display:flex;flex-direction:column;gap:10px">${items.map(s => `<div class="zc-s">${ic(s.target === 'cabinet' ? 'home' : 'users')}
            <div class="t"><b>${t(s.target)}</b><span>${esc(s.device || '')}${s.ip ? ' · ' + esc(s.ip) : ''}${s.via === 'password' ? ' · ' + t('by_password') : ''}</span>
            <span>${t('in_at')} ${fdt(s.created)} · ${t('active')} ${fdt(s.last)}</span></div>
            <button class="btn sm" type="button" data-id="${esc(s.id)}">${t('logout')}</button></div>`).join('')}
            ${items.length > 1 ? `<button class="btn" type="button" data-all>${t('logout_all')}</button>` : ''}</div>` : `<p>${t('none')}</p>`;
        box.querySelectorAll('[data-id]').forEach(b => b.onclick = async () => {
          try { const d = await call(token, 'session_revoke', { id: b.dataset.id }); UI.toast(t('closed') + d.closed); } catch (e) { UI.toast(e.message); }
          load();
        });
        const all = box.querySelector('[data-all]');
        if (all) all.onclick = async () => {
          if (!confirm(t('all_q'))) return;
          try { const d = await call(token, 'session_revoke', { all: true }); UI.toast(t('closed') + d.closed); } catch (e) { UI.toast(e.message); }
          load();
        };
      } catch (e) { box.innerHTML = `<div class="zc-err">${esc(e.message)}</div>`; }
    };
    load();
  }

  // ---------- кнопки для профілю ----------
  function profileButtons(S) {
    if (!S || !S.token) return '';
    const dis = S.pending ? ` disabled title="${esc(t('pending'))}"` : '';
    return `<button class="zc-li" type="button" data-zc="login"${dis}>${ic('pc')}<span>${t('login_pc')}</span><span class="r">${ic('chev', 18)}</span></button>
      <button class="zc-li" type="button" data-zc="sessions"${dis}>${ic('act')}<span>${t('sessions')}</span><span class="r">${ic('chev', 18)}</span></button>`;
  }
  function bindProfile(root, S) {
    root.querySelectorAll('[data-zc]').forEach(b => b.onclick = () => {
      if (S.pending) return UI.toast(t('pending'));
      if (b.dataset.zc === 'login') scan(S.token); else sessions(S.token);
    });
  }

  window.ZACRM = { profileButtons, bindProfile, scan, sessions, _: { call, page, ic, P, fdt, vibe, L } };
})();
