// Зеніт-Авто · Водій і склад у застосунку працівника · v1.0.9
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
      load_h: 'Погрузка', load_btn: 'Перевірити погрузку', loaded: 'Завантажено', load_left: 'Спершу — чого ще немає в машині', ld_dup: 'Уже завантажено', shot: 'Сфотографувати місце', shot_p: 'Наклейка цілком у кадрі. Можна 2–3 місця одним фото.', no_code: 'Штрих-код не знайдено — зніміть наклейку ближче й рівніше', no_inv: 'Не прочитано номер накладної — зніміть наклейку ближче', handed: 'здано', reading_ph: 'Читаю наклейку…', mixed: 'У кадрі є чуже місце — зніміть свої місця окремо', places_h: 'Місця', bind: 'Прив’язати місця', bind_p: 'Сфотографуйте наклейки на місцях — по 3–5 на одному фото, щоб цифри під штрих-кодом було видно. Так програма дізнається, яке місце до якої накладної.',
      shoot_lbl: 'Сфотографувати наклейки', bound: 'прив’язано', lbl_reading: 'Читаю наклейки…', lbl_foreign: 'НЕ з цього рейсу — не вантажте!', lbl_code: 'цифри не прочитано — зніміть ближче',
      lbl_last: 'Останнє фото', scan: 'Сканувати місця', scanned: 'відскановано', scan_ok: 'Місце {i} з {n}', scan_foreign: 'ЧУЖЕ! Це місце клієнта', scan_pt: 'точка', scan_not_trip: 'ЧУЖЕ! Місце не з цього рейсу',
      scan_unknown: 'Невідоме місце. Сфотографуйте наклейку', scan_dup: 'Уже здано', scan_all: 'Усі місця здано', type_code: 'Ввести цифри', type_q: 'Цифри під штрих-кодом',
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
      load_h: 'Погрузка', load_btn: 'Проверить погрузку', loaded: 'Загружено', load_left: 'Сначала — чего ещё нет в машине', ld_dup: 'Уже загружено', shot: 'Сфотографировать место', shot_p: 'Наклейка целиком в кадре. Можно 2–3 места одним фото.', no_code: 'Штрих-код не найден — снимите наклейку ближе и ровнее', no_inv: 'Не прочитан номер накладной — снимите наклейку ближе', handed: 'сдано', reading_ph: 'Читаю наклейку…', mixed: 'В кадре есть чужое место — снимите свои места отдельно', places_h: 'Места', bind: 'Привязать места', bind_p: 'Сфотографируйте наклейки на местах — по 3–5 на одном фото, чтобы цифры под штрих-кодом было видно. Так программа узнает, какое место к какой накладной.',
      shoot_lbl: 'Сфотографировать наклейки', bound: 'привязано', lbl_reading: 'Читаю наклейки…', lbl_foreign: 'НЕ из этого рейса — не грузите!', lbl_code: 'цифры не прочитаны — снимите ближе',
      lbl_last: 'Последнее фото', scan: 'Сканировать места', scanned: 'отсканировано', scan_ok: 'Место {i} из {n}', scan_foreign: 'ЧУЖОЕ! Это место клиента', scan_pt: 'точка', scan_not_trip: 'ЧУЖОЕ! Место не из этого рейса',
      scan_unknown: 'Неизвестное место. Сфотографируйте наклейку', scan_dup: 'Уже сдано', scan_all: 'Все места сданы', type_code: 'Ввести цифры', type_q: 'Цифры под штрих-кодом',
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
.zdr-li{display:flex;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px dashed var(--bd);font-size:14px}.zdr-li:last-child{border:0}.zdr-li b{white-space:nowrap}.zdr-li b.ok{color:var(--ok)}.zdr-li b.er{color:var(--er)}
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
        ${tal.trip_id && roles().includes('storekeeper') ? `<div class="zdr-act"><button class="btn pri huge" type="button" data-loadt>${esc(t('load_btn'))}</button></div>` : ''}`;
    }
    body += `<p class="zc-mu">${esc(t('by'))}: ${esc((tal.by && tal.by.name) || '')} · ${esc(fdt(tal.created_at))}</p>`;
    const pg = page((L() === 'ru' ? 'Талон' : 'Талон') + ' № ' + (h.no || tal.id), body);
    pg.querySelectorAll('[data-ph]').forEach(im => im.onclick = () => ZAMedia.view({ type: 'image', view: tal.photos[+im.dataset.ph].view }));
    const fix = async (b) => { try { const r = await c('drv_talon_fix', Object.assign({ id: tal.id }, b)); pg.remove(); openTalon(r.talon); refresh(); } catch (e) { onErr(e); } };
    pg.querySelectorAll('[data-fix]').forEach(b => b.onclick = () => fix({ n: iss[+b.dataset.fix].n, what: 'fix', value: b.dataset.v }));
    pg.querySelectorAll('[data-keep]').forEach(b => b.onclick = () => fix({ n: iss[+b.dataset.keep].n, what: 'keep' }));
    pg.querySelectorAll('[data-enter]').forEach(b => b.onclick = () => { const v = prompt(t('enter_q'), iss[+b.dataset.enter].doc || 'ПТ00-'); if (v) fix({ n: iss[+b.dataset.enter].n, what: 'fix', value: v }); });
    const lt = pg.querySelector('[data-loadt]'); if (lt) lt.onclick = () => openLoad(tal.trip_id);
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
  const code = v => /^n\d+-\d+$/.test(String(v)) ? String(v) : String(v || '').replace(/\D/g, '').replace(/^0+/, '');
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
  // штрих-коди з фото: повне розширення (тонкі смуги), спершу в кольорі, потім у сірому з контрастом — кольоровий пакет за наклейкою заважає
  async function photoBitmap(file) { return createImageBitmap(file, { imageOrientation: 'from-image' }); }
  function drawImg(bmp, max, deg, filter) {
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height)), cv = document.createElement('canvas');
    cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
    const cx = cv.getContext('2d', { willReadFrequently: true });
    if (deg) { cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); }
    if (filter) cx.filter = filter;
    cx.translate(cv.width / 2, cv.height / 2); if (deg) cx.rotate(deg * Math.PI / 180);
    cx.drawImage(bmp, -cv.width / 2, -cv.height / 2, cv.width, cv.height);
    return cv;
  }
  async function readCodes(bmp) {
    await loadZ();
    const got = new Set();
    for (const f of ['', 'grayscale(1) contrast(1.6)']) {
      const cv = drawImg(bmp, 4032, 0, f);
      const rs = await ZXingWASM.readBarcodes(cv.getContext('2d').getImageData(0, 0, cv.width, cv.height),
        { formats: ['Code128', 'Code39', 'ITF', 'EAN13', 'Codabar'], tryHarder: true, maxNumberOfSymbols: 6 });
      for (const x of rs) if (x.isValid && code(x.text)) got.add(code(x.text));
      if (got.size) break;
    }
    return [...got];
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
    if (!x || (x.n == null && !x.doc)) return { k, cls: 'wa', h: t('no_inv') };
    if (x.n == null) return { k, cls: 'er', h: t('scan_not_trip'), sub: x.client || x.doc || '' };
    if (!pp.ns.has(x.n)) { const o = ptOfN(x.n); return { k, cls: 'er', h: t('scan_foreign'), sub: `${o ? o.client : x.client || ''}${o ? ' · ' + t('scan_pt') + ' ' + o.ord : ''}` }; }
    if (x.scanned_pid === p.pid) return { k, cls: 'ok', h: t('scan_dup'), sub: `${pp.scanned} ${t('of')} ${pp.total}`, dup: true };
    return { k, cls: 'ok', h: fmtT('scan_ok', { i: pp.scanned + 1, n: pp.total }), sub: p.client || '', good: true };
  }
  // ─────────── фото місця: штрих-код і номер накладної читає сам телефон (без інтернету й без ІІ) ───────────
  const OCR = '../shared/vendor/ocr/';
  let Op = null;
  function ocrWorker() {
    if (Op) return Op;
    const add = src => new Promise((res, rej) => { const js = document.createElement('script'); js.src = src; js.onload = res; js.onerror = () => rej(new Error('ocr')); document.head.appendChild(js); });
    Op = (window.Tesseract ? Promise.resolve() : add(OCR + 'tesseract.min.js'))
      .then(() => Tesseract.createWorker('eng', 1, { workerPath: OCR + 'worker.min.js', corePath: OCR, langPath: OCR, gzip: true }))
      .then(async w => { await w.setParameters({ tessedit_char_whitelist: '0123456789-.' }); return w; })
      .catch(e => { Op = null; throw e; });
    return Op;
  }
  const digits = v => String(v || '').replace(/\D/g, '');
  // які накладні рейсу є в тексті фото: шукаємо хвіст номера (від 7 цифр), найдовший збіг
  // накладні рейсу для пошуку: [{ n, inv, p? }]
  const tripInvs = () => { const o = []; for (const p of trip.points) for (const i of p.invoices || []) if (i.kind !== 'return_req') o.push({ n: i.n, inv: i.inv, p }); return o; };
  // які накладні зі списку є в тексті фото: шукаємо хвіст номера (від 9 цифр), найдовший збіг
  function invInText(txt, list) {
    const d = txt.replace(/[^\d\n]/g, '').replace(/\n+/g, ' '), out = [];
    for (const i of list) {
      const s = digits(i.inv); let best = 0;
      for (let L = Math.min(15, s.length); L >= 9; L--) if (d.includes(s.slice(-L))) { best = L; break; }
      if (best) out.push(Object.assign({}, i, { len: best }));
    }
    return out;
  }
  // номер накладної, якої немає в списку (відрізняється від усіх щонайменше двома цифрами з останніх 7) — це чуже місце
  function foreignInText(txt, list) {
    const d = txt.replace(/[^\d\n]/g, '').replace(/\n+/g, ' ');
    const tails = list.map(i => digits(i.inv).slice(-7));
    for (const m of d.matchAll(/10{5,}(\d{7})/g)) {
      const x = m[1];
      if (tails.every(tl => [...tl].filter((ch, k) => ch !== x[k]).length >= 2)) return x;
    }
    return null;
  }
  // номер накладної з наклейки: читаємо текст; якщо не знайдено — повертаємо фото (наклейка на пакеті часто під кутом)
  async function readInv(bmp, onState, list) {
    const w = await ocrWorker();
    const ang = [0, -8, 8, -14, 14]; let foreign = null;
    for (let a = 0; a < ang.length; a++) {
      onState(t('reading_ph') + (a ? ` (${a + 1}/${ang.length})` : ''));
      const cv = drawImg(bmp, 2200, ang[a], 'grayscale(1) contrast(1.8)');
      const tx = ((await w.recognize(cv)).data.text || '').replace(/[OoОо]/g, '0');
      const f = invInText(tx, list);
      if (f.length) return { found: f, foreign: null };
      foreign = foreign || foreignInText(tx, list);
    }
    return { found: [], foreign };
  }
  function markScan(p, k, n) {
    const q = ls.get(scKey(trip.trip.id), []); q.push({ code: k, pid: p.pid, n: n || null, at: new Date().toISOString() }); ls.set(scKey(trip.trip.id), q);
    applyScans(); sendScans(trip.trip.id);
  }
  const inv = n => { for (const p of trip.points) for (const i of p.invoices || []) if (i.n === n) return i; return null; };
  // фото → результат для точки p: [{ cls, h, sub, k }]
  async function photoPlace(p, file, onState) {
    const bmp = await photoBitmap(file);
    onState(t('reading_ph'));
    const codes = await readCodes(bmp);
    const unknown = codes.filter(k => { const x = (trip.places || []).find(z => z.code === k); return !x || x.n == null; });
    if (!codes.length || unknown.length) {                       // місце не відоме або штрих-код не прочитано — номер накладної з тексту
      let found = [], fr = null; try { const r = await readInv(bmp, onState, tripInvs()); found = r.found; fr = r.foreign; } catch (e) {}
      if (!found.length && fr) return [{ cls: 'er', h: t('scan_not_trip'), sub: '…' + fr, k: unknown[0] || '' }];
      const mine = found.filter(f => f.p === p), other = found.filter(f => f.p !== p);
      if (other.length) {                                        // у кадрі накладна іншої точки — нічого не відмічаємо
        const o = other.sort((a, b) => b.len - a.len)[0].p;
        return [{ cls: 'er', h: t('scan_foreign'), sub: `${o.client || ''} · ${t('scan_pt')} ${o.ord}`, k: unknown[0] || '' }].concat(mine.length ? [{ cls: 'wa', h: t('mixed'), k: '' }] : []);
      }
      if (!mine.length) return [{ cls: 'wa', h: codes.length ? t('no_inv') : t('no_code'), k: unknown[0] || '' }];
      const n = mine.sort((a, b) => b.len - a.len)[0].n;
      if (!codes.length) {                                       // штрих-код пошкоджено: зараховуємо місце за номером накладної (не більше, ніж місць у накладній)
        const iv = inv(n), have = (trip.places || []).filter(x => x.n === n && x.scanned_pid === p.pid).length;
        if (have >= (+iv.places || 1)) return [{ cls: 'ok', h: t('scan_dup'), sub: `${ptPlaces(p).scanned} ${t('of')} ${ptPlaces(p).total}`, k: '' }];
        const k = 'n' + n + '-' + (have + 1);
        (trip.places = trip.places || []).push({ code: k, n });
        codes.push(k);
      }
      for (const k of unknown) { let x = (trip.places || []).find(z => z.code === k); if (!x) { x = { code: k }; (trip.places = trip.places || []).push(x); } x.n = n; }
    }
    const out = [];
    for (const k of codes) {
      const r = judge(p, k); if (!r) continue;
      if (/^n\d/.test(k)) r.k = '';
      if (r.good) markScan(p, k, ((trip.places || []).find(z => z.code === k) || {}).n);
      out.push(r);
    }
    const pp = ptPlaces(p); if (out.some(r => r.good) && pp.total && pp.scanned >= pp.total) out.push({ cls: 'ok', h: t('scan_all'), sub: `${pp.scanned} ${t('of')} ${pp.total}`, k: '' });
    return out;
  }

  // ─────────── погрузка: місця кладуть у машину — фото наклейки, перевірка, що місце з цього рейсу ───────────
  const ldKey = id => 'zdr-ld-' + id;
  async function openLoad(tripId) {
    let st = null;
    try { st = await c('drv_places', { trip_id: tripId }); } catch (e) { onErr(e); return; }
    const list = () => (st.invoices || []).map(i => ({ n: i.n, inv: i.inv, client: i.client, ord: i.ord, places: i.places }));
    const pend = () => ls.get(ldKey(tripId), []);
    const merged = () => {                                     // місця з сервера + ще не відправлені
      const pl = (st.places || []).map(x => Object.assign({}, x));
      for (const e of pend()) { let x = pl.find(z => z.code === e.code); if (!x) { x = { code: e.code, n: e.n }; pl.push(x); } if (x.n == null) x.n = e.n; x.loaded_at = x.loaded_at || e.at; }
      return pl;
    };
    async function flush() {
      const q = pend(); if (!q.length || !navigator.onLine) return;
      try { const r = await c('drv_load', { trip_id: tripId, items: q }); ls.set(ldKey(tripId), pend().slice(q.length)); st = Object.assign(st, r); } catch (e) { if (e && e.status === 401) stopped = true; }
    }
    const pg = page(t('load_h'), '<div data-b style="display:flex;flex-direction:column;gap:10px"></div>');
    let last = null, busy = '';
    const draw = () => {
      const pl = merged(), byN = {};
      for (const x of pl) if (x.n != null && x.loaded_at) byN[x.n] = (byN[x.n] || 0) + 1;
      const total = list().reduce((a, i) => a + (+i.places || 0), 0), done = list().reduce((a, i) => a + Math.min(byN[i.n] || 0, +i.places || 0), 0);
      const rows = list().slice().sort((a, b) => ((byN[a.n] || 0) >= a.places) - ((byN[b.n] || 0) >= b.places) || a.ord - b.ord);
      pg.querySelector('[data-b]').innerHTML = `
        <div class="zdr-row"><b style="font-size:18px">${esc(t('loaded'))}: ${done} ${t('of')} ${total}</b>${done >= total && total ? `<span class="zdr-tag ok">✓</span>` : ''}</div>
        <div class="zdr-bar"><i style="width:${total ? Math.round(done / total * 100) : 0}%"></i></div>
        <button class="zdr-big sm2" type="button" data-sh ${busy ? 'disabled' : ''}>${busy ? `<span class="zdr-spin" style="margin:0;width:30px;height:30px"></span><span>${esc(busy)}</span>` : CAM + `<span>${esc(t('shot'))}</span>`}</button>
        <div class="zdr-mu" style="text-align:center">${esc(t('shot_p'))}</div>
        ${last ? last.map(r => `<div class="zdr-res ${r.cls}">${esc(r.h)}${r.sub ? `<small>${esc(r.sub)}</small>` : ''}${r.k ? `<small class="mono">…${esc(r.k.slice(-7))}</small>` : ''}</div>`).join('') : ''}
        ${pend().length ? `<div class="zdr-q">${pend().length} ${esc(t('pending_ev'))}</div>` : ''}
        <div class="zdr-h"><b>${esc(t('load_left'))}</b><span>${esc(t('inv'))}</span></div>
        <div class="zdr-kv">${rows.map(i => { const b = Math.min(byN[i.n] || 0, i.places); return `<div class="zdr-li"><span>${esc(i.ord)}. ${esc(i.client || '')} <span class="mono">…${esc(digits(i.inv).slice(-7))}</span></span>
          <b class="${b >= i.places ? 'ok' : ''}">${b} ${t('of')} ${i.places}</b></div>`; }).join('')}</div>`;
      const b = pg.querySelector('[data-sh]'); if (b) b.onclick = shot;
    };
    async function shot() {
      const f = await pickPhoto(); if (!f) return;
      busy = t('reading_ph'); last = null; draw();
      try { last = await analyse(f, x => { busy = x; draw(); }); } catch (e) { last = [{ cls: 'wa', h: t('no_code'), k: '' }]; }
      busy = '';
      try { navigator.vibrate && navigator.vibrate(last.some(r => r.cls === 'er') ? [400, 120, 400, 120, 400] : last.some(r => r.cls === 'wa') ? [200, 100, 200] : 60); } catch (e) {}
      draw(); await flush(); draw();
    }
    // фото → [{ cls, h, sub, k }]; позначки «покладено» — у черзі zdr-ld-<рейс>
    async function analyse(file, onState) {
      const bmp = await photoBitmap(file), L0 = list(), pl = merged();
      const codes = await readCodes(bmp);
      const known = k => pl.find(z => z.code === k && z.n != null);
      const unknown = codes.filter(k => !known(k));
      let n = null;
      if (!codes.length || unknown.length) {
        let r = { found: [], foreign: null }; try { r = await readInv(bmp, onState, L0); } catch (e) {}
        if (!r.found.length) return [r.foreign ? { cls: 'er', h: t('lbl_foreign'), sub: '…' + r.foreign, k: unknown[0] || '' } : { cls: 'wa', h: codes.length ? t('no_inv') : t('no_code'), k: unknown[0] || '' }];
        n = r.found.sort((a, b) => b.len - a.len)[0].n;
        if (!codes.length) {                                     // штрих-код пошкоджено — місце за номером накладної, не більше ніж місць у накладній
          const iv = L0.find(i => i.n === n), have = pl.filter(x => x.n === n && x.loaded_at).length;
          if (have >= (+iv.places || 1)) return [{ cls: 'ok', h: t('ld_dup'), sub: `${iv.client || ''} · ${have} ${t('of')} ${iv.places}`, k: '' }];
          codes.push('n' + n + '-' + (have + 1));
        }
      }
      const out = [], q = pend(), at = new Date().toISOString(), news = [];
      for (const k of codes) {
        const kn = known(k), nn = kn ? kn.n : n, iv = L0.find(i => i.n === nn);
        if (!iv) { out.push({ cls: 'er', h: t('lbl_foreign'), k }); continue; }
        if ((kn && kn.loaded_at) || q.some(e => e.code === k)) { out.push({ cls: 'ok', h: t('ld_dup'), sub: iv.client || '', k: /^n\d/.test(k) ? '' : k }); continue; }
        q.push({ code: k, n: nn, at }); news.push({ k, nn, iv });
      }
      ls.set(ldKey(tripId), q);
      const pl2 = merged();
      for (const x of news) {
        const have = pl2.filter(z => z.n === x.nn && z.loaded_at).length;
        out.push({ cls: 'ok', h: `✓ ${x.iv.client || ''}`, sub: `${t('scan_pt')} ${x.iv.ord} · ${Math.min(have, x.iv.places)} ${t('of')} ${x.iv.places}`, k: /^n\d/.test(x.k) ? '' : x.k });
      }
      return out;
    }
    draw(); flush().then(draw);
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
    try { caches.open('zacrm-ocr').then(cc => cc.addAll(['tesseract.min.js', 'worker.min.js', 'tesseract-core-simd-lstm.wasm.js', 'tesseract-core-lstm.wasm.js', 'eng.traineddata.gz']
      .map(x => OCR + x)).catch(() => {})); } catch (e) {}   // читання наклейок без інтернету: файли один раз у кеш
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
      ${!closed && !done ? `<button class="btn" type="button" data-load>${esc(t('load_btn'))}</button>` : ''}
      ${mapSt().on ? `<div class="zdr-map" data-mapbox style="height:${mapSt().big ? '62vh' : '230px'}"></div>` : ''}
      ${pts.map(p => `<button class="zdr-pt ${p.done ? (p.undelivered ? 'done und' : 'done') : p === nx ? 'next' : ''}" type="button" data-p="${p.pid}">
          <span class="no">${p.done ? (p.undelivered ? '×' : '✓') : p.ord}</span><span style="flex:1"><b>${esc(p.client || '')}</b>
          <div class="ad">${esc(p.addr || '')}${p.invoices ? ' · ' + p.invoices.length + ' ' + (L() === 'ru' ? 'накл.' : 'накл.') : ''}</div>
          ${p.kind === 'pickup' ? `<span class="zdr-tag">${esc(t('pickup'))}</span>` : ''}${p.addr_src === 'history' ? `<span class="zdr-tag wa">${esc(t('src_history'))}</span>` : ''}${p.addr_src === 'none' ? `<span class="zdr-tag er">${esc(t('src_none'))}</span>` : ''}</span></button>`).join('')}
      <div class="zdr-act">${nx && !closed ? `<a class="btn pri" target="_blank" rel="noopener" href="${esc(navUrl(nx))}">${esc(t('route_nav'))}</a>` : ''}
        ${!closed ? `<button class="btn ${nx ? '' : 'pri huge'}" type="button" data-fin>${esc(t('finish'))}</button>` : `<div class="zc-mu" style="text-align:center">${esc(t('closed'))}</div>`}</div>`;
    box.querySelectorAll('[data-p]').forEach(b => b.onclick = () => openPoint(+b.dataset.p));
    const f = box.querySelector('[data-fin]'); if (f) f.onclick = finish;
    const ld = box.querySelector('[data-load]'); if (ld) ld.onclick = () => openLoad(trip.trip.id);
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
      ${pk || !pp.total ? '' : `<div class="zdr-kv"><div><span>${esc(t('places_h'))}</span><b data-pc class="${pp.scanned >= pp.total ? 'ok' : pp.scanned ? '' : 'er'}">${pp.scanned} ${t('of')} ${pp.total} ${esc(t('handed'))}</b></div></div>
        ${!closed && !p.done ? `<button class="zdr-big sm2" type="button" data-shotp ${pp.scanned >= pp.total ? 'style="min-height:56px;background:var(--card);color:var(--ink);border:1px solid var(--bd);box-shadow:none"' : ''}>${pp.scanned >= pp.total ? '' : CAM}<span>${esc(t('shot'))}</span></button>
          <div class="zdr-mu" style="text-align:center">${esc(t('shot_p'))}</div><div data-resbox style="display:flex;flex-direction:column;gap:8px"></div>` : ''}`}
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
    const scb = pg.querySelector('[data-shotp]'); if (scb) scb.onclick = async () => {
      const f = await pickPhoto(); if (!f) return;
      const box = pg.querySelector('[data-resbox]'), st = x => { box.innerHTML = `<div class="zdr-res mu">${esc(x)}</div>`; };
      st('…'); scb.disabled = true;
      let out;
      try { out = await photoPlace(p, f, st); } catch (e) { out = [{ cls: 'wa', h: t('no_code'), k: '' }]; }
      scb.disabled = false;
      box.innerHTML = out.map(r => `<div class="zdr-res ${r.cls}">${esc(r.h)}${r.sub ? `<small>${esc(r.sub)}</small>` : ''}${r.k ? `<small class="mono">…${esc(r.k.slice(-7))}</small>` : ''}</div>`).join('');
      try { navigator.vibrate && navigator.vibrate(out.some(r => r.cls === 'er') ? [400, 120, 400, 120, 400] : out.some(r => r.cls === 'wa') ? [200, 100, 200] : 60); } catch (e) {}
      const q2 = ptPlaces(p), pc = pg.querySelector('[data-pc]');
      if (pc) { pc.textContent = `${q2.scanned} ${t('of')} ${q2.total} ${t('handed')}`; pc.className = q2.scanned >= q2.total ? 'ok' : q2.scanned ? '' : 'er'; }
      drawTrip();
    };
    if (!closed && !p.done && pp.total && !pk) ocrWorker().catch(() => {});   // підготувати читання тексту заздалегідь
    pg.dataset.pt = pid;
    const ok = pg.querySelector('[data-ok]'); if (ok) ok.onclick = () => {
      const q2 = ptPlaces(p); if (!pk && q2.total && q2.scanned < q2.total && !confirm(fmtT('not_scanned_q', { a: q2.scanned, b: q2.total }))) return;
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
