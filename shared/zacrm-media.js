// Зеніт-Авто · CRM · фото й відео до завдань (Cloudinary) · v1.1
// Файл іде з телефона/комп’ютера прямо в Cloudinary (unsigned preset, папка CRM), потім реєструється на сервері.
// Фото стискаються тут: довга сторона до 1600 px, JPEG. Відео — перевірка розміру й тривалості.
(function () {
  'use strict';
  const TX = {
    uk: { add: 'Фото / відео', uploading: 'Завантаження', too_big: 'Файл завеликий (макс. {n} МБ)', too_long: 'Відео задовге (макс. {n} с)',
          bad_type: 'Можна лише фото або відео', off: 'Фото й відео ще не налаштовано', net: 'Не вдалося завантажити. Перевірте інтернет', del: 'Видалити',
          del_q: 'Видалити файл із завдання?', close: 'Закрити', wait: 'Зачекайте, файли ще завантажуються', removed: 'видалено файлів: ' },
    ru: { add: 'Фото / видео', uploading: 'Загрузка', too_big: 'Файл слишком большой (макс. {n} МБ)', too_long: 'Видео слишком длинное (макс. {n} с)',
          bad_type: 'Можно только фото или видео', off: 'Фото и видео ещё не настроены', net: 'Не удалось загрузить. Проверьте интернет', del: 'Удалить',
          del_q: 'Удалить файл из задачи?', close: 'Закрыть', wait: 'Подождите, файлы ещё загружаются', removed: 'удалено файлов: ' }
  };
  const lang = () => (window.I18N && I18N.lang === 'ru') || document.documentElement.lang === 'ru' ? 'ru' : 'uk';
  const t = (k, n) => (TX[lang()][k] || TX.uk[k] || k).replace('{n}', n);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const css = document.createElement('style');
  css.textContent = `.zm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}
.zm-it{position:relative;aspect-ratio:1;border-radius:12px;overflow:hidden;background:var(--bd);border:0;padding:0;cursor:pointer}
.zm-it img{width:100%;height:100%;object-fit:cover;display:block}
.zm-it .pl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;background:rgba(0,0,0,.25)}
.zm-it .pr{position:absolute;left:6px;right:6px;bottom:6px;height:5px;border-radius:3px;background:rgba(255,255,255,.5);overflow:hidden}.zm-it .pr i{display:block;height:100%;background:var(--or,#EE7023)}
.zm-it .er{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:6px;font-size:11px;background:rgba(200,30,30,.85);color:#fff}
.zm-add{display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 16px;border-radius:12px;border:1px dashed var(--bd2,#C9C9C4);background:var(--card);color:var(--ink);font-weight:700;font-size:15px;cursor:pointer}
.zm-view{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.92);display:flex;flex-direction:column}
.zm-view .bar{display:flex;gap:8px;justify-content:flex-end;padding:12px calc(12px + env(safe-area-inset-right)) 8px}
.zm-view .bar button{height:42px;padding:0 16px;border-radius:12px;border:0;font-weight:700;background:rgba(255,255,255,.15);color:#fff}
.zm-view .bd{flex:1;display:flex;align-items:center;justify-content:center;padding:8px;min-height:0}
.zm-view img,.zm-view video{max-width:100%;max-height:100%;border-radius:8px}`;
  document.head.appendChild(css);
  const PLAY = '<svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';

  let CFG = null;
  async function cfg(call) { if (!CFG || !CFG.on) { try { CFG = await call('media_cfg'); } catch (e) { CFG = null; } } return CFG; }

  // фото → JPEG до 1600 px
  async function shrink(file) {
    try {
      const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
      const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
      const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
      cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
      const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.82));
      return blob && blob.size < file.size ? new File([blob], 'photo.jpg', { type: 'image/jpeg' }) : file;
    } catch (e) { return file; }
  }
  const videoLen = file => new Promise(res => { const v = document.createElement('video'); v.preload = 'metadata';
    v.onloadedmetadata = () => { URL.revokeObjectURL(v.src); res(v.duration || 0); }; v.onerror = () => res(0); v.src = URL.createObjectURL(file); });

  function upload(file, c, kind, onp) {
    return new Promise((res, rej) => {
      const id = (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)).replace(/-/g, '');
      const fd = new FormData(); fd.append('file', file); fd.append('upload_preset', c.preset); fd.append('public_id', c.folder + '/' + id);
      const x = new XMLHttpRequest(); x.open('POST', `https://api.cloudinary.com/v1_1/${c.cloud}/${kind}/upload`);
      x.upload.onprogress = e => { if (e.lengthComputable && onp) onp(e.loaded / e.total); };
      x.onload = () => { let j = null; try { j = JSON.parse(x.responseText); } catch (e) {} if (x.status < 300 && j && j.public_id) res(j); else rej(new Error((j && j.error && j.error.message) || t('net'))); };
      x.onerror = () => rej(new Error(t('net'))); x.send(fd);
    });
  }

  // кнопка «Фото / відео» + смуга завантажень. call(action, body) → data. Повертає { el, ids(), busy() }
  function picker(call, opts) {
    opts = opts || {};
    const wrap = document.createElement('div'); wrap.style.cssText = 'display:flex;flex-direction:column;gap:10px';
    wrap.innerHTML = `<div class="zm-grid" data-g></div><div><label class="zm-add"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/></svg>${t('add')}
      <input type="file" accept="image/*,video/*" multiple hidden></label></div>`;
    const g = wrap.querySelector('[data-g]'), inp = wrap.querySelector('input');
    const done = []; let pending = 0;
    inp.onchange = async () => {
      const files = Array.from(inp.files || []); inp.value = '';
      const c = await cfg(call);
      if (!c || !c.on) return (opts.toast || alert)(t('off'));
      for (const f0 of files) {
        const isV = /^video\//.test(f0.type), isI = /^image\//.test(f0.type);
        const tile = document.createElement('div'); tile.className = 'zm-it'; g.appendChild(tile);
        const fail = m => { tile.innerHTML = `<div class="er">${esc(m)}</div>`; setTimeout(() => tile.remove(), 5000); };
        if (!isV && !isI) { fail(t('bad_type')); continue; }
        pending++;
        (async () => {
          try {
            const f = isI ? await shrink(f0) : f0;
            if (f.size > c.max_mb * 1048576) throw new Error(t('too_big', c.max_mb));
            if (isV && (await videoLen(f)) > c.max_video_sec + 1) throw new Error(t('too_long', c.max_video_sec));
            tile.innerHTML = isI ? `<img src="${URL.createObjectURL(f)}" alt=""><div class="pr"><i style="width:0"></i></div>` : `<div class="pl">${PLAY}</div><div class="pr"><i style="width:0"></i></div>`;
            const bar = tile.querySelector('.pr i');
            const r = await upload(f, c, isV ? 'video' : 'image', p => { bar.style.width = Math.round(p * 100) + '%'; });
            const m = (await call('media_register', { public_id: r.public_id, resource_type: r.resource_type, format: r.format, bytes: r.bytes,
              width: r.width, height: r.height, duration: r.duration, secure_url: r.secure_url })).media;
            done.push(m.id); tile.innerHTML = `<img src="${esc(m.thumb)}" alt="">${m.type === 'video' ? `<div class="pl">${PLAY}</div>` : ''}`;
            if (opts.onUploaded) opts.onUploaded(m);
          } catch (e) { fail(e.message); } finally { pending--; }
        })();
      }
    };
    return { el: wrap, ids: () => done.slice(), busy: () => pending > 0, waitMsg: t('wait'), clear: () => { done.length = 0; g.innerHTML = ''; } };
  }

  // сітка вкладень завдання з переглядом і видаленням
  function grid(items, onDelete) {
    const el = document.createElement('div'); el.className = 'zm-grid';
    el.innerHTML = items.map((m, i) => `<button type="button" class="zm-it" data-i="${i}"><img src="${esc(m.thumb)}" alt="" loading="lazy">${m.type === 'video' ? `<div class="pl">${PLAY}</div>` : ''}</button>`).join('');
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => view(items[+b.dataset.i], onDelete));
    return el;
  }
  function view(m, onDelete) {
    const ov = document.createElement('div'); ov.className = 'zm-view';
    ov.innerHTML = `<div class="bar">${m.can_delete && onDelete ? `<button type="button" data-d>${t('del')}</button>` : ''}<button type="button" data-x>${t('close')}</button></div>
      <div class="bd">${m.type === 'video' ? `<video src="${esc(m.view)}" controls autoplay playsinline></video>` : `<img src="${esc(m.view)}" alt="">`}</div>`;
    document.body.appendChild(ov);
    const close = () => { const v = ov.querySelector('video'); if (v) v.pause(); ov.remove(); };
    ov.querySelector('[data-x]').onclick = close;
    ov.querySelector('.bd').onclick = e => { if (e.target === e.currentTarget) close(); };
    const d = ov.querySelector('[data-d]'); if (d) d.onclick = async () => { if (!confirm(t('del_q'))) return; close(); await onDelete(m); };
  }

  window.ZAMedia = { picker, grid, view, cfg, t, upload, shrink, videoLen };
})();
