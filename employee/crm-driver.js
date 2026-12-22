// Зеніт-Авто · Водій і склад у застосунку працівника · v1.0.6
// Вкладка «Рейси» (водій) / «Талони» (комірник): велика кнопка «Сфотографувати талон» → фото в Cloudinary →
// розпізнавання (…/zenit-crm/talon) → перевірки → рейс водію. Рейс: точки, оплата, повернення, «Доставлено», «Завершити рейс».
// Без інтернету події рейсу й фото талону чекають у черзі й ідуть самі, коли з’явиться зв’язок. Без опитування сервера за таймером.
(function () {
  'use strict';
  if (!window.ZACRM || !ZACRM._) return;
  const { call, page, fdt, vibe, L } = ZACRM._;
  const esc = UI.esc;
  const API = String((window.ZA_CONFIG || {}).API_BASE || '').replace(/\/zenit-oblik\/?$/, '/zenit-crm');
  const TX = {
    uk: {
      trips: 'Рейси', talons: 'Талони', shoot: 'Сфотографувати талон', shoot_next: 'Сфотографувати наступну сторінку', reshoot: 'Перезняти',
      today: 'Сьогодні', no_trips: 'Рейсів поки немає. Після погрузки сфотографуйте талон.', no_talons: 'Талонів за сьогодні ще немає',
      st_new: 'в черзі', st_reading: 'розпізнається…', st_check: 'перевірте', st_fail: 'не прочитано', st_done: 'рейс створено', st_cancelled: 'скасовано',
      uploading: 'Завантаження фото…', reading: 'Розпізнаю талон…', reading_p: 'Це 10–40 секунд. Можна закрити — результат буде в списку.',
      queued: 'Немає зв’язку. Фото збережено й піде саме, коли з’явиться інтернет', trip_ready: 'Рейс створено', open_trip: 'Відкрити рейс',
      rows: 'Рядків', weight: 'Вага', sheets: 'Накладні в листах', sum: 'Сума', places: 'Місць',
      check_h: 'Перевірте', fix_to: 'Виправити на', keep: 'Вірно, як на фото', enter: 'Ввести номер', enter_q: 'Номер накладної (ПТ00-…)',
      accept: 'Все одно створити рейс', pick_driver: 'Оберіть водія', cancel_t: 'Скасувати талон', cancel_q: 'Скасувати цей талон?',
      fail_h: 'Талон не прочитано', fail_p: 'Сфотографуйте ще раз: при гарному світлі, без відблисків, талон цілком у кадрі.',
      no_total: 'На фото немає рядка «Разом» — сфотографуйте наступну сторінку талону.', photo: 'Фото', by: 'Зняв', driver: 'Водій',
      route_nav: 'Маршрут у навігаторі', next: 'Наступна', done_n: 'доставлено', of: 'з', points: 'точок',
      src_history: 'адреса з минулих листів', src_none: 'немає адреси — уточніть у логіста', pickup: 'забрати повернення',
      inv: 'Накладні', pay: 'Оплата', cash: 'Готівка', bank: 'Безготівка', none: 'Без оплати', amount: 'Отримано, грн', due: 'До сплати',
      ret: 'Повернення', ret_q: 'Сума повернення по накладній, грн', ret_note: 'Що повернули (коротко)', delivered: 'Доставлено', undelivered: 'Не доставлено',
      und_q: 'Чому не доставлено?', undo: 'Скасувати відмітку', picked: 'Забрав', finish: 'Завершити рейс', finish_q: 'Завершити рейс? Після цього змінити відмітки не можна.',
      fin_h: 'Підсумок рейсу', fin_p: 'Здайте готівку й повернення на складі. Логіст закриє рейс у «Закритті рейсів».', closed: 'Рейс завершено',
      not_all: 'Ще не всі точки відмічено', pending_ev: 'не відправлено', sent: 'відправлено', net: 'Немає зв’язку. Спробуйте ще раз',
      wait_upl: 'Зачекайте, фото ще завантажується', back: 'Назад', status_closed: 'завершено', status_open: 'в дорозі',
      found_dbl: 'номер прочитано двічі однаково', found_human: 'перевірено людиною', not_in_sheets: 'немає в листах',
      map: 'Карта', map_hide: 'Сховати карту', map_big: 'Розгорнути', map_small: 'Згорнути', map_fail: 'Карта не завантажилась — перевірте зв’язок', map_none: 'У точок ще немає координат',
      cam_p: 'Покладіть талон цілком у кадр, без відблисків', keep_all: 'Усі номери вірні, як на фото',
      docs_h: 'Накладних немає в листах логіста: {n}. Звірте номери з талоном — якщо всі вірні, натисніть одну кнопку.', crossed: 'закреслено', pickup_done: 'Повернення забрано',
      torch: 'Ліхтарик', shot_code: 'Сфотографувати код', no_code: 'Код не знайдено — зніміть ближче й рівніше', places_h: 'Місця', bind: 'Прив’язати місця', bind_p: 'Сфотографуйте наклейки на місцях — по 3–5 на одному фото, щоб цифри під штрих-кодом було видно. Так програма дізнається, яке місце до якої накладної.',
      shoot_lbl: 'Сфотографувати наклейки', bound: 'прив’язано', lbl_reading: 'Читаю наклейки…', lbl_foreign: 'НЕ з цього рейсу — не вантажте!', lbl_code: 'цифри не прочитано — зніміть ближче',
      lbl_last: 'Останнє фото', scan: 'Сканувати місця', scanned: 'відскановано', scan_ok: 'Місце {i} з {n}', scan_foreign: 'ЧУЖЕ! Це місце клієнта', scan_pt: 'точка', scan_not_trip: 'ЧУЖЕ! Місце не з цього рейсу',
      scan_unknown: 'Невідоме місце. Сфотографуйте наклейку', scan_dup: 'Уже відскановано', scan_all: 'Усі місця відскановано', type_code: 'Ввести цифри', type_q: 'Цифри під штрих-кодом',
      cam_fail: 'Камера недоступна. Дозвольте доступ до камери або введіть цифри', not_scanned_q: 'Відскановано {a} з {b} місць. Все одно відмітити доставленим?',
      no_bind: 'Місця рейсу ще не прив’язані: на складі натисніть «Прив’язати місця» в рейсі', done_btn: 'Готово', photo_lbl: 'Сфотографувати наклейку', cam_p2: 'Тримайте телефон на 30–40 см, штрих-код — у рамці'
    },
    ru: {
      trips: 'Рейсы', talons: 'Талоны', shoot: 'Сфотографировать талон', shoot_next: 'Сфотографировать следующую страницу', reshoot: 'Переснять',
      today: 'Сегодня', no_trips: 'Рейсов пока нет. После погрузки сфотографируйте талон.', no_talons: 'Талонов за сегодня ещё нет',
      st_new: 'в очереди', st_reading: 'распознаётся…', st_check: 'проверьте', st_fail: 'не прочитан', st_done: 'рейс создан', st_cancelled: 'отменён',
      uploading: 'Загрузка фото…', reading: 'Распознаю талон…', reading_p: 'Это 10–40 секунд. Можно закрыть — результат будет в списке.',
      queued: 'Нет связи. Фото сохранено и уйдёт само, когда появится интернет', trip_ready: 'Рейс создан', open_trip: 'Открыть рейс',
      rows: 'Строк', weight: 'Вес', sheets: 'Накладные в листах', sum: 'Сумма', places: 'Мест',
      check_h: 'Проверьте', fix_to: 'Исправить на', keep: 'Верно, как на фото', enter: 'Ввести номер', enter_q: 'Номер накладной (ПТ00-…)',
      accept: 'Всё равно создать рейс', pick_driver: 'Выберите водителя', cancel_t: 'Отменить талон', cancel_q: 'Отменить этот талон?',
      fail_h: 'Талон не прочитан', fail_p: 'Сфотографируйте ещё раз: при хорошем свете, без бликов, талон целиком в кадре.',
      no_total: 'На фото нет строки «Разом» — сфотографируйте следующую страницу талона.', photo: 'Фото', by: 'Снял', driver: 'Водитель',
      route_nav: 'Маршрут в навигаторе', next: 'Следующая', done_n: 'доставлено', of: 'из', points: 'точек',
      src_history: 'адрес из прошлых листов', src_none: 'нет адреса — уточните у логиста', pickup: 'забрать возврат',
      inv: 'Накладные', pay: 'Оплата', cash: 'Наличные', bank: 'Безнал', none: 'Без оплаты', amount: 'Получено, грн', due: 'К оплате',
      ret: 'Возврат', ret_q: 'Сумма возврата по накладной, грн', ret_note: 'Что вернули (коротко)', delivered: 'Доставлено', undelivered: 'Не доставлено',
      und_q: 'Почему не доставлено?', undo: 'Отменить отметку', picked: 'Забрал', finish: 'Завершить рейс', finish_q: 'Завершить рейс? После этого изменить отметки нельзя.',
      fin_h: 'Итог рейса', fin_p: 'Сдайте наличные и возврат на складе. Логист закроет рейс в «Закрытии рейсов».', closed: 'Рейс завершён',
      not_all: 'Ещё не все точки отмечены', pending_ev: 'не отправлено', sent: 'отправлено', net: 'Нет связи. Попробуйте ещё раз',
      wait_upl: 'Подождите, фото ещё загружается', back: 'Назад', status_closed: 'завершён', status_open: 'в пути',
      found_dbl: 'номер прочитан дважды одинаково', found_human: 'проверено человеком', not_in_sheets: 'нет в листах',
      map: 'Карта', map_hide: 'Скрыть карту', map_big: 'Развернуть', map_small: 'Свернуть', map_fail: 'Карта не загрузилась — проверьте связь', map_none: 'У точек ещё нет координат',
      cam_p: 'Положите талон целиком в кадр, без бликов', keep_all: 'Все номера верны, как на фото',
      docs_h: 'Накладных нет в листах логиста: {n}. Сверьте номера с талоном — если все верны, нажмите одну кнопку.', crossed: 'зачёркнуто', pickup_done: 'Возврат забран',
      torch: 'Фонарик', shot_code: 'Сфотографировать код', no_code: 'Код не найден — снимите ближе и ровнее', places_h: 'Места', bind: 'Привязать места', bind_p: 'Сфотографируйте наклейки на местах — по 3–5 на одном фото, чтобы цифры под штрих-кодом было видно. Так программа узнает, какое место к какой накладной.',
      shoot_lbl: 'Сфотографировать наклейки', bound: 'привязано', lbl_reading: 'Читаю наклейки…', lbl_foreign: 'НЕ из этого рейса — не грузите!', lbl_code: 'цифры не прочитаны — снимите ближе',
      lbl_last: 'Последнее фото', scan: 'Сканировать места', scanned: 'отсканировано', scan_ok: 'Место {i} из {n}', scan_foreign: 'ЧУЖОЕ! Это место клиента', scan_pt: 'точка', scan_not_trip: 'ЧУЖОЕ! Место не из этого рейса',
      scan_unknown: 'Неизвестное место. Сфотографируйте наклейку', scan_dup: 'Уже отсканировано', scan_all: 'Все места отсканированы', type_code: 'Ввести цифры', type_q: 'Цифры под штрих-кодом',
      cam_fail: 'Камера недоступна. Разрешите доступ к камере или введите цифры', not_scanned_q: 'Отсканировано {a} из {b} мест. Всё равно отметить доставленным?',
      no_bind: 'Места рейса ещё не привязаны: на складе нажмите «Привязать места» в рейсе', done_btn: 'Готово', photo_lbl: 'Сфотографировать наклейку', cam_p2: 'Держите телефон на 30–40 см, штрих-код — в рамке'
    }
  };
  const t = k => (TX[L()] || TX.uk)[k] || TX.uk[k] || k;
  const money = v => (v == null || v === '' ? '—' : Number(v).toLocaleString('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
  const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
               set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } } };

  const css = document.createElement('style');
  css.textContent = `.zdr-big{width:100%;min-height:128px;border:0;border-radius:22px;background:var(--or);color:#1B1B1B;font-size:21px;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;box-shadow:0 6px 18px rgba(238,112,35,.3)}
.zdr-big:active{transform:scale(.99)}.zdr-big.sm2{min-height:76px;font-size:18px}
.zdr-h{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:4px 2px 0}.zdr-h b{font-size:17px}.zdr-h span{color:var(--mu);font-size:13px}
.zdr-card{background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:12px 14px;display:flex;flex-direction:column;gap:4px;text-align:left;width:100%;color:var(--ink)}
.zdr-card.on{border:2px solid var(--or)}.zdr-row{display:flex;justify-content:space-between;align-items:center;gap:8px}.zdr-row b{font-size:16px}
.zdr-mu{color:var(--mu);font-size:13px}.zdr-bar{height:6px;border-radius:3px;background:var(--bg);overflow:hidden}.zdr-bar i{display:block;height:100%;background:var(--or)}
.zdr-tag{display:inline-flex;font-size:12px;font-weight:700;padding:2px 8px;border-radius:999px;background:var(--bg);color:var(--mu);white-space:nowrap}
.zdr-tag.ok{background:var(--ok-bg);color:var(--ok)}.zdr-tag.wa{background:var(--wa-bg);color:var(--wa)}.zdr-tag.er{background:var(--er-bg);color:var(--er)}.zdr-tag.or{background:var(--or-soft);color:var(--or-ink)}
.zdr-pt{display:flex;gap:10px;align-items:flex-start;background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:11px 12px;width:100%;text-align:left;color:var(--ink)}
.zdr-pt .no{width:28px;height:28px;border-radius:50%;background:var(--bg);font-size:13px;font-weight:800;display:grid;place-items:center;flex:none}
.zdr-pt.next{border:2px solid var(--or)}.zdr-pt.next .no{background:var(--or);color:#1B1B1B}.zdr-pt.done{opacity:.62}.zdr-pt.done .no{background:var(--ok-bg);color:var(--ok)}
.zdr-pt.und .no{background:var(--er-bg);color:var(--er)}.zdr-pt .ad{color:var(--mu);font-size:13px;line-height:1.3}
.zdr-kv{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:4px 14px}.zdr-kv div{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px dashed var(--bd);font-size:15px}
.zdr-kv div:last-child{border:0}.zdr-kv span{color:var(--mu)}.zdr-kv b.ok{color:var(--ok)}.zdr-kv b.er{color:var(--er)}
.zdr-inv{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 0;border-bottom:1px dashed var(--bd)}.zdr-inv:last-child{border:0}
.zdr-inv .mono{font-size:13px}.zdr-seg{display:flex;gap:6px}.zdr-seg button{flex:1;height:46px;border-radius:12px;border:1px solid var(--bd);background:var(--card);font-weight:700;font-size:15px;color:var(--ink)}
.zdr-seg button.on{background:var(--or-soft);border-color:var(--or);color:var(--or-ink)}.zdr-amt{height:54px;font-size:22px;font-weight:800}
.zdr-act{display:flex;flex-direction:column;gap:10px;margin-top:4px}.zdr-act .btn{width:100%;height:52px;font-size:17px}.zdr-act .btn.huge{height:64px;font-size:20px}
.zdr-two{display:flex;gap:8px}.zdr-two .btn{flex:1}
.zdr-ph{display:flex;gap:8px;overflow-x:auto}.zdr-ph img{width:84px;height:112px;object-fit:cover;object-position:top;border-radius:10px;border:1px solid var(--bd);cursor:pointer;flex:none}
.zdr-iss{background:var(--card);border:1px solid #F3C6A2;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:8px}
.zdr-iss .mono b{color:var(--er)}.zdr-spin{width:44px;height:44px;border-radius:50%;border:4px solid var(--or-soft);border-top-color:var(--or);animation:zdrs 1s linear infinite;margin:20px auto 6px}
@keyframes zdrs{to{transform:rotate(360deg)}}.zdr-q{font-size:12px;color:var(--wa)}
.zdr-mt{display:flex;gap:8px}.zdr-mt .btn{flex:1;height:40px}.zdr-map{position:relative;z-index:0;border-radius:14px;border:1px solid var(--bd);overflow:hidden;background:var(--card)}
.zdr-scan{position:relative;border-radius:14px;overflow:hidden;background:#000;aspect-ratio:4/3}.zdr-scan video{width:100%;height:100%;object-fit:cover;display:block}
.zdr-vf{position:absolute;inset:32% 6%;border:3px solid var(--or);border-radius:12px;box-shadow:0 0 0 9999px rgba(0,0,0,.3);pointer-events:none}
.zdr-res{border-radius:16px;padding:16px;font-size:20px;font-weight:800;text-align:center;line-height:1.25}.zdr-res small{display:block;font-size:14px;font-weight:600;margin-top:4px}
.zdr-res.ok{background:var(--ok-bg);color:var(--ok)}.zdr-res.er{background:#D92D20;color:#fff}.zdr-res.wa{background:var(--wa-bg);color:var(--wa)}.zdr-res.mu{background:var(--bg);color:var(--mu);font-size:16px}
.zdr-li{display:flex;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px dashed var(--bd);font-size:14px}.zdr-li:last-child{border:0}.zdr-li b.ok{color:var(--ok)}.zdr-li b.er{color:var(--er)}
.zdr-mk{width:26px;height:26px;border-radius:50%;border:2px solid #fff;display:grid;place-items:center;font:800 12px "Golos Text",sans-serif;color:#1B1B1B;box-shadow:0 1px 4px rgba(0,0,0,.35)}`;
  document.head.appendChild(css);

  const CAM = '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  let S = null, ROOT = null, data = null, stopped = false;
  const roles = () => ls.get('zdr-roles', []);
  const isDriver = () => roles().includes('driver');
  const hasTab = () => roles().some(r => r === 'driver' || r === 'storekeeper');
  const label = () => (isDriver() ? t('trips') : t('talons'));
  const c = (a, b) => call(S.token, a, b);
  function onErr(e) {
    if (e && e.status === 401) { stopped = true; return; }
    UI.toast(e && e.message ? e.message : t('net'));
  }

  // ─────────── фото талону ───────────
  async function shrink(file) {                       // довга сторона до 2400 px — щоб цифри в таблиці читались
    try {
      const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
      const k = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
      const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
      cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
      const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.86));
      return blob ? new File([blob], 'talon.jpg', { type: 'image/jpeg' }) : file;
    } catch (e) { return file; }
  }
  const toData = f => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(f); });
  const fromData = async d => { const b = await (await fetch(d)).blob(); return new File([b], 'talon.jpg', { type: 'image/jpeg' }); };
  function pickPhoto() {
    return new Promise(res => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.capture = 'environment'; inp.style.display = 'none';
      inp.onchange = () => { const f = inp.files && inp.files[0]; inp.remove(); res(f || null); };
      document.body.appendChild(inp); inp.click();
    });
  }
  async function uploadOne(file, onp) {
    const cfg = await ZAMedia.cfg((a, b) => c(a, b));
    if (!cfg || !cfg.on) throw new Error(ZAMedia.t('off'));
    const r = await ZAMedia.upload(file, cfg, 'image', onp);
    const m = await c('media_register', { public_id: r.public_id, resource_type: r.resource_type, format: r.format, bytes: r.bytes, width: r.width, height: r.height, secure_url: r.secure_url });
    return m.media.id;
  }
  async function recognize(id) {
    let r;
    try {
      r = await fetch(API + '/talon', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + S.token }, body: JSON.stringify({ id }) });
    } catch (e) { throw Object.assign(new Error(t('net')), { net: true }); }
    let j = null; try { j = await r.json(); } catch (e) {}
    if (!j) throw Object.assign(new Error(t('net')), { net: true, status: r.status });
    if (!j.success) throw Object.assign(new Error(j.error || t('net')), { status: r.status });
    return (j.data && j.data.talon) || null;
  }
  // черга фото талонів без інтернету: { cid, add_to, pages: [dataURL] }
  const tq = () => ls.get('zdr-tq', []);
  async function flushTalons() {
    const q = tq(); if (!q.length || !navigator.onLine) return;
    const rest = [];
    for (const it of q) {
      try { await sendTalon(it, null); } catch (e) { if (e.status === 401) { stopped = true; return; } rest.push(it); }
    }
    ls.set('zdr-tq', rest);
  }
  async function sendTalon(it, view) {
    const ids = [];
    for (let i = 0; i < it.pages.length; i++) {
      if (view) view(t('uploading') + (it.pages.length > 1 ? ` ${i + 1}/${it.pages.length}` : ''));
      ids.push(await uploadOne(await fromData(it.pages[i])));
    }
    let tal = it.add_to ? (await c('drv_talon_page', { id: it.add_to, media_ids: ids })).talon : (await c('drv_talon_new', { client_id: it.cid, media_ids: ids })).talon;
    if (view) view(t('reading'), t('reading_p'));
    try { tal = (await recognize(tal.id)) || tal; } catch (e) { if (e.status === 401) throw e; }
    return tal;
  }
  async function shoot(addTo) {
    const f = await pickPhoto(); if (!f) return;
    vibe(30);
    const pg = page(t('shoot'), `<div class="zdr-spin"></div><p class="zc-h" data-h>${esc(t('uploading'))}</p><p class="zc-mu" style="text-align:center" data-p></p>`);
    const view = (h, p) => { pg.querySelector('[data-h]').textContent = h; pg.querySelector('[data-p]').textContent = p || ''; };
    const item = { cid: uid(), add_to: addTo || null, pages: [await toData(await shrink(f))] };
    try {
      const tal = await sendTalon(item, view);
      pg.remove(); openTalon(tal); refresh();
    } catch (e) {
      if (e.status === 401) { pg.remove(); stopped = true; return; }
      if (e.net || !navigator.onLine) {
        const q = tq(); q.push(item);
        if (!ls.set('zdr-tq', q)) { view(t('net')); return; }
        view(t('queued'));
      } else { pg.remove(); UI.toast(e.message); }
    }
  }

  // ─────────── картка талону ───────────
  const stTag = s => `<span class="zdr-tag ${s === 'done' ? 'ok' : s === 'check' ? 'wa' : s === 'fail' ? 'er' : ''}">${esc(t('st_' + s))}</span>`;
  function openTalon(tal) {
    if (!tal) return;
    const h = tal.head || {}, ch = tal.checks || {}, iss = ch.issues || [];
    const chkRow = k => { const x = (ch.list || []).find(z => z.key === k); return x ? `<div><span>${t(k)}</span><b class="${x.ok ? 'ok' : 'er'}">${esc(x.v)}</b></div>` : ''; };
    const photos = `<div class="zdr-ph">${(tal.photos || []).map((p, i) => `<img src="${esc(p.thumb)}" data-ph="${i}" alt="">`).join('')}</div>`;
    let body = `<div class="zdr-row"><div><b style="font-size:18px">№ ${esc(h.no || '—')}</b><div class="zdr-mu">${esc([h.route, h.time, h.date].filter(Boolean).join(' · '))}</div></div>${stTag(tal.status)}</div>${photos}`;
    if (tal.status === 'reading' || tal.status === 'new') body += `<div class="zdr-spin"></div><p class="zc-mu" style="text-align:center">${esc(t('reading_p'))}</p>`;
    if (tal.status === 'fail') {
      body += `<div class="zc-err"><b>${esc(t('fail_h'))}</b><br>${esc(ch.has_total === false ? t('no_total') : t('fail_p'))}</div>
        <div class="zdr-act"><button class="zdr-big sm2" type="button" data-next>${CAM}${esc(ch.has_total === false ? t('shoot_next') : t('reshoot'))}</button>
        <button class="btn" type="button" data-cancel>${esc(t('cancel_t'))}</button></div>`;
    }
    if (tal.status === 'check' || tal.status === 'done') body += `<div class="zdr-kv">${chkRow('rows')}${chkRow('weight')}${chkRow('sheets')}${chkRow('sum')}${chkRow('places')}</div>`;
    if (tal.status === 'check') {
      const nd = iss.filter(x => x.kind === 'doc').length;
      if (nd > 1) body += `<div class="zdr-iss"><div>${esc(t('docs_h').replace('{n}', nd))}</div><button class="btn pri" type="button" data-keepall>${esc(t('keep_all'))}</button></div>`;
      body += iss.map((x, i) => {
        if (x.kind === 'doc') return `<div class="zdr-iss"><span class="zdr-tag wa">${esc((L() === 'ru' ? 'Строка ' : 'Рядок ') + x.n)}</span><b>${esc(x.client || '')}</b>
          <div class="mono">${esc(x.doc || '—')}</div><div class="zdr-mu">${esc(x.text)}${x.alt ? ' · ' + esc(x.alt) : ''}</div>
          ${x.suggest ? `<button class="btn pri" type="button" data-fix="${i}" data-v="${esc(x.suggest)}">${esc(t('fix_to'))} …${esc(String(x.suggest).slice(-7))}</button>` : ''}
          ${x.alt && x.alt !== x.suggest ? `<button class="btn" type="button" data-fix="${i}" data-v="${esc(x.alt)}">${esc(t('fix_to'))} …${esc(String(x.alt).slice(-7))}</button>` : ''}
          <div class="zdr-two"><button class="btn" type="button" data-keep="${i}">${esc(t('keep'))}</button><button class="btn" type="button" data-enter="${i}">${esc(t('enter'))}</button></div></div>`;
        if (x.kind === 'client') return `<div class="zdr-iss"><span class="zdr-tag wa">${esc((L() === 'ru' ? 'Строка ' : 'Рядок ') + x.n)}</span><div>${esc(x.text)}</div>
          <div class="mono">${esc(x.doc || '')}</div><div class="zdr-two"><button class="btn" type="button" data-keep="${i}">${esc(t('keep'))}</button><button class="btn" type="button" data-enter="${i}">${esc(t('enter'))}</button></div></div>`;
        if (x.kind === 'totals') return `<div class="zdr-iss"><div>${esc(x.text)}</div><button class="btn" type="button" data-accept>${esc(t('accept'))}</button>
          <button class="btn" type="button" data-next>${esc(t('reshoot'))}</button></div>`;
        if (x.kind === 'driver') return `<div class="zdr-iss"><div>${esc(x.text)}</div><button class="btn pri" type="button" data-drv>${esc(t('pick_driver'))}</button></div>`;
        return `<div class="zdr-iss">${esc(x.text || '')}</div>`;
      }).join('') + `<button class="btn" type="button" data-cancel>${esc(t('cancel_t'))}</button>`;
    }
    if (tal.status === 'done') {
      body += `<div class="zdr-card"><b style="color:var(--ok)">✓ ${esc(t('trip_ready'))}</b>${tal.driver ? `<div class="zdr-mu">${esc(t('driver'))}: ${esc(tal.driver.name || '')}</div>` : ''}
        ${(ch.warn || []).map(w => `<div class="zdr-q">${esc(w.text)}</div>`).join('')}</div>
        ${tal.trip_id && isDriver() && tal.driver && S.employee && tal.driver.id === S.employee.id ? `<div class="zdr-act"><button class="btn pri huge" type="button" data-trip>${esc(t('open_trip'))}</button></div>` : ''}
        ${tal.trip_id && roles().includes('storekeeper') ? `<div class="zdr-act"><button class="btn" type="button" data-bindt>${esc(t('bind'))}</button></div>` : ''}`;
    }
    body += `<p class="zc-mu">${esc(t('by'))}: ${esc((tal.by && tal.by.name) || '')} · ${esc(fdt(tal.created_at))}</p>`;
    const pg = page((L() === 'ru' ? 'Талон' : 'Талон') + ' № ' + (h.no || tal.id), body);
    pg.querySelectorAll('[data-ph]').forEach(im => im.onclick = () => ZAMedia.view({ type: 'image', view: tal.photos[+im.dataset.ph].view }));
    const fix = async (b) => { try { const r = await c('drv_talon_fix', Object.assign({ id: tal.id }, b)); pg.remove(); openTalon(r.talon); refresh(); } catch (e) { onErr(e); } };
    pg.querySelectorAll('[data-fix]').forEach(b => b.onclick = () => fix({ n: iss[+b.dataset.fix].n, what: 'fix', value: b.dataset.v }));
    pg.querySelectorAll('[data-keep]').forEach(b => b.onclick = () => fix({ n: iss[+b.dataset.keep].n, what: 'keep' }));
    pg.querySelectorAll('[data-enter]').forEach(b => b.onclick = () => { const v = prompt(t('enter_q'), iss[+b.dataset.enter].doc || 'ПТ00-'); if (v) fix({ n: iss[+b.dataset.enter].n, what: 'fix', value: v }); });
    const bt = pg.querySelector('[data-bindt]'); if (bt) bt.onclick = () => openBind(tal.trip_id);
    const ka = pg.querySelector('[data-keepall]'); if (ka) ka.onclick = () => fix({ what: 'keep_all' });
    const acc = pg.querySelector('[data-accept]'); if (acc) acc.onclick = () => fix({ n: 0, what: 'accept' });
    pg.querySelectorAll('[data-cancel]').forEach(b => b.onclick = () => { if (confirm(t('cancel_q'))) fix({ what: 'cancel' }); });
    pg.querySelectorAll('[data-next]').forEach(b => b.onclick = () => { pg.remove(); shoot(ch.has_total === false && tal.status === 'fail' ? tal.id : null); });
    const drv = pg.querySelector('[data-drv]'); if (drv) drv.onclick = async () => {
      try {
        const list = (await c('drv_drivers')).items || [];
        const sh = page(t('pick_driver'), `<div class="zc-list">${list.map(d => `<button class="zc-li" type="button" data-d="${d.id}">${esc(L() === 'ru' ? d.name_ru || d.name : d.name)}</button>`).join('')}</div>`, true);
        sh.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { sh.remove(); fix({ what: 'driver', value: +b.dataset.d }); });
      } catch (e) { onErr(e); }
    };
    const tr = pg.querySelector('[data-trip]'); if (tr) tr.onclick = () => { pg.remove(); openTrip(tal.trip_id); };
    if (tal.status === 'reading' || tal.status === 'new') {       // результат розпізнавання: один дозапит через 20 с, не постійно
      setTimeout(async () => { if (!document.body.contains(pg) || stopped) return; try { const r = await c('drv_talon_get', { id: tal.id }); pg.remove(); openTalon(r.talon); refresh(); } catch (e) { onErr(e); } }, 20000);
    }
  }

  // ─────────── карта (Leaflet підвантажується, коли вперше потрібна) ───────────
  // Leaflet бере собі глобальне ім’я L — після завантаження повертаємо його назад (noConflict) і тримаємо карту в LF
  let Lp = null, LF = null, mapObj = null;
  function loadL() {
    if (LF) return Promise.resolve(LF);
    if (Lp) return Lp;
    Lp = new Promise((res, rej) => {
      const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(css);
      const js = document.createElement('script'); js.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      js.onload = () => { LF = window.L && window.L.map ? window.L.noConflict() : null; LF ? res(LF) : rej(new Error('leaflet')); };
      js.onerror = () => { Lp = null; rej(new Error('leaflet')); };
      document.head.appendChild(js);
    });
    return Lp;
  }
  const mapSt = () => ls.get('zdr-map', { on: true, big: false });
  async function drawMap(box) {
    const el = box.querySelector('[data-mapbox]'); if (!el) return;
    if (mapObj) { mapObj.remove(); mapObj = null; }
    try { await loadL(); } catch (e) { el.innerHTML = `<p class="zc-mu" style="padding:14px">${esc(t('map_fail'))}</p>`; return; }
    if (!document.body.contains(el)) return;
    const pts = trip.points.filter(p => p.geo && p.geo.lat), nx = trip.points.find(p => !p.done);
    mapObj = LF.map(el, { zoomControl: false, attributionControl: true });
    LF.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, attribution: 'Tiles © Esri' }).addTo(mapObj);
    if (!pts.length) { mapObj.setView([49.99, 36.23], 11); LF.marker([49.99, 36.23], { opacity: 0 }).addTo(mapObj).bindTooltip(t('map_none'), { permanent: true, direction: 'center' }); return; }
    const ll = pts.map(p => [p.geo.lat, p.geo.lng]);
    pts.forEach(p => {
      const bg = p.done ? (p.undelivered ? 'var(--er)' : 'var(--ok)') : p === nx ? 'var(--or)' : '#fff';
      LF.marker([p.geo.lat, p.geo.lng], { zIndexOffset: p === nx ? 1000 : 0, icon: LF.divIcon({ className: '', iconSize: [26, 26], iconAnchor: [13, 13],
        html: `<div class="zdr-mk" style="background:${bg};color:${p.done ? '#fff' : '#1B1B1B'}">${p.ord}</div>` }) }).addTo(mapObj).on('click', () => openPoint(p.pid));
    });
    mapObj.fitBounds(ll, { padding: [28, 28], maxZoom: 15 });
    const rest = pts.filter(p => !p.done).map(p => [p.geo.lat, p.geo.lng]);
    if (rest.length > 1) {                          // решта маршруту дорогами; без зв’язку — пунктир
      const line = LF.polyline(rest, { color: '#EE7023', weight: 3, opacity: .55, dashArray: '6 6' }).addTo(mapObj);
      fetch('https://router.project-osrm.org/route/v1/driving/' + rest.map(x => x[1] + ',' + x[0]).join(';') + '?overview=full&geometries=geojson')
        .then(r => r.json()).then(j => { if (!mapObj || !j.routes || !j.routes[0]) return; line.remove(); LF.geoJSON(j.routes[0].geometry, { style: { color: '#EE7023', weight: 4, opacity: .85 } }).addTo(mapObj); })
        .catch(() => {});
    }
  }

  // ─────────── місця: прив’язка фото наклейок і сканування ───────────
  const fmtT = (k, o) => t(k).replace(/\{(\w+)\}/g, (_, x) => o[x]);
  const code = v => String(v || '').replace(/\D/g, '').replace(/^0+/, '');
  async function recognizeLabel(id) {
    let r;
    try { r = await fetch(API + '/label', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + S.token }, body: JSON.stringify({ id }) }); }
    catch (e) { throw new Error(t('net')); }
    let j = null; try { j = await r.json(); } catch (e) {}
    if (!j || !j.success) throw Object.assign(new Error((j && j.error) || t('net')), { status: r.status });
    return (j.data && j.data.label) || null;
  }
  // одне фото наклейок → прив’язка. Повертає результат розпізнавання або null
  async function shootLabels(tripId, onState) {
    const f = await pickPhoto(); if (!f) return null;
    if (!navigator.onLine) { UI.toast(t('net')); return null; }
    onState(t('uploading'));
    const id = await uploadOne(await shrink(f));
    const r = await c('drv_label_new', { trip_id: tripId, client_id: uid(), media_ids: [id] });
    onState(t('lbl_reading'));
    return await recognizeLabel(r.id);
  }
  // сторінка «Прив’язати місця» (водій з рейсу, комірник з талону)
  async function openBind(tripId) {
    let st = null, last = null, busy = '';
    try { st = await c('drv_places', { trip_id: tripId }); } catch (e) { onErr(e); return; }
    const pg = page(t('bind'), '<div data-b style="display:flex;flex-direction:column;gap:10px"></div>');
    const draw = () => {
      const by = {}; for (const x of st.places || []) if (x.n != null) by[x.n] = (by[x.n] || 0) + 1;
      pg.querySelector('[data-b]').innerHTML = `<p class="zc-mu" style="margin:0">${esc(t('bind_p'))}</p>
        <button class="zdr-big sm2" type="button" data-sh ${busy ? 'disabled' : ''}>${busy ? `<span class="zdr-spin" style="margin:0;width:30px;height:30px"></span><span>${esc(busy)}</span>` : CAM + `<span>${esc(t('shoot_lbl'))}</span>`}</button>
        ${last ? `<div class="zdr-kv"><b style="display:block;padding:8px 0 2px">${esc(t('lbl_last'))}</b>${last.error && !(last.items || []).length ? `<div><span>${esc(last.error)}</span></div>` : ''}
          ${(last.items || []).map(i => `<div class="zdr-li"><span><span class="mono">${i.code ? '…' + esc(String(i.code).slice(-7)) : '—'}</span> ${esc(i.client || i.doc || '')}</span>
            <b class="${i.ok ? 'ok' : 'er'}">${i.ok ? '✓' : esc(i.why === 'code' ? t('lbl_code') : t('lbl_foreign'))}</b></div>`).join('')}</div>` : ''}
        <div class="zdr-h"><b>${esc(t('places_h'))}</b><span>${st.bound} ${t('of')} ${st.total} ${esc(t('bound'))}</span></div>
        <div class="zdr-kv">${(st.invoices || []).map(i => { const b = by[i.n] || 0; return `<div class="zdr-li"><span>${esc(i.ord)}. ${esc(i.client || '')} <span class="mono">…${esc(String(i.inv || '').slice(-7))}</span></span>
          <b class="${b >= i.places ? 'ok' : ''}">${b} ${t('of')} ${i.places}</b></div>`; }).join('')}</div>`;
      const b = pg.querySelector('[data-sh]'); if (b) b.onclick = async () => {
        try { const r = await shootLabels(tripId, x => { busy = x; draw(); }); if (r) { last = r; st = Object.assign(st, r); vibe((r.items || []).some(i => !i.ok) ? [300, 100, 300] : 40); } }
        catch (e) { onErr(e); }
        busy = ''; draw();
        if (trip && trip.trip.id === tripId) { trip.places = st.places; trip.bound = st.bound; drawTrip(); }
      };
    };
    draw();
  }

  // сканер: ZXing-C++ (wasm) з ../shared/vendor/zxing — той самий, що в «Зеніт-Авто.фото»; файли свої, без CDN, після першого разу працює без мережі
  const ZX = '../shared/vendor/zxing/';
  let Zp = null;
  function loadZ() {
    if (window.Scanner && window.ZXingWASM && Zp) return Zp;
    if (Zp) return Zp;
    const add = src => new Promise((res, rej) => { const js = document.createElement('script'); js.src = src; js.onload = res; js.onerror = () => rej(new Error('scanner')); document.head.appendChild(js); });
    Zp = (window.ZXingWASM ? Promise.resolve() : add(ZX + 'zxing-reader.js')).then(() => window.Scanner ? null : add(ZX + 'scanner.js'))
      .then(() => Scanner.init(ZX + 'zxing_reader.wasm')).catch(e => { Zp = null; throw e; });
    return Zp;
  }
  // фото коду рідною камерою: без зменшення до 2400 — тонкі смуги довгого коду інакше зливаються
  async function readPhoto(file) {
    await loadZ();
    const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const k = Math.min(1, 4032 / Math.max(bmp.width, bmp.height));
    const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
    const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(bmp, 0, 0, cv.width, cv.height);
    return Scanner.readImageData(cx.getImageData(0, 0, cv.width, cv.height));
  }
  const scKey = id => 'zdr-sc-' + id;
  async function sendScans(id) {
    const q = ls.get(scKey(id), []); if (!q.length || !navigator.onLine) return;
    try { const r = await c('drv_scan', { trip_id: id, scans: q }); ls.set(scKey(id), ls.get(scKey(id), []).slice(q.length));
          if (trip && trip.trip.id === id) { trip.places = r.places; trip.bound = r.bound; applyScans(); } } catch (e) { onErr(e); }
  }
  function applyScans() {
    trip.places = trip.places || [];
    for (const e of ls.get(scKey(trip.trip.id), [])) {
      let x = trip.places.find(z => z.code === e.code); if (!x) { x = { code: e.code, n: null }; trip.places.push(x); }
      x.scanned_pid = e.pid; x.scanned_at = e.at;
    }
  }
  const ptOfN = n => trip.points.find(p => (p.invoices || []).some(i => i.n === n));
  function ptPlaces(p) {
    const ns = new Set((p.invoices || []).filter(i => i.kind !== 'return_req').map(i => i.n));
    const total = (p.invoices || []).filter(i => i.kind !== 'return_req').reduce((a, i) => a + (+i.places || 0), 0);
    const mine = (trip.places || []).filter(x => ns.has(x.n));
    return { total, ns, bound: mine.length, scanned: mine.filter(x => x.scanned_pid === p.pid).length };
  }
  // що це за місце для точки p
  function judge(p, raw) {
    const k = code(raw); const x = (trip.places || []).find(z => z.code === k), pp = ptPlaces(p);
    if (!k) return null;
    if (!x || (x.n == null && !x.doc)) return { k, cls: 'wa', h: t('scan_unknown'), unknown: true };
    if (x.n == null) return { k, cls: 'er', h: t('scan_not_trip'), sub: x.client || x.doc || '' };
    if (!pp.ns.has(x.n)) { const o = ptOfN(x.n); return { k, cls: 'er', h: t('scan_foreign'), sub: `${o ? o.client : x.client || ''}${o ? ' · ' + t('scan_pt') + ' ' + o.ord : ''}` }; }
    if (x.scanned_pid === p.pid) return { k, cls: 'ok', h: t('scan_dup'), sub: `${pp.scanned} ${t('of')} ${pp.total}`, dup: true };
    return { k, cls: 'ok', h: fmtT('scan_ok', { i: pp.scanned + 1, n: pp.total }), sub: p.client || '', good: true };
  }
  function scanPlaces(p) {
    let sc = null, unHw = null, last = '', lastAt = 0, alive = true, rt = null;
    const pg = page(t('scan'), `<div class="zdr-scan"><video playsinline muted autoplay></video><div class="zdr-vf"></div></div>
      <div class="zdr-res mu" data-res>${esc(t('cam_p2'))}</div>
      <div class="zdr-two"><button class="btn" type="button" data-torch hidden>${esc(t('torch'))}</button><button class="btn" type="button" data-zoom hidden>×2</button></div>
      <div class="zdr-two"><button class="btn" type="button" data-shot>${esc(t('shot_code'))}</button><button class="btn" type="button" data-type>${esc(t('type_code'))}</button></div>
      <div class="zdr-act"><button class="btn pri" type="button" data-done>${esc(t('done_btn'))}</button></div><div class="zdr-mu" style="text-align:center;font-size:11px" data-dbg></div>`);
    const res = pg.querySelector('[data-res]'), video = pg.querySelector('video');
    const show = (r) => {
      res.className = 'zdr-res ' + r.cls;
      res.innerHTML = `${esc(r.h)}${r.sub ? `<small>${esc(r.sub)}</small>` : ''}<small class="mono">…${esc(r.k.slice(-7))}</small>${r.unknown ? `<button class="btn" style="margin-top:10px;width:100%" type="button" data-ph>${esc(t('photo_lbl'))}</button>` : ''}`;
      const ph = res.querySelector('[data-ph]'); if (ph) ph.onclick = async () => {
        stop();
        try { const lb = await shootLabels(trip.trip.id, x => { res.className = 'zdr-res mu'; res.textContent = x; });
              if (lb) { trip.places = lb.places; trip.bound = lb.bound; applyScans(); } } catch (e) { onErr(e); }
        last = ''; onCode(r.k); start();
      };
    };
    function onCode(raw) {
      const r = judge(p, raw); if (!r) return;
      const now = Date.now(); if (r.k === last && now - lastAt < 2500) return; last = r.k; lastAt = now;
      if (r.good) {
        const q = ls.get(scKey(trip.trip.id), []); q.push({ code: r.k, pid: p.pid, at: new Date().toISOString() }); ls.set(scKey(trip.trip.id), q); applyScans();
        sendScans(trip.trip.id);
        const pp = ptPlaces(p); if (pp.scanned >= pp.total) { r.h = t('scan_all'); r.sub = `${pp.scanned} ${t('of')} ${pp.total} · ${p.client || ''}`; }
      }
      try { navigator.vibrate && navigator.vibrate(r.cls === 'er' ? [400, 120, 400, 120, 400] : r.cls === 'wa' ? [200, 100, 200] : 60); } catch (e) {}
      show(r);
    }
    // свій цикл камери: по черзі шукаємо код у рамці (повне розширення — для 30–40 см, де фокус різкий) і в усьому кадрі
    // код, який є в рейсі, — з першого прочитання; незнайомий — лише після двох однакових підряд
    const FMT = ['Code128', 'Code39', 'Code93', 'ITF', 'EAN13', 'EAN8', 'UPCA', 'Codabar'];
    const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
    let stream = null, track = null, pend = '', pendN = 0, tick = 0, nF = 0, t0 = 0, pause = 0;
    const dbg = pg.querySelector('[data-dbg]');
    const known = k => (trip.places || []).some(x => x.code === k);
    function stop() { clearTimeout(rt); sc = null; if (stream) { stream.getTracks().forEach(x => x.stop()); stream = null; } }
    async function loop() {
      if (!alive || !stream) return;
      const w = video.videoWidth, h = video.videoHeight;
      if (w && h && Date.now() > pause) {
        let sx = 0, sy = 0, sw = w, sh = h, k = Math.min(1, 1280 / Math.max(w, h));
        if (tick++ % 2 === 0) { sx = Math.round(w * 0.04); sw = w - 2 * sx; sy = Math.round(h * 0.28); sh = h - 2 * sy; k = 1; }   // рамка
        cv.width = Math.round(sw * k); cv.height = Math.round(sh * k);
        cx.drawImage(video, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
        try {
          const rs = (await ZXingWASM.readBarcodes(cx.getImageData(0, 0, cv.width, cv.height), { formats: FMT, tryHarder: true, maxNumberOfSymbols: 4 }))
            .filter(x => x.isValid && x.text);
          for (const x of rs) {
            const kk = code(x.text); if (!kk) continue;
            if (known(kk)) { onCode(x.text); pause = Date.now() + 700; pend = ''; break; }
            if (kk === pend) { if (++pendN >= 2) { onCode(x.text); pause = Date.now() + 700; pend = ''; } } else { pend = kk; pendN = 1; }
          }
        } catch (e) {}
        nF++; const now = performance.now(); if (now - t0 > 1500) { dbg.textContent = `${w}×${h} · ${(nF * 1000 / (now - t0)).toFixed(1)} к/с`; t0 = now; nF = 0; }
      }
      rt = setTimeout(loop, 30);
    }
    async function start() {
      if (!alive || stream) return;
      try { await loadZ(); } catch (e) { res.className = 'zdr-res wa'; res.textContent = t('net'); return; }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } });
      } catch (e) { stream = null; res.className = 'zdr-res wa'; res.textContent = t('cam_fail'); return; }
      if (!alive) { stop(); return; }
      video.srcObject = stream; try { await video.play(); } catch (e) {}
      track = stream.getVideoTracks()[0];
      const caps = track.getCapabilities ? track.getCapabilities() : {};
      try { if (caps.focusMode && caps.focusMode.includes('continuous')) await track.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }); } catch (e) {}
      const tb = pg.querySelector('[data-torch]'), zb = pg.querySelector('[data-zoom]'); let on = false, z = false;
      if (caps.torch) { tb.hidden = false; tb.onclick = () => { on = !on; track.applyConstraints({ advanced: [{ torch: on }] }).catch(() => {}); tb.classList.toggle('pri', on); }; }
      if (caps.zoom && caps.zoom.max >= 2) { zb.hidden = false; zb.onclick = () => { z = !z; track.applyConstraints({ advanced: [{ zoom: z ? 2 : 1 }] }).catch(() => {}); zb.textContent = z ? '×1' : '×2'; }; }
      t0 = performance.now(); loop();
    }
    pg.querySelector('[data-type]').onclick = () => { const v = prompt(t('type_q'), ''); if (v) { last = ''; onCode(v); } };
    pg.querySelector('[data-shot]').onclick = async () => {
      const f = await pickPhoto(); if (!f) return;
      res.className = 'zdr-res mu'; res.textContent = '…';
      try { const codes = await readPhoto(f); if (!codes.length) { res.className = 'zdr-res wa'; res.textContent = t('no_code'); return; }
            for (const x of codes) { last = ''; onCode(x.text); } }
      catch (e) { res.className = 'zdr-res wa'; res.textContent = t('no_code'); }
    };
    pg.querySelector('[data-done]').onclick = () => pg.remove();
    loadZ().then(() => { if (alive) unHw = Scanner.listenHardware(text => { last = ''; onCode(text); }); }).catch(() => {});   // сканер ТСД
    const watch = setInterval(() => { if (!document.body.contains(pg)) { alive = false; clearInterval(watch); stop(); if (unHw) unHw(); drawTrip(); refreshPoint(p.pid); } }, 400);
    start();
  }

  // ─────────── рейс ───────────
  const evKey = id => 'zdr-ev-' + id;
  let trip = null, tripPg = null;
  async function sendEvents(id) {
    const q = ls.get(evKey(id), []); if (!q.length || !navigator.onLine) return false;
    try {
      const r = await c('drv_events', { trip_id: id, events: q });
      const left = ls.get(evKey(id), []).filter(e => !(e.uid in (r.results || {})));
      ls.set(evKey(id), left);
      const bad = Object.values(r.results || {}).find(x => x && x.ok === false); if (bad) UI.toast(bad.error);
      if (trip && trip.trip.id === id) { const pl = trip.places, bd = trip.bound; trip = r; if (!trip.places) { trip.places = pl; trip.bound = bd; } applyLocal(); applyScans(); }
      return true;
    } catch (e) { onErr(e); return false; }
  }
  function applyLocal() {                         // події, що ще не дійшли до сервера, — показуємо одразу
    const q = ls.get(evKey(trip.trip.id), []);
    for (const e of q) {
      const p = trip.points.find(x => x.pid === e.pid);
      if (e.type === 'done' && p) { p.done = true; p.done_at = e.at; }
      if (e.type === 'undo' && p) { p.done = false; }
      if (e.type === 'pay' && p) p.pay = { form: e.form, amount: e.amount, comment: e.comment };
      if (e.type === 'undelivered' && p) { p.undelivered = !!e.on; if (e.on) p.pay = { form: 'none' }; }
      if (e.type === 'ret') for (const pp of trip.points) for (const i of pp.invoices || []) if (i.n === e.n) { i.ret_sum = +e.sum; i.ret_note = e.note; }
      if (e.type === 'close') trip.trip.status = 'closed';
    }
    trip._pending = q.length;
  }
  function push(evs) {
    const q = ls.get(evKey(trip.trip.id), []); const at = new Date().toISOString();
    for (const e of evs) q.push(Object.assign({ uid: uid(), at }, e));
    ls.set(evKey(trip.trip.id), q); applyLocal(); vibe(30);
    sendEvents(trip.trip.id).then(() => drawTrip());
  }
  async function openTrip(id) {
    try { trip = await c('drv_trip', { id }); } catch (e) { onErr(e); return; }
    applyLocal(); applyScans(); await sendEvents(id); sendScans(id);
    tripPg = page(trip.trip.code || t('trips'), '<div data-b style="display:flex;flex-direction:column;gap:10px"></div>');
    drawTrip();
  }
  const due = p => (p.invoices || []).filter(i => i.kind !== 'return_req').reduce((a, i) => a + (+i.sum || 0) - (+i.ret_sum || 0), 0);
  function drawTrip() {
    if (!tripPg || !document.body.contains(tripPg)) return;
    const box = tripPg.querySelector('[data-b]'), pts = trip.points, done = pts.filter(p => p.done).length, nx = pts.find(p => !p.done);
    const closed = trip.trip.status !== 'open';
    box.innerHTML = `<div class="zdr-row"><div><b>${esc(trip.trip.route || trip.trip.code)}</b><div class="zdr-mu">№ ${esc(trip.trip.no)} · ${done} ${t('of')} ${pts.length} ${t('done_n')}</div></div>
        <span class="zdr-tag ${closed ? 'ok' : 'or'}">${esc(closed ? t('status_closed') : t('status_open'))}</span></div>
      <div class="zdr-bar"><i style="width:${pts.length ? Math.round(done / pts.length * 100) : 0}%"></i></div>
      ${trip._pending ? `<div class="zdr-q">${trip._pending} ${esc(t('pending_ev'))}</div>` : ''}
      <div class="zdr-mt"><button class="btn" type="button" data-mapon>${esc(mapSt().on ? t('map_hide') : t('map'))}</button>${mapSt().on ? `<button class="btn" type="button" data-mapbig>${esc(mapSt().big ? t('map_small') : t('map_big'))}</button>` : ''}</div>
      ${!closed ? `<button class="btn" type="button" data-bind>${esc(t('bind'))} · ${trip.bound || 0} ${t('of')} ${(trip.points || []).reduce((a, p) => a + ptPlaces(p).total, 0)}</button>` : ''}
      ${mapSt().on ? `<div class="zdr-map" data-mapbox style="height:${mapSt().big ? '62vh' : '230px'}"></div>` : ''}
      ${pts.map(p => `<button class="zdr-pt ${p.done ? (p.undelivered ? 'done und' : 'done') : p === nx ? 'next' : ''}" type="button" data-p="${p.pid}">
          <span class="no">${p.done ? (p.undelivered ? '×' : '✓') : p.ord}</span><span style="flex:1"><b>${esc(p.client || '')}</b>
          <div class="ad">${esc(p.addr || '')}${p.invoices ? ' · ' + p.invoices.length + ' ' + (L() === 'ru' ? 'накл.' : 'накл.') : ''}</div>
          ${p.kind === 'pickup' ? `<span class="zdr-tag">${esc(t('pickup'))}</span>` : ''}${p.addr_src === 'history' ? `<span class="zdr-tag wa">${esc(t('src_history'))}</span>` : ''}${p.addr_src === 'none' ? `<span class="zdr-tag er">${esc(t('src_none'))}</span>` : ''}</span></button>`).join('')}
      <div class="zdr-act">${nx && !closed ? `<a class="btn pri" target="_blank" rel="noopener" href="${esc(navUrl(nx))}">${esc(t('route_nav'))}</a>` : ''}
        ${!closed ? `<button class="btn ${nx ? '' : 'pri huge'}" type="button" data-fin>${esc(t('finish'))}</button>` : `<div class="zc-mu" style="text-align:center">${esc(t('closed'))}</div>`}</div>`;
    box.querySelectorAll('[data-p]').forEach(b => b.onclick = () => openPoint(+b.dataset.p));
    const f = box.querySelector('[data-fin]'); if (f) f.onclick = finish;
    const bb = box.querySelector('[data-bind]'); if (bb) bb.onclick = () => openBind(trip.trip.id);
    box.querySelector('[data-mapon]').onclick = () => { const m = mapSt(); m.on = !m.on; ls.set('zdr-map', m); drawTrip(); };
    const mb = box.querySelector('[data-mapbig]'); if (mb) mb.onclick = () => { const m = mapSt(); m.big = !m.big; ls.set('zdr-map', m); drawTrip(); };
    if (mapSt().on) drawMap(box); else if (mapObj) { mapObj.remove(); mapObj = null; }
  }
  const navUrl = p => p.geo ? `https://www.google.com/maps/dir/?api=1&destination=${p.geo.lat},${p.geo.lng}` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.addr || p.client || '')}`;
  function openPoint(pid) {
    const p = trip.points.find(x => x.pid === pid); if (!p) return;
    const closed = trip.trip.status !== 'open', pk = p.kind === 'pickup';
    let form = (p.pay && p.pay.form) || 'cash';
    const sale = (p.invoices || []).filter(i => i.kind !== 'return_req'), pp = ptPlaces(p);
    const pg = page(p.client || '', `
      <div class="zdr-mu">${esc(p.addr || '')}${p.note ? '<br>' + esc(p.note) : ''}</div>
      ${p.addr_src === 'history' ? `<span class="zdr-tag wa">${esc(t('src_history'))}</span>` : ''}${p.addr_src === 'none' ? `<span class="zdr-tag er">${esc(t('src_none'))}</span>` : ''}
      <div class="zdr-kv"><b style="display:block;padding:8px 0 2px">${esc(t('inv'))}</b>${(p.invoices || []).map(i => `<div class="zdr-inv"><span><span class="mono">…${esc(String(i.inv || '').slice(-7))}</span>
          <div class="zdr-mu">${i.kind === 'return_req' ? esc(t('pickup')) : money(i.sum) + ' грн'} · ${i.places} ${L() === 'ru' ? 'мест' : 'місць'}${+i.ret_sum ? ` · <b style="color:var(--wa)">${esc(t('ret'))} ${money(i.ret_sum)}</b>` : ''}</div></span>
          ${!closed && !p.done && i.kind !== 'return_req' ? `<button class="btn sm" type="button" data-ret="${i.n}">${esc(t('ret'))}</button>` : ''}</div>`).join('')}</div>
      ${pk || !pp.total ? '' : `<div class="zdr-kv"><div><span>${esc(t('places_h'))}</span><b class="${pp.scanned >= pp.total ? 'ok' : pp.scanned ? '' : 'er'}">${pp.scanned} ${t('of')} ${pp.total} ${esc(t('scanned'))}</b></div></div>
        ${!trip.bound ? `<div class="zdr-q">${esc(t('no_bind'))}</div>` : ''}
        ${!closed && !p.done ? `<button class="btn ${pp.scanned < pp.total ? 'pri huge' : ''}" type="button" data-scan>${esc(t('scan'))}</button>` : ''}`}
      ${pk ? '' : `<div class="zdr-kv"><div><span>${esc(t('due'))}</span><b data-due>${money(due(p))}</b></div></div>
      <div class="zdr-seg" data-seg>${['cash', 'bank', 'none'].map(f => `<button type="button" data-f="${f}" class="${form === f ? 'on' : ''}">${esc(t(f))}</button>`).join('')}</div>
      <input class="in zdr-amt" data-amt inputmode="decimal" placeholder="${esc(t('amount'))}" value="${p.pay && p.pay.amount != null ? esc(p.pay.amount) : due(p).toFixed(2)}" ${form !== 'cash' ? 'style="display:none"' : ''}>`}
      <div class="zdr-act">${closed ? '' : p.done ? `<button class="btn" type="button" data-undo>${esc(t('undo'))}</button>`
        : `<button class="btn pri huge" type="button" data-ok>${esc(pk ? t('picked') : t('delivered'))}</button>${pk ? '' : `<button class="btn" type="button" data-und>${esc(t('undelivered'))}</button>`}`}</div>`);
    const seg = pg.querySelector('[data-seg]'), amt = pg.querySelector('[data-amt]');
    if (seg) seg.onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; form = b.dataset.f; seg.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); amt.style.display = form === 'cash' ? '' : 'none'; };
    pg.querySelectorAll('[data-ret]').forEach(b => b.onclick = () => {
      const i = sale.find(x => x.n === +b.dataset.ret); const v = prompt(t('ret_q') + ' (≤ ' + money(i.sum) + ')', i.ret_sum ? i.ret_sum : ''); if (v == null) return;
      const note = prompt(t('ret_note'), i.ret_note || '') || '';
      push([{ type: 'ret', n: i.n, sum: String(v).replace(',', '.'), note }]); pg.remove(); openPoint(pid);
    });
    const scb = pg.querySelector('[data-scan]'); if (scb) scb.onclick = () => scanPlaces(p);
    pg.dataset.pt = pid;
    const ok = pg.querySelector('[data-ok]'); if (ok) ok.onclick = () => {
      const q2 = ptPlaces(p); if (!pk && trip.bound && q2.scanned < q2.total && !confirm(fmtT('not_scanned_q', { a: q2.scanned, b: q2.total }))) return;
      const ev = pk ? [] : [{ type: 'pay', pid, form, amount: form === 'cash' ? String(amt.value || '0').replace(',', '.') : null }];
      push(ev.concat([{ type: 'done', pid }])); pg.remove();
    };
    const und = pg.querySelector('[data-und]'); if (und) und.onclick = () => { const why = prompt(t('und_q'), ''); if (why == null) return; push([{ type: 'undelivered', pid, on: true, comment: why }, { type: 'done', pid }]); pg.remove(); };
    const undo = pg.querySelector('[data-undo]'); if (undo) undo.onclick = () => { push((p.undelivered ? [{ type: 'undelivered', pid, on: false }] : []).concat([{ type: 'undo', pid }])); pg.remove(); };
  }
  function refreshPoint(pid) { const o = document.querySelector('[data-pt="' + pid + '"]'); if (o) { o.remove(); openPoint(pid); } }
  function finish() {
    const pts = trip.points; if (pts.some(p => !p.done)) { UI.toast(t('not_all')); return; }
    let cash = 0, bank = 0, ret = 0, und = 0;
    for (const p of pts) { if (p.pay && p.pay.form === 'cash') cash += +p.pay.amount || 0; if (p.pay && p.pay.form === 'bank') bank += due(p); if (p.undelivered) und++;
      for (const i of p.invoices || []) ret += +i.ret_sum || 0; }
    const pg = page(t('fin_h'), `<div class="zdr-kv"><div><span>${esc(t('delivered'))}</span><b>${pts.length - und} ${t('of')} ${pts.length}</b></div>
        <div><span>${esc(t('undelivered'))}</span><b class="${und ? 'er' : ''}">${und}</b></div><div><span>${esc(t('cash'))}</span><b>${money(cash)}</b></div>
        <div><span>${esc(t('bank'))}</span><b>${money(bank)}</b></div><div><span>${esc(t('ret'))}</span><b>${money(ret)}</b></div></div>
      <p class="zc-mu">${esc(t('fin_p'))}</p><div class="zdr-act"><button class="btn pri huge" type="button" data-go>${esc(t('finish'))}</button></div>`);
    pg.querySelector('[data-go]').onclick = () => { if (!confirm(t('finish_q'))) return; push([{ type: 'close' }]); pg.remove(); };
  }

  // ─────────── вкладка ───────────
  async function refresh() {
    if (stopped || !ROOT || !document.body.contains(ROOT)) return;
    try { data = await c('drv_today'); if (data.roles) ls.set('zdr-roles', data.roles); } catch (e) { onErr(e); }
    draw();
  }
  function draw() {
    if (!ROOT) return;
    const trips = (data && data.trips) || [], tals = (data && data.talons) || [], q = tq();
    ROOT.innerHTML = `<h2 class="t">${esc(label())}</h2>
      <button class="zdr-big" type="button" data-shoot>${CAM}<span>${esc(t('shoot'))}</span></button>
      ${q.length ? `<div class="zdr-q">${q.length} × ${esc(t('queued'))}</div>` : ''}
      ${isDriver() ? `<div class="zdr-h"><b>${esc(t('trips'))}</b><span>${esc(t('today'))}</span></div>
        ${trips.length ? trips.map(x => { const s = x.sum || {}; const pc = s.points ? Math.round(s.done / s.points * 100) : 0; return `<button class="zdr-card ${x.status === 'open' ? 'on' : ''}" type="button" data-trip="${x.id}">
          <div class="zdr-row"><b>${esc(x.route || x.code)}</b><span class="zdr-tag ${x.status === 'open' ? 'or' : 'ok'}">${esc(x.status === 'open' ? t('status_open') : t('status_closed'))}</span></div>
          <div class="zdr-mu">№ ${esc(x.no)} · ${s.done || 0} ${t('of')} ${s.points || 0} ${t('done_n')}</div><div class="zdr-bar"><i style="width:${pc}%"></i></div></button>`; }).join('')
          : `<p class="zc-mu">${esc(t('no_trips'))}</p>`}` : ''}
      <div class="zdr-h"><b>${esc(t('talons'))}</b><span>${esc(t('today'))}</span></div>
      ${tals.length ? tals.map((x, i) => `<button class="zdr-card" type="button" data-tal="${i}"><div class="zdr-row"><b>№ ${esc((x.head && x.head.no) || '…')}</b>${stTag(x.status)}</div>
          <div class="zdr-mu">${esc([(x.head || {}).route, (x.head || {}).time, x.driver && x.driver.name].filter(Boolean).join(' · ') || fdt(x.created_at))}</div></button>`).join('')
        : `<p class="zc-mu">${esc(t('no_talons'))}</p>`}`;
    ROOT.querySelector('[data-shoot]').onclick = () => shoot(null);
    ROOT.querySelectorAll('[data-trip]').forEach(b => b.onclick = () => openTrip(+b.dataset.trip));
    ROOT.querySelectorAll('[data-tal]').forEach(b => b.onclick = () => openTalon(tals[+b.dataset.tal]));
  }
  function view(box, s) {
    S = s; ROOT = box; stopped = false; draw();
    flushTalons().then(refresh);
    for (const k of Object.keys(localStorage)) if (k.startsWith('zdr-ev-')) sendEvents(+k.slice(7));
  }
  // хто я: ролі водія/комірника (один запит після входу). Повертає true, якщо набір вкладок змінився
  async function check(s) {
    S = s;
    try { const r = await c('drv_me'); const was = hasTab(); ls.set('zdr-roles', r.roles || []); return was !== hasTab(); }
    catch (e) { if (e && e.status === 401) stopped = true; return false; }
  }
  window.addEventListener('online', () => { if (!S || stopped) return; flushTalons().then(refresh); for (const k of Object.keys(localStorage)) if (k.startsWith('zdr-ev-')) sendEvents(+k.slice(7)); });
  Object.assign(window.ZACRM, { driverView: view, driverLabel: label, driverCheck: check, isDriverTab: hasTab });
})();
