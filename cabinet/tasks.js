// Зеніт-Авто · кабінет · завдання (доручення й заявки) · v1.0
(function () {
  'use strict';
  const TX = {
    uk: {
      my: 'Мої завдання', board: 'Дошка', new_t: 'Нове завдання', f_mine: 'Мені', f_from_me: 'Від мене', f_pool: 'Черга заявок', f_team: 'Команда', f_closed: 'Закриті',
      t_order: 'Доручення', t_it: 'Заявка IT', t_aho: 'Заявка АГЧ', t_car: 'Ремонт машини', t_dev: 'Доробка 1С / сайту', d_dev: 'Помилка, доробка або нова функція 1С чи сайту — стає в чергу розробника', k_bug: 'Помилка', k_improve: 'Доробка', k_feature: 'Нова функція', dk: 'Що це', dev_pick: 'Розробник', dev_auto: '— призначить керівник або ПМ —',
      d_order: 'Завдання підлеглому: кому, що зробити, строк', d_it: 'Комп’ютер, принтер, мережа, програми', d_aho: 'Меблі, ремонт приміщень, витратні матеріали', d_car: 'Несправність машини',
      s_new: 'Нова', s_work: 'В роботі', s_check: 'На перевірці', s_closed: 'Закрита', s_cancelled: 'Скасована',
      a_take: 'Взяти в роботу', a_done: 'Зроблено → на перевірку', a_accept: 'Прийняти', a_return: 'Повернути', a_cancel: 'Скасувати', a_reopen: 'Відкрити знову',
      a_reassign: 'Передати', a_blocker: 'Блокер', a_blocker_clear: 'Зняти блокер', a_edit: 'Змінити',
      title: 'Що потрібно зробити', title_ph: 'Коротко, наприклад: «Не друкує принтер на складі»', body: 'Подробиці', who: 'Кому доручити', who_ph: 'Почніть вводити ПІБ',
      due: 'Строк', urgent: 'Терміново', dir: 'Напрям', none: '—', create: 'Створити', created: 'Створено', auto_exec: 'Виконавця буде призначено автоматично за видом заявки і вашою філією.',
      search: 'Пошук: назва або №', all_types: 'Усі види', empty: 'Завдань немає', loading: 'Завантаження…', author: 'Автор', exec: 'Виконавець', no_exec: 'черга заявок',
      branch: 'Філія', created_at: 'Створено', source: 'Звідки', src_web: 'кабінет', src_app: 'застосунок', src_bot: 'бот',
      chat: 'Обговорення', msg_ph: 'Напишіть повідомлення…', send: 'Надіслати', internal: 'Внутрішнє (не бачить автор)', internal_tag: 'внутрішнє',
      history: 'Історія', reason: 'Причина', reason_ph: 'Напишіть причину', blocker_ph: 'Що заважає?', ok: 'Готово', cancel: 'Скасувати', back: 'Назад',
      overdue: 'прострочено', notif: 'Сповіщення', read_all: 'Прочитати все', no_notif: 'Нових сповіщень немає', msgs: 'повідомлень',
      ev_create: 'створено', ev_media: 'фото/відео', media: 'Фото й відео', ev_status: 'статус', ev_assign: 'передано', ev_blocker: 'блокер', ev_field: 'змінено', closed7: 'закриті за 7 днів',
      pick_exec: 'Новий виконавець', board_lead: 'Перетягніть картку в іншу колонку, щоб змінити етап. Закриті — за останні 7 днів.', no_move: 'Так перемістити не можна: етапи йдуть по черзі — Нова → В роботі → На перевірці → Закрита'
    },
    ru: {
      my: 'Мои задачи', board: 'Доска', new_t: 'Новая задача', f_mine: 'Мне', f_from_me: 'От меня', f_pool: 'Очередь заявок', f_team: 'Команда', f_closed: 'Закрытые',
      t_order: 'Поручение', t_it: 'Заявка IT', t_aho: 'Заявка АХО', t_car: 'Ремонт машины', t_dev: 'Доработка 1С / сайта', d_dev: 'Ошибка, доработка или новая функция 1С или сайта — встаёт в очередь разработчика', k_bug: 'Ошибка', k_improve: 'Доработка', k_feature: 'Новая функция', dk: 'Что это', dev_pick: 'Разработчик', dev_auto: '— назначит руководитель или ПМ —',
      d_order: 'Задача подчинённому: кому, что сделать, срок', d_it: 'Компьютер, принтер, сеть, программы', d_aho: 'Мебель, ремонт помещений, расходники', d_car: 'Неисправность машины',
      s_new: 'Новая', s_work: 'В работе', s_check: 'На проверке', s_closed: 'Закрыта', s_cancelled: 'Отменена',
      a_take: 'Взять в работу', a_done: 'Сделано → на проверку', a_accept: 'Принять', a_return: 'Вернуть', a_cancel: 'Отменить', a_reopen: 'Открыть снова',
      a_reassign: 'Передать', a_blocker: 'Блокер', a_blocker_clear: 'Снять блокер', a_edit: 'Изменить',
      title: 'Что нужно сделать', title_ph: 'Коротко, например: «Не печатает принтер на складе»', body: 'Подробности', who: 'Кому поручить', who_ph: 'Начните вводить ФИО',
      due: 'Срок', urgent: 'Срочно', dir: 'Направление', none: '—', create: 'Создать', created: 'Создано', auto_exec: 'Исполнитель назначится автоматически по виду заявки и вашему филиалу.',
      search: 'Поиск: название или №', all_types: 'Все виды', empty: 'Задач нет', loading: 'Загрузка…', author: 'Автор', exec: 'Исполнитель', no_exec: 'очередь заявок',
      branch: 'Филиал', created_at: 'Создано', source: 'Откуда', src_web: 'кабинет', src_app: 'приложение', src_bot: 'бот',
      chat: 'Обсуждение', msg_ph: 'Напишите сообщение…', send: 'Отправить', internal: 'Внутреннее (не видит автор)', internal_tag: 'внутреннее',
      history: 'История', reason: 'Причина', reason_ph: 'Напишите причину', blocker_ph: 'Что мешает?', ok: 'Готово', cancel: 'Отмена', back: 'Назад',
      overdue: 'просрочено', notif: 'Уведомления', read_all: 'Прочитать всё', no_notif: 'Новых уведомлений нет', msgs: 'сообщений',
      ev_create: 'создано', ev_media: 'фото/видео', media: 'Фото и видео', ev_status: 'статус', ev_assign: 'передано', ev_blocker: 'блокер', ev_field: 'изменено', closed7: 'закрытые за 7 дней',
      pick_exec: 'Новый исполнитель', board_lead: 'Перетащите карточку в другую колонку, чтобы сменить этап. Закрытые — за последние 7 дней.', no_move: 'Так переместить нельзя: этапы идут по очереди — Новая → В работе → На проверке → Закрыта'
    }
  };

  Object.assign(TX.uk, { f_open: 'Відкриті', f_cl: 'Закриті', f_all: 'Усі', n_tasks: 'завдань', c_task: 'Завдання', c_status: 'Статус', c_parts: 'Учасники', c_due: 'Строк',
    wait_you: 'чекає вас', k_open: 'Відкритих завдань', k_work: 'В роботі', k_check: 'На перевірці', k_blk: 'Блокери', k_closed: 'Закрито за тиждень',
    all_dirs: 'Напрям: усі', all_kinds: 'Вид: усі', only_mine: 'Лише мої', add_task: 'Додати завдання', exec_l: 'Виконавець', drag_hint: 'Перетягніть картку, щоб змінити етап', pool_l: 'Черга заявок', q_pos: 'Ваша черга: що робити спочатку', wishes: 'Мої побажання', wishes_lead: 'ваш порядок пріоритетів. Фактичний порядок роботи задає керівник.', in_q: 'у черзі розробника', pinned_l: 'закріплено', no_dev: 'ще не призначено розробника', coex: 'Співвиконавці', coex_hint: 'Можна додати кілька людей — вони бачать завдання, пишуть в обговорення, можуть взяти й здати роботу.', coex_add: 'Додати', coex_ph: 'ПІБ або табельний №, від 2 літер', ev_member: 'учасники', rm_q: 'Прибрати з завдання?', added: 'Додано', removed: 'Прибрано', close: 'Закрити' });
  Object.assign(TX.ru, { f_open: 'Открытые', f_cl: 'Закрытые', f_all: 'Все', n_tasks: 'задач', c_task: 'Задача', c_status: 'Статус', c_parts: 'Участники', c_due: 'Срок',
    wait_you: 'ждёт вас', k_open: 'Открытых задач', k_work: 'В работе', k_check: 'На проверке', k_blk: 'Блокеры', k_closed: 'Закрыто за неделю',
    all_dirs: 'Направление: все', all_kinds: 'Тип: все', only_mine: 'Только мои', add_task: 'Добавить задачу', exec_l: 'Исполнитель', drag_hint: 'Перетащите карточку, чтобы сменить этап', pool_l: 'Очередь заявок', q_pos: 'Ваша очередь: что делать сначала', wishes: 'Мои пожелания', wishes_lead: 'ваш порядок приоритетов. Фактический порядок работы задаёт руководитель.', in_q: 'в очереди разработчика', pinned_l: 'закреплено', no_dev: 'ещё не назначен разработчик', coex: 'Соисполнители', coex_hint: 'Можно добавить несколько человек — они видят задачу, пишут в обсуждение, могут взять и сдать работу.', coex_add: 'Добавить', coex_ph: 'ФИО или табельный №, от 2 букв', ev_member: 'участники', rm_q: 'Убрать из задачи?', added: 'Добавлено', removed: 'Убрано', close: 'Закрыть' });
  Object.assign(TX.uk, { ap_pend: 'На погодженні', ap_by_pm: 'погоджує ПМ', ap_by_lead: 'погоджує керівництво', ap_by: 'погоджує', a_appr_ok: 'Погодити', a_appr_no: 'Відхилити', a_appr_ask: 'Уточнити',
    ap_banner: 'Завдання чекає погодження — виконавці його ще не бачать.', ap_you: 'Вирішіть: погодити, відхилити або поставити питання автору.', ap_done: 'Погоджено', ap_rej: 'Не погоджено',
    ap_cmt: 'Коментар (необов’язково)', ap_reason: 'Чому не погоджено', ap_q: 'Питання автору', ap_strip: 'Чекають вашого погодження', ap_open: 'Переглянути', ap_only: 'На погодженні', ev_approve: 'погодження', ap_ok_t: 'Погоджено', ap_list: 'Чекають вашого погодження', sent: 'Надіслано' });
  Object.assign(TX.ru, { ap_pend: 'На согласовании', ap_by_pm: 'согласует ПМ', ap_by_lead: 'согласует руководство', ap_by: 'согласует', a_appr_ok: 'Согласовать', a_appr_no: 'Отклонить', a_appr_ask: 'Уточнить',
    ap_banner: 'Задача ждёт согласования — исполнители её ещё не видят.', ap_you: 'Решите: согласовать, отклонить или задать вопрос автору.', ap_done: 'Согласовано', ap_rej: 'Не согласовано',
    ap_cmt: 'Комментарий (необязательно)', ap_reason: 'Почему не согласовано', ap_q: 'Вопрос автору', ap_strip: 'Ждут вашего согласования', ap_open: 'Посмотреть', ap_only: 'На согласовании', ev_approve: 'согласование', ap_ok_t: 'Согласовано', ap_list: 'Ждут вашего согласования', sent: 'Отправлено' });
  const TYPES = ['order', 'it', 'aho', 'car', 'dev'];
  const TYPE_IC = { order: 'list', it: 'pc', aho: 'tool', car: 'truck', dev: 'code' };
  const ST_CLS = { new: 'p-mu', work: 'p-wa', check: 'p-bl', closed: 'p-ok', cancelled: 'p-mu' };
  const STEPS = ['new', 'work', 'check', 'closed'];
  const MOVE = { 'new>work': 'take', 'work>check': 'done', 'check>closed': 'accept', 'check>work': 'return' };
  const st = { filter: 'mine', mf: 'part', q: '', type: '', dir: '', mine: false, dirs: null };

  function api(ctx) {
    const { web, esc, ic, lang, has } = ctx;
    const t = k => TX[lang()][k] || TX.uk[k] || k;
    const fdt = s => s ? new Date(s).toLocaleString(lang() === 'ru' ? 'ru-RU' : 'uk-UA', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
    const fd = s => s ? new Date(s + 'T00:00:00').toLocaleDateString(lang() === 'ru' ? 'ru-RU' : 'uk-UA', { day: '2-digit', month: '2-digit' }) : '';
    const sp = s => `<span class="pill ${ST_CLS[s] || 'p-mu'}">${t('s_' + s)}</span>`;
    const tp = x => `<span class="tp tp-${x}">${ic(TYPE_IC[x])}${t('t_' + x)}</span>`;
    // доробка показується як «Помилка / Доробка / Нова функція»
    const tpx = x => x.type === 'dev' && x.dev_kind ? `<span class="tp tp-dk-${x.dev_kind}">${ic('code')}${t('k_' + x.dev_kind)}</span>` : tp(x.type);
    const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (Math.random() * 16 | 0).toString(16)));
    const dirs = async () => { if (!st.dirs) { try { st.dirs = (await web('dirs')).items || []; } catch (e) { st.dirs = []; } } return st.dirs; };
    const row = x => `<a class="trow" href="#task-${x.id}">
        <div class="tl">${tpx(x)}<b>${esc(x.title)}</b><span class="tn">#${x.id}</span>${x.appr && x.appr.state === 'pending' ? `<span class="pill p-wy">${t('ap_pend')}</span>` : ''}${x.blocker ? `<span class="pill p-er">${t('a_blocker')}</span>` : ''}</div>
        <div class="tm">${sp(x.status)}${x.priority === 'urgent' ? `<span class="pill p-er">${t('urgent')}</span>` : ''}
          <span>${esc(x.author && x.author.name || '')} → ${x.exec ? esc(x.exec.name) : `<i>${t('no_exec')}</i>`}</span>
          ${x.due ? `<span class="${x.overdue ? 'od' : ''}">${t('due')}: ${fd(x.due)}${x.overdue ? ' · ' + t('overdue') : ''}</span>` : ''}
          ${x.msgs ? `<span>${x.msgs} ${t('msgs')}</span>` : ''}</div></a>`;


    // аватарки учасників, як у макеті
    const PAL = [['#1B1B1B', '#fff'], ['#2350B8', '#fff'], ['#E36A1C', '#fff'], ['#1E6B33', '#fff'], ['#5B36B8', '#fff'], ['#0F766E', '#fff'], ['#B42318', '#fff'], ['#FBE3D2', '#9A3D0B']];
    const av = (p, sz) => { if (!p || !p.name) return ''; const w = p.name.trim().split(/\s+/); const ini = ((w[0] || '')[0] || '') + ((w[1] || '')[0] || '');
      let h = 0; for (const c of p.name) h = (h * 31 + c.charCodeAt(0)) >>> 0; const c = PAL[h % PAL.length];
      return `<span class="tav" title="${esc(p.name)}" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * .38)}px;background:${c[0]};color:${c[1]}">${esc(ini.toUpperCase())}</span>`; };
    const avs = (x, sz) => { const ps = [x.author, x.exec].concat(x.members || []).filter((p, i, a) => p && p.name && a.findIndex(q => q && q.kind === p.kind && q.id === p.id) === i); return `<span class="tavs">${ps.map(p => av(p, sz)).join('')}</span>`; };
    const meId = () => ctx.me ? ctx.me() : null;
    const waits = x => { const me = meId(); return me && ((((x.exec && x.exec.kind === 'emp' && x.exec.id === me) || (x.members || []).some(p => p && p.kind === 'emp' && p.id === me)) && ['new', 'work'].includes(x.status)) || (x.author && x.author.kind === 'emp' && x.author.id === me && x.status === 'check')); };
    const dchip = x => (x.appr && x.appr.state === 'pending' ? `<span class="pill p-wy">${t('ap_pend')}</span>` : '') + (x.direction ? `<span class="pill p-mu">${esc(x.direction)}</span>` : '');
    const apWho = ap => ap.emp ? t('ap_by') + ': ' + esc(ap.emp.name) : ap.who === 'pm' ? t('ap_by_pm') : t('ap_by_lead');

    // ---------- мої завдання ----------
    async function table(box, filter) {
      box.innerHTML = t('loading');
      try {
        const items = (await web('tasks', { filter })).items || [];
        box.innerHTML = items.length ? `<div class="card tw"><table class="tt2"><thead><tr><th>№</th><th>${t('c_task')}</th><th>${t('c_status')}</th><th>${t('c_parts')}</th><th>${t('c_due')}</th></tr></thead><tbody>
          ${items.map(x => `<tr data-id="${x.id}"><td class="tn">${filter === 'part' && x.qpos ? `<b class="qn" title="${t('q_pos')}">${x.qpos}</b>` : ''}#${x.id}</td>
            <td><a class="tl2" href="#task-${x.id}">${esc(x.title)}</a><div class="chips">${dchip(x)}${tpx(x)}${x.priority === 'urgent' ? `<span class="pill p-er">${t('urgent')}</span>` : ''}${x.blocker ? `<span class="pill p-er">${t('a_blocker')}</span>` : ''}${waits(x) ? `<span class="pill p-wy">${t('wait_you')}</span>` : ''}</div></td>
            <td>${sp(x.status)}</td><td>${avs(x, 30)}</td><td class="${x.overdue ? 'od' : 'mu'}" style="white-space:nowrap">${x.due ? fd(x.due) : '—'}</td></tr>`).join('')}</tbody></table></div>`
          : `<div class="card sec">${t('empty')}</div>`;
        box.querySelectorAll('tr[data-id]').forEach(r => r.onclick = e => { if (!e.target.closest('a')) location.hash = '#task-' + r.dataset.id; });
        return items.length;
      } catch (e) { box.innerHTML = `<div class="err">${esc(e.message)}</div>`; return 0; }
    }

    async function my(m) {
      const fl = [['part', 'f_open'], ['part_closed', 'f_cl'], ['part_all', 'f_all']].concat(has('exec') ? [['pool', 'pool_l']] : []);
      if (!fl.some(f => f[0] === st.mf) && st.mf !== 'approve') st.mf = 'part';
      m.innerHTML = `<div class="mh"><h1>${t('my')}</h1><a class="btn pri" href="#new">${ic('plus')} ${t('new_t')}</a></div>
        <div id="apst"></div><div id="wish"></div>
        <div class="tbar"><div class="seg" id="tf">${fl.map(f => `<button data-f="${f[0]}" class="${st.mf === f[0] ? 'on' : ''}">${t(f[1])}<span class="cn" data-c="${f[0]}"></span></button>`).join('')}</div><span class="mu" id="tn"></span></div>
        <div id="tlist">${t('loading')}</div>`;
      m.querySelector('#tf').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; st.mf = b.dataset.f; m.querySelectorAll('#tf button').forEach(x => x.classList.toggle('on', x === b)); load(); };
      web('task_counts').then(c => { const el = m.querySelector('[data-c="pool"]'); if (el && c.pool) el.textContent = c.pool;
        const ap = m.querySelector('#apst');
        if (c.approve || st.mf === 'approve') ap.innerHTML = `<div class="card" style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-color:#F3C08F;background:var(--or-soft)">${ic('check')}<b style="flex:1">${t('ap_strip')}: ${c.approve || 0}</b>
            ${st.mf === 'approve' ? `<button class="btn sm" id="apx">${t('f_open')}</button>` : `<button class="btn sm pri" id="apgo">${t('ap_open')}</button>`}</div>`;
        const go = ap.querySelector('#apgo'); if (go) go.onclick = () => { st.mf = 'approve'; my(m); };
        const bx = ap.querySelector('#apx'); if (bx) bx.onclick = () => { st.mf = 'part'; my(m); };
      }).catch(() => {});
      const wish = async () => {
        const box = m.querySelector('#wish'); let items = [];
        try { items = (await web('wishes')).items || []; } catch (e) { return; }
        if (!items.length) { box.innerHTML = ''; return; }
        box.innerHTML = `<div class="card"><div class="wh"><b>${t('wishes')}</b> <span class="mu">— ${t('wishes_lead')}</span></div><div class="wl">${items.map((x, i) => `<div class="qi"><span class="pos">${i + 1}</span>
            <div style="min-width:0"><a class="tl2" href="#task-${x.id}">${esc(x.title)}</a><div class="mu" style="margin-top:3px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:13px">${sp(x.status)} · ${x.qpos ? `${t('in_q')}: № ${x.qpos}${x.pinned ? ' (' + t('pinned_l') + ')' : ''}` : x.exec ? '' : t('no_dev')}</div></div>
            <div class="qb"><button class="btn sm" data-w="${x.id}" data-d="-1" ${i === 0 ? 'disabled' : ''}>${ic('up')}</button><button class="btn sm" data-w="${x.id}" data-d="1" ${i === items.length - 1 ? 'disabled' : ''}>${ic('dn')}</button></div></div>`).join('')}</div></div>`;
        box.querySelectorAll('[data-w]').forEach(b => b.onclick = async () => { try { await web('wish_move', { task_id: +b.dataset.w, dir: +b.dataset.d }); wish(); } catch (e) { UI.toast(e.message); } });
      };
      wish();
      const load = async () => { const n = await table(m.querySelector('#tlist'), st.mf); m.querySelector('#tn').textContent = n + ' ' + t('n_tasks'); };
      load();
    }

    // ---------- дошка ----------
    async function board(m) {
      const ds = await dirs();
      m.innerHTML = `<div class="mh"><h1>${t('board')}</h1><span class="mu">${t('drag_hint')}</span></div>
        <div class="card kpis" id="kp"></div>
        <div class="tbar"><div class="tbl"><input class="in" id="bq" placeholder="${t('search')}" value="${esc(st.q)}" style="width:260px">
          <select class="in" id="bdir" style="width:auto"><option value="">${t('all_dirs')}</option>${ds.map(d => `<option value="${d.id}" ${String(st.dir) === String(d.id) ? 'selected' : ''}>${esc(lang() === 'ru' ? d.name_ru : d.name_uk)}</option>`).join('')}</select>
          <select class="in" id="bt" style="width:auto"><option value="">${t('all_kinds')}</option>${TYPES.map(x => `<option value="${x}" ${st.type === x ? 'selected' : ''}>${t('t_' + x)}</option>`).join('')}</select>
          <label class="chk"><input type="checkbox" id="bmine" ${st.mine ? 'checked' : ''}> ${t('only_mine')}</label>
          <label class="chk"><input type="checkbox" id="bap" ${st.ap ? 'checked' : ''}> ${t('ap_only')}</label></div>
          <a class="btn pri" href="#new">${ic('plus')} ${t('new_t')}</a></div>
        <div class="bd" id="bd">${t('loading')}</div>`;
      let tm = null, all = [];
      m.querySelector('#bq').oninput = e => { clearTimeout(tm); tm = setTimeout(() => { st.q = e.target.value.trim(); load(); }, 300); };
      m.querySelector('#bt').onchange = e => { st.type = e.target.value; load(); };
      m.querySelector('#bdir').onchange = e => { st.dir = e.target.value; load(); };
      m.querySelector('#bmine').onchange = e => { st.mine = e.target.checked; paint(); };
      m.querySelector('#bap').onchange = e => { st.ap = e.target.checked; paint(); };
      const DOT = { new: '#9ca3af', work: '#F38435', check: '#0f766e', closed: '#15803d' };
      const card = x => `<a class="bcard" href="#task-${x.id}" draggable="true" data-id="${x.id}" data-st="${x.status}">
          <div class="bt"><span class="tn">#${x.id}</span>${tpx(x)}</div><b>${esc(x.title)}</b>
          ${x.direction || (x.appr && x.appr.state === 'pending') || x.priority === 'urgent' || waits(x) ? `<div class="chips">${dchip(x)}${x.priority === 'urgent' ? `<span class="pill p-er">${t('urgent')}</span>` : ''}${waits(x) ? `<span class="pill p-wy">${t('wait_you')}</span>` : ''}</div>` : ''}
          ${x.blocker ? `<div class="blk"><b>${t('a_blocker')}:</b> ${esc(x.blocker)}</div>` : ''}
          <div class="bx">${t('exec_l')}: <b>${x.exec ? esc(x.exec.name) : t('no_exec')}</b></div>
          <div class="bf">${avs(x, 26)}<span class="meta">${x.msgs ? `<span>${ic('msg')}${x.msgs}</span>` : ''}${x.media ? `<span>${ic('clip')}${x.media}</span>` : ''}${x.due ? `<span class="${x.overdue ? 'od' : ''}">${ic('cal')}${fd(x.due)}</span>` : ''}</span></div></a>`;
      const paint = () => {
        const me = meId(), box = m.querySelector('#bd');
        const items = (st.mine ? all.filter(x => [x.author, x.exec].concat(x.members || []).some(p => p && p.kind === 'emp' && p.id === me)) : all).filter(x => !st.ap || (x.appr && x.appr.state === 'pending'));
        const open = all.filter(x => !['closed', 'cancelled'].includes(x.status));
        const k = (n, l, c) => `<div><b style="color:${c || 'var(--ink)'}">${n}</b><span>${l}</span></div>`;
        m.querySelector('#kp').innerHTML = k(open.length, t('k_open')) + k(open.filter(x => x.status === 'work').length, t('k_work'), '#B45309') + k(open.filter(x => x.status === 'check').length, t('k_check'), '#2350B8')
          + k(open.filter(x => x.blocker).length, t('k_blk'), 'var(--er)') + k(all.filter(x => x.status === 'closed').length, t('k_closed'), 'var(--ok)');
        box.innerHTML = STEPS.map(s => { const col = items.filter(x => s === 'closed' ? ['closed', 'cancelled'].includes(x.status) : x.status === s);
          return `<div class="bcol" data-col="${s}"><div class="bh"><span class="dot" style="background:${DOT[s]}"></span><span class="bl">${t('s_' + s)}</span><span class="bcn">${col.length}</span></div>
            ${col.map(card).join('')}${s === 'new' ? `<a class="badd" href="#new">+ ${t('add_task')}</a>` : ''}</div>`; }).join('');
        drag(box);
      };
      const load = async () => {
        try { all = (await web('tasks', { filter: 'board', q: st.q, type: st.type, direction_id: st.dir })).items || []; paint(); }
        catch (e) { m.querySelector('#bd').innerHTML = `<div class="err">${esc(e.message)}</div>`; }
      };
      const drag = box => {
        let cur = null;
        box.querySelectorAll('.bcard').forEach(c => {
          c.ondragstart = e => { cur = c; c.classList.add('drg'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', c.dataset.id); };
          c.ondragend = () => { c.classList.remove('drg'); box.querySelectorAll('.bcol').forEach(x => x.classList.remove('ovr')); };
        });
        box.querySelectorAll('.bcol').forEach(col => {
          col.ondragover = e => { if (!cur) return; e.preventDefault(); col.classList.add('ovr'); };
          col.ondragleave = e => { if (!col.contains(e.relatedTarget)) col.classList.remove('ovr'); };
          col.ondrop = async e => {
            e.preventDefault(); col.classList.remove('ovr'); if (!cur) return;
            const id = +cur.dataset.id, from = cur.dataset.st, to = col.dataset.col; cur = null;
            if (from === to || (to === 'closed' && ['closed', 'cancelled'].includes(from))) return;
            const mv = MOVE[from + '>' + to];
            if (!mv) return UI.toast(t('no_move'));
            const go = async extra => { try { await web('task_move', Object.assign({ id, to: mv }, extra || {})); ctx.refreshCounts(); load(); } catch (x) { UI.toast(x.message); } };
            if (mv !== 'return') return go();
            UI.modal(`<h2>${t('a_return')}</h2><textarea class="in" id="rt" rows="3" placeholder="${t('reason_ph')}" style="height:auto;padding:10px 14px"></textarea>
              <div class="acts"><button class="btn" data-close>${t('cancel')}</button><button class="btn pri" id="ro">${t('ok')}</button></div>`,
              (el, close) => { el.querySelector('#ro').onclick = () => { const v = el.querySelector('#rt').value.trim(); if (!v) return el.querySelector('#rt').focus(); close(); go({ comment: v }); }; });
          };
        });
      };
      load();
    }


    // вибір кількох людей: чіпи + пошук
    function peoplePicker(box, init) {
      let sel = (init || []).slice(), tm = null;
      box.innerHTML = `<div class="ppk"><div class="ppc"></div><input class="in" placeholder="${t('coex_ph')}" autocomplete="off"><div class="ppl"></div></div>`;
      const chips = box.querySelector('.ppc'), inp = box.querySelector('input'), list = box.querySelector('.ppl');
      const draw = () => { chips.innerHTML = sel.map(p => `<span class="ppx">${esc(p.name)}<button type="button" data-rm="${p.id}">×</button></span>`).join('');
        chips.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { sel = sel.filter(p => p.id !== +b.dataset.rm); draw(); }); };
      inp.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => {
        if (inp.value.trim().length < 2) { list.innerHTML = ''; return; }
        try { const items = ((await web('people', { q: inp.value.trim() })).items || []).filter(x => !sel.some(p => p.id === x.id));
          list.innerHTML = items.slice(0, 8).map(x => `<div class="sess" style="cursor:pointer;padding:8px 0" data-p="${x.id}" data-n="${esc(x.name)}"><div class="t"><b>${esc(x.name)}</b><span>${esc(x.tab)} · ${esc(x.pos || '')} · ${esc(x.branch || '')}</span></div></div>`).join('');
          list.querySelectorAll('[data-p]').forEach(r => r.onclick = () => { sel.push({ id: +r.dataset.p, name: r.dataset.n }); inp.value = ''; list.innerHTML = ''; draw(); inp.focus(); });
        } catch (e) { list.innerHTML = `<div class="err">${esc(e.message)}</div>`; } }, 250); };
      draw();
      return { ids: () => sel.map(p => p.id) };
    }

    // ---------- нове завдання ----------
    async function create(m, forId) {
      let types = TYPES.filter(x => x !== 'order' || has('head') || has('lead') || has('admin'));
      let type = null, execId = null, forName = '', devKind = 'bug', devs = [];
      try { devs = (await web('devs')).items || []; } catch (e) { devs = []; }
      if (forId) {
        try { const p = (await web('person', { emp_id: forId })).person; forName = p.name_uk; execId = forId; type = 'order'; types = ['order']; } catch (e) { forId = null; }
      }
      const ds = await dirs();
      const paint = () => {
        m.innerHTML = `<h1>${forName ? t('new_t') + ' — ' + esc(forName) : t('new_t')}</h1>
          <div class="tgrid">${types.map(x => `<button class="card tcard ${type === x ? 'on' : ''}" data-ty="${x}">${tp(x)}<span>${t('d_' + x)}</span></button>`).join('')}</div>
          ${type ? `<form class="card sec" id="nf" style="max-width:760px">
            ${type === 'dev' ? `<div class="f">${t('dk')}<div class="seg" id="dk" style="width:fit-content">${['bug', 'improve', 'feature'].map(k => `<button type="button" data-k="${k}" class="${devKind === k ? 'on' : ''}">${t('k_' + k)}</button>`).join('')}</div></div>
              <label class="f">${t('dev_pick')}<select class="in" name="devx" style="width:auto"><option value="">${t('dev_auto')}</option>${devs.map(d => `<option value="${d.id}">${esc(d.name)}</option>`).join('')}</select></label>` : ''}
            ${type === 'order' ? `<label class="f">${t('who')}<input class="in" id="who" placeholder="${t('who_ph')}" autocomplete="off" value="${esc(forName)}"><input type="hidden" name="exec"></label><div id="whol"></div>` : type === 'dev' ? '' : `<p style="margin:0;color:var(--mu)">${t('auto_exec')}</p>`}
            <div class="f">${t('coex')}<div id="ncx"></div><span style="font-size:13px;color:var(--mu);font-weight:400">${t('coex_hint')}</span></div>
            <label class="f">${t('title')}<input class="in" name="title" placeholder="${t('title_ph')}" maxlength="200" required></label>
            <label class="f">${t('body')}<textarea class="in" name="body" rows="4" style="height:auto;padding:10px 14px"></textarea></label>
            <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end">
              <label class="f">${t('due')}<input class="in" type="date" name="due" style="width:auto"></label>
              <label class="f">${t('dir')}<select class="in" name="dir" style="width:auto"><option value="">${t('none')}</option>${ds.map(d => `<option value="${d.id}">${esc(lang() === 'ru' ? d.name_ru : d.name_uk)}</option>`).join('')}</select></label>
              <label class="chk" style="height:44px"><input type="checkbox" name="urgent"> ${t('urgent')}</label>
            </div><div id="nmed"></div><div class="err" id="ne" hidden></div>
            <div><button class="btn pri" type="submit">${t('create')}</button></div></form>` : ''}`;
        m.querySelectorAll('[data-ty]').forEach(b => b.onclick = () => { type = b.dataset.ty; execId = null; forName = ''; paint(); const f = m.querySelector('#nf'); if (f) (f.querySelector('#who') || f.title).focus(); });
        const f = m.querySelector('#nf'); if (!f) return;
        const dkb = f.querySelector('#dk'); if (dkb) dkb.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; devKind = b.dataset.k; dkb.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); };
        const pk = window.ZAMedia ? ZAMedia.picker(web, { toast: UI.toast }) : null;
        if (pk) f.querySelector('#nmed').appendChild(pk.el);
        const cx = peoplePicker(f.querySelector('#ncx'), []);
        const who = f.querySelector('#who');
        if (who) {
          let tm = null;
          const look = async () => {
            const box = m.querySelector('#whol');
            try { const items = (await web('assignees', { q: who.value.trim() })).items || [];
              box.innerHTML = items.slice(0, 8).map(x => `<div class="sess" style="cursor:pointer" data-p="${x.id}" data-n="${esc(x.name)}"><div class="t"><b>${esc(x.name)}</b><span>${esc(x.tab)} · ${esc(x.pos || '')} · ${esc(x.branch || '')}</span></div></div>`).join('');
              box.querySelectorAll('[data-p]').forEach(r => r.onclick = () => { execId = +r.dataset.p; who.value = r.dataset.n; box.innerHTML = ''; });
            } catch (e) { box.innerHTML = `<div class="err">${esc(e.message)}</div>`; }
          };
          who.oninput = () => { execId = null; forName = ''; clearTimeout(tm); tm = setTimeout(look, 250); };
          who.onfocus = () => { if (!who.value) look(); };
        }
        let busy = false;
        f.onsubmit = async e => {
          e.preventDefault(); if (busy) return;
          if (pk && pk.busy()) { const er = m.querySelector('#ne'); er.textContent = pk.waitMsg; er.hidden = false; return; }
          busy = true;
          try {
            const d = await web('task_new', { type, dev_kind: type === 'dev' ? devKind : undefined, title: f.title.value, body: f.body.value, due: f.due.value, direction_id: f.dir.value, priority: f.urgent.checked ? 'urgent' : 'normal', exec_emp_id: type === 'dev' ? (f.devx.value || null) : execId, client_op_id: uuid() });
            if (pk && pk.ids().length) { try { await web('media_attach', { task_id: d.id, ids: pk.ids() }); } catch (x) { UI.toast(x.message); } }
            if (cx.ids().length) { try { await web('member_add', { id: d.id, emp_ids: cx.ids() }); } catch (x) { UI.toast(x.message); } }
            UI.toast(t('created') + ' #' + d.id); location.hash = '#task-' + d.id;
          } catch (x) { const er = m.querySelector('#ne'); er.textContent = x.message; er.hidden = false; busy = false; }
        };
      };
      paint();
      if (forName) { const f = m.querySelector('#nf'); if (f) f.title.focus(); }
    }

    // ---------- картка завдання ----------
    async function card(m, id) {
      m.innerHTML = t('loading');
      let tk;
      try { tk = (await web('task', { id })).task; } catch (e) { m.innerHTML = `<div class="err">${esc(e.message)}</div>`; return; }
      const paint = () => {
        const a = tk.actions || [];
        const cur = STEPS.indexOf(tk.status === 'cancelled' ? 'closed' : tk.status);
        const btn = (k, pri) => a.includes(k) ? `<button class="btn ${pri ? 'pri' : ''}" data-a="${k}">${t('a_' + k)}</button>` : '';
        m.innerHTML = `<div><a href="javascript:history.back()" class="bk">${ic('back')} ${t('back')}</a></div>
          <div class="mh"><div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${tpx(tk)}<span class="tn">#${tk.id}</span>${sp(tk.status)}
            ${tk.priority === 'urgent' ? `<span class="pill p-er">${t('urgent')}</span>` : ''}</div><h1 style="margin-top:6px">${esc(tk.title)}</h1></div></div>
          <div class="steps2">${STEPS.map((s, i) => { const mv = MOVE[tk.status + '>' + s], go = mv && a.includes(mv);
            return `<div class="${i < cur ? 'done' : i === cur ? 'cur' : ''}${go ? ' go' : ''}"${go ? ` data-a="${mv}" title="${t('a_' + mv)}"` : ''}>${tk.status === 'cancelled' && s === 'closed' ? t('s_cancelled') : t('s_' + s)}</div>`; }).join('')}</div>
          ${tk.blocker ? `<div class="err"><b>${t('a_blocker')}:</b> ${esc(tk.blocker)}</div>` : ''}
          ${tk.appr && tk.appr.state === 'pending' ? `<div class="card" style="padding:14px 16px;border-color:#F3C08F;background:var(--or-soft);display:flex;flex-direction:column;gap:10px">
              <div><b>${t('ap_pend')}</b> · ${apWho(tk.appr)}<div class="mu" style="font-size:14px;margin-top:2px">${a.includes('appr_ok') ? t('ap_you') : t('ap_banner')}</div></div>
              ${a.includes('appr_ok') ? `<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri" data-a="appr_ok">${t('a_appr_ok')}</button><button class="btn" data-a="appr_no">${t('a_appr_no')}</button><button class="btn" data-a="appr_ask">${t('a_appr_ask')}</button></div>` : ''}</div>`
            : tk.appr && tk.appr.by ? `<div class="mu" style="font-size:14px">${t(tk.appr.state === 'rejected' ? 'ap_rej' : 'ap_done')}: ${esc(tk.appr.by.name)}, ${fdt(tk.appr.at)}</div>` : ''}
          <div class="acts2">${btn('take', 1)}${btn('done', 1)}${btn('accept', 1)}${btn('return')}${btn('reopen')}${btn('reassign')}
            ${a.includes('blocker') ? `<button class="btn" data-a="${tk.blocker ? 'blocker_clear' : 'blocker'}">${t(tk.blocker ? 'a_blocker_clear' : 'a_blocker')}</button>` : ''}${btn('cancel')}</div>
          <div class="tcols"><div style="display:flex;flex-direction:column;gap:14px">
            ${tk.body ? `<div class="card sec"><div style="white-space:pre-wrap">${esc(tk.body)}</div></div>` : ''}
            <div class="card sec" id="tmed" style="display:none"><h2>${t('media')}</h2><div id="tmedb"></div></div>
            <div class="card sec"><h2>${t('chat')}</h2><div class="msgs">${(tk.messages || []).map(x => `<div class="msg ${x.internal ? 'int' : ''}"><div class="mhd"><b>${esc(x.author && x.author.name || '')}</b><span>${fdt(x.at)}</span>${x.internal ? `<span class="pill p-wa">${t('internal_tag')}</span>` : ''}</div><div style="white-space:pre-wrap">${esc(x.text)}</div></div>`).join('') || `<p style="margin:0;color:var(--mu)">—</p>`}</div>
              <form id="mf" style="display:flex;flex-direction:column;gap:8px"><textarea class="in" name="text" rows="2" placeholder="${t('msg_ph')}" style="height:auto;padding:10px 14px"></textarea>
                <div style="display:flex;gap:10px;align-items:center">${tk.can_internal ? `<label class="chk" style="font-size:14px"><input type="checkbox" name="internal"> ${t('internal')}</label>` : ''}<span style="flex:1"></span><button class="btn pri" type="submit">${t('send')}</button></div></form></div>
          </div><div style="display:flex;flex-direction:column;gap:14px">
            <div class="card sec"><div class="kv" style="grid-template-columns:110px 1fr">
              <span>${t('author')}</span><b>${esc(tk.author && tk.author.name || '')}</b>
              <span>${t('exec')}</span><b>${tk.exec ? esc(tk.exec.name) : `<i style="font-weight:400">${t('no_exec')}</i>`}</b>
              <span>${t('coex')}</span><span class="ppc">${(tk.members || []).map(p => `<span class="ppx">${esc(p.name)}${a.includes('members') || p.id === meId() ? `<button type="button" data-mrm="${p.id}" title="${t('rm_q')}">×</button>` : ''}</span>`).join('') || (a.includes('members') ? '' : '—')}${a.includes('members') && !['closed', 'cancelled'].includes(tk.status) ? `<button type="button" class="btn sm" id="madd">+ ${t('coex_add')}</button>` : ''}</span>
              ${tk.due ? `<span>${t('due')}</span><span class="${tk.overdue ? 'od' : ''}">${fd(tk.due)}${tk.overdue ? ' · ' + t('overdue') : ''}</span>` : ''}
              ${tk.direction ? `<span>${t('dir')}</span><span>${esc(tk.direction)}</span>` : ''}
              ${tk.branch ? `<span>${t('branch')}</span><span>${esc(tk.branch)}</span>` : ''}
              <span>${t('created_at')}</span><span>${fdt(tk.created)}</span><span>${t('source')}</span><span>${t('src_' + tk.source)}</span></div></div>
            <div class="card sec"><h2>${t('history')}</h2>${(tk.events || []).slice().reverse().map(e => `<div class="ev"><span>${fdt(e.at)}</span><b>${esc(e.actor || '')}</b>
              <span>${e.kind === 'status' || e.kind === 'create' ? (e.new && e.new.status ? t('s_' + e.new.status) : t('ev_' + e.kind)) : t('ev_' + e.kind)}${e.new && e.new.comment ? ' — ' + esc(e.new.comment) : ''}${e.kind === 'member' && e.new ? (e.new.add ? ' + ' + esc(e.new.add) : ' − ' + esc(e.new.remove || '')) : ''}</span></div>`).join('')}</div>
          </div></div>`;
        m.querySelectorAll('[data-a]').forEach(b => b.onclick = () => act(b.dataset.a));
        loadMedia();
        m.querySelectorAll('[data-mrm]').forEach(b => b.onclick = async () => { if (!confirm(t('rm_q'))) return; try { tk = (await web('member_remove', { id: tk.id, emp_id: +b.dataset.mrm })).task; paint(); UI.toast(t('removed')); } catch (x) { UI.toast(x.message); } });
        const ma = m.querySelector('#madd'); if (ma) ma.onclick = () => UI.modal(`<h2>${t('coex')}</h2><div id="mpk"></div><div class="acts"><button class="btn" data-close>${t('close')}</button><button class="btn pri" id="mok">${t('coex_add')}</button></div>`, (el, close) => {
          const pp = peoplePicker(el.querySelector('#mpk'), []); el.querySelector('#mpk input').focus();
          el.querySelector('#mok').onclick = async () => { if (!pp.ids().length) return; try { tk = (await web('member_add', { id: tk.id, emp_ids: pp.ids() })).task; close(); paint(); UI.toast(t('added')); } catch (x) { UI.toast(x.message); } };
        });
        const mf = m.querySelector('#mf');
        mf.onsubmit = async e => {
          e.preventDefault(); if (!mf.text.value.trim()) return;
          try { tk = (await web('msg_add', { id: tk.id, text: mf.text.value, internal: mf.internal ? mf.internal.checked : false, client_op_id: uuid() })).task; paint(); }
          catch (x) { UI.toast(x.message); }
        };
      };
      const loadMedia = async () => {
        const sec = m.querySelector('#tmed'), box = m.querySelector('#tmedb'); if (!box || !window.ZAMedia) return;
        let items = [];
        try { items = (await web('media_list', { task_id: tk.id })).items || []; } catch (e) { return; }
        const open = !['closed', 'cancelled'].includes(tk.status);
        if (!items.length && !open) return;
        sec.style.display = ''; box.innerHTML = ''; box.style.cssText = 'display:flex;flex-direction:column;gap:10px';
        if (items.length) box.appendChild(ZAMedia.grid(items, async x => { try { await web('media_delete', { id: x.id }); } catch (e) { UI.toast(e.message); } loadMedia(); }));
        if (open) box.appendChild(ZAMedia.picker(web, { toast: UI.toast, onUploaded: async x => { try { await web('media_attach', { task_id: tk.id, ids: [x.id] }); } catch (e) { UI.toast(e.message); } } }).el);
      };
      const move = async (to, extra) => { try { tk = (await web('task_move', Object.assign({ id: tk.id, to }, extra || {}))).task; paint(); ctx.refreshCounts(); } catch (x) { UI.toast(x.message); } };
      const ask = (title, ph, cb) => UI.modal(`<h2>${title}</h2><textarea class="in" id="rt" rows="3" placeholder="${ph}" style="height:auto;padding:10px 14px"></textarea>
          <div class="acts"><button class="btn" data-close>${t('cancel')}</button><button class="btn pri" id="ro">${t('ok')}</button></div>`,
        (el, close) => { el.querySelector('#ro').onclick = () => { const v = el.querySelector('#rt').value.trim(); if (!v) return el.querySelector('#rt').focus(); close(); cb(v); }; });
      const appr = async (decision, comment) => { try { tk = (await web('task_appr', { id: tk.id, decision, comment })).task; paint(); ctx.refreshCounts(); UI.toast(decision === 'ok' ? t('ap_ok_t') : t('sent')); } catch (x) { UI.toast(x.message); } };
      const act = k => {
        if (k === 'appr_ok') return UI.modal(`<h2>${t('a_appr_ok')}</h2><textarea class="in" id="rt" rows="2" placeholder="${t('ap_cmt')}" style="height:auto;padding:10px 14px"></textarea>
            <div class="acts"><button class="btn" data-close>${t('cancel')}</button><button class="btn pri" id="ro">${t('a_appr_ok')}</button></div>`,
          (el, close) => { el.querySelector('#ro').onclick = () => { const v = el.querySelector('#rt').value.trim(); close(); appr('ok', v); }; });
        if (k === 'appr_no') return ask(t('a_appr_no'), t('ap_reason'), v => appr('no', v));
        if (k === 'appr_ask') return ask(t('a_appr_ask'), t('ap_q'), v => appr('ask', v));
        if (k === 'return') return ask(t('a_return'), t('reason_ph'), v => move('return', { comment: v }));
        if (k === 'cancel') return ask(t('a_cancel'), t('reason_ph'), v => move('cancel', { comment: v }));
        if (k === 'blocker') return ask(t('a_blocker'), t('blocker_ph'), v => move('blocker', { comment: v }));
        if (k === 'blocker_clear') return move('blocker', { clear: 'true' });
        if (k === 'reassign') return UI.modal(`<h2>${t('a_reassign')}</h2><label class="f">${t('pick_exec')}<input class="in" id="rq" placeholder="${t('who_ph')}" autocomplete="off"></label><div id="rl" style="margin-top:8px"></div>
            <div class="acts"><button class="btn" data-close>${t('cancel')}</button></div>`, (el, close) => {
          const q = el.querySelector('#rq'), l = el.querySelector('#rl'); let tm = null;
          const look = async () => { try { const qq = q.value.trim().toLowerCase(); const items = tk.type === 'dev' ? ((await web('devs')).items || []).filter(x => !qq || x.name.toLowerCase().includes(qq)) : (await web('assignees', { q: q.value.trim() })).items || [];
            l.innerHTML = items.slice(0, 8).map(x => `<div class="sess" style="cursor:pointer" data-p="${x.id}"><div class="t"><b>${esc(x.name)}</b><span>${esc(x.tab || '')} · ${esc(x.pos || '')}</span></div></div>`).join('');
            l.querySelectorAll('[data-p]').forEach(r => r.onclick = () => { close(); move('reassign', { exec_emp_id: +r.dataset.p }); }); } catch (e) { l.innerHTML = `<div class="err">${esc(e.message)}</div>`; } };
          q.oninput = () => { clearTimeout(tm); tm = setTimeout(look, 250); }; look();
        });
        return move(k);
      };
      paint();
    }

    // ---------- дзвіночок ----------
    async function bell(anchor) {
      const old = document.querySelector('.npop'); if (old) { old.remove(); return; }
      const pop = document.createElement('div'); pop.className = 'npop card'; pop.innerHTML = t('loading');
      document.body.appendChild(pop);
      const r = anchor.getBoundingClientRect(); pop.style.top = (r.bottom + 8) + 'px'; pop.style.right = Math.max(12, innerWidth - r.right) + 'px';
      const off = e => { if (!pop.contains(e.target) && !anchor.contains(e.target)) { pop.remove(); document.removeEventListener('click', off); } };
      setTimeout(() => document.addEventListener('click', off), 0);
      try {
        const items = (await web('notif')).items || [];
        pop.innerHTML = `<div style="display:flex;align-items:center;padding:12px 14px;border-bottom:1px solid var(--bd)"><b>${t('notif')}</b><span style="flex:1"></span><button class="btn sm" id="ra">${t('read_all')}</button></div>
          <div style="max-height:420px;overflow:auto">${items.length ? items.map(n => `<a class="nit ${n.read ? '' : 'un'}" href="${n.task_id ? '#task-' + n.task_id : '#home'}"><span>${esc(n.text)}</span><small>${fdt(n.at)}</small></a>`).join('') : `<p style="padding:14px;margin:0">${t('no_notif')}</p>`}</div>`;
        pop.querySelector('#ra').onclick = async () => { try { await web('notif_read', { all: true }); } catch (e) {} pop.remove(); ctx.refreshCounts(); };
        pop.querySelectorAll('.nit').forEach(a => a.onclick = () => { pop.remove(); setTimeout(ctx.refreshCounts, 800); });
      } catch (e) { pop.innerHTML = `<div class="err">${esc(e.message)}</div>`; }
    }

    return { table, my, board, create, card, bell, t };
  }

  const CSS = `.qn{display:inline-grid;place-items:center;min-width:24px;height:24px;border-radius:7px;background:var(--ink);color:var(--card);font-family:inherit;font-size:13px;margin-right:8px;padding:0 5px}
.wh{padding:14px 18px;border-bottom:1px solid var(--bd)}.wl{padding:10px;display:flex;flex-direction:column;gap:8px}
.qi{display:grid;grid-template-columns:36px minmax(0,1fr) auto;gap:10px;align-items:center;background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:10px 12px}.qi .pos{font-size:20px;font-weight:800;text-align:center}.qb{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}.qb .ico{width:16px;height:16px}
.ppk{display:flex;flex-direction:column;gap:8px}.ppc{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.ppx{display:inline-flex;align-items:center;gap:2px;background:var(--bg);border:1px solid var(--bd);border-radius:999px;padding:3px 4px 3px 12px;font-size:14px;font-weight:600}.ppx button{border:0;background:none;width:24px;height:24px;border-radius:50%;cursor:pointer;color:var(--mu);font-size:15px}.ppx button:hover{background:var(--card);color:var(--ink)}
.tbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}.tbl{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.mu{color:var(--mu);font-size:14px}
.seg{display:flex;background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:3px;gap:2px}.seg button{border:0;background:none;padding:8px 16px;border-radius:9px;font-weight:700;cursor:pointer;color:var(--mu);font-size:14px;display:flex;align-items:center}.seg button.on{background:var(--bg);color:var(--ink);box-shadow:0 1px 2px rgba(0,0,0,.08)}.seg .cn:not(:empty){margin-left:6px;background:var(--or);color:#1B1B1B;border-radius:999px;font-size:11px;padding:1px 7px}
.tw{overflow-x:auto;padding:0}.tt2{width:100%;border-collapse:collapse;min-width:720px}.tt2 th{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mu);text-align:left;padding:12px 14px;background:var(--bg);border-bottom:1px solid var(--bd)}.tt2 td{padding:12px 14px;border-bottom:1px solid var(--bd);vertical-align:middle}.tt2 tbody tr{cursor:pointer}.tt2 tbody tr:hover{background:var(--bg)}.tt2 tbody tr:last-child td{border-bottom:0}
.tl2{color:var(--ink);font-weight:700;text-decoration:none;font-size:15.5px}.tl2:hover{color:var(--or-ink)}.chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:5px}.p-wy{background:var(--or);color:#1B1B1B}
.tavs{display:inline-flex}.tav{border-radius:50%;display:inline-grid;place-items:center;font-weight:800;flex:none;border:2px solid var(--card);margin-left:-7px}.tavs .tav:first-child{margin-left:0}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));overflow:hidden;padding:0}.kpis>div{padding:16px 20px;border-left:1px solid var(--bd);display:flex;flex-direction:column;gap:2px}.kpis>div:first-child{border-left:0}.kpis b{font-size:28px;font-weight:800;line-height:1.1}.kpis span{color:var(--mu);font-size:14px}
.bh .dot{width:9px;height:9px;border-radius:50%}.bh .bl{font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}.bh .bcn{margin-left:auto;background:var(--card);border:1px solid var(--bd);border-radius:999px;font-size:12px;min-width:24px;text-align:center;padding:1px 7px}
.bcard .bt{display:flex;justify-content:space-between;align-items:center;gap:6px}.bcard .bx{font-size:12.5px;color:var(--mu)}.bcard .bx b{color:var(--ink);font-weight:700}.bcard .bf{display:flex;align-items:center;justify-content:space-between;gap:8px}.meta{display:flex;gap:10px;font-size:12.5px;color:var(--mu);align-items:center}.meta span{display:inline-flex;align-items:center;gap:3px}.meta .ico{width:14px;height:14px}
.blk{background:var(--er-bg);color:var(--er);border-radius:8px;padding:6px 8px;font-size:12.5px}.badd{border:1px dashed var(--bd);border-radius:12px;padding:9px;text-align:center;font-size:14px;font-weight:700;color:var(--mu);text-decoration:none}.badd:hover{border-color:var(--or);color:var(--ink)}
.mh{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap}
.tp{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;padding:3px 10px 3px 8px;border-radius:999px;white-space:nowrap}
.tp .ico{width:16px;height:16px}.tp-order{background:#EEE8FD;color:#5B36B8}.tp-it{background:#E4ECFD;color:#2350B8}.tp-aho{background:#E3F4E6;color:#1E6B33}.tp-car{background:var(--or-soft);color:var(--or-ink)}.tp-dev{background:#F1EEE8;color:#4B4B4B}.tp-dk-bug{background:#FDE7E5;color:#B42318}.tp-dk-improve{background:#ECEBE8;color:#3F3F3F}.tp-dk-feature{background:#EDE6FB;color:#5B36B8}
.tn{font-family:"PT Mono",monospace;color:var(--mu);font-size:13px}
.tlist{display:flex;flex-direction:column;gap:8px}
.trow{display:flex;flex-direction:column;gap:6px;padding:14px 16px;background:var(--card);border:1px solid var(--bd);border-radius:14px;text-decoration:none;color:var(--ink)}
.trow:hover{border-color:var(--or)}.trow .tl{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.trow .tl b{font-size:16px}
.trow .tm{display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:13px;color:var(--mu)}
.od{color:var(--er)!important;font-weight:700}
.tabs2 .cn:not(:empty){margin-left:6px;background:var(--or);color:#1B1B1B;border-radius:999px;font-size:11px;padding:1px 7px}
.bd{display:grid;grid-template-columns:repeat(4,minmax(220px,1fr));gap:12px;align-items:stretch;overflow:auto;min-height:calc(100vh - 260px)}
.bcol{background:rgba(0,0,0,.045);border:0;border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:8px;min-height:120px}
.bh{display:flex;align-items:center;gap:8px;font-weight:700;padding:2px 4px}.bh small{color:var(--mu);font-weight:400;margin-left:auto}
.bcard{display:flex;flex-direction:column;gap:8px;padding:12px 13px;border:1px solid var(--bd);border-radius:12px;background:var(--card);text-decoration:none;color:var(--ink);font-size:14px}
.bcard:hover{border-color:var(--or)}.bcard>span{font-size:12px;color:var(--mu)}.bcard .tp{align-self:flex-start}.bm{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.tgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.tcard{padding:16px;display:flex;flex-direction:column;gap:8px;text-align:left;align-items:flex-start;font-size:14px;color:var(--mu)}.tcard.on{border-color:var(--or);box-shadow:0 0 0 3px var(--or-soft)}
.sec .f{font-size:14px}
.bk{display:inline-flex;align-items:center;gap:4px;color:var(--mu);text-decoration:none;font-size:14px}
.steps2{display:flex;gap:4px}.steps2 div{flex:1;text-align:center;font-size:13px;font-weight:700;padding:8px 4px;border-radius:10px;background:var(--card);border:1px solid var(--bd);color:var(--mu)}
.steps2 .go{cursor:pointer;border:1px dashed var(--or);color:var(--ink)}.steps2 .go:hover{background:var(--or-soft)}
.bcard[draggable]{cursor:grab}.bcard.drg{opacity:.4}.bcol.ovr{outline:2px dashed var(--or);outline-offset:-2px;border-radius:14px}
.steps2 .done{background:var(--ok-bg);color:var(--ok);border-color:transparent}.steps2 .cur{background:var(--or);color:#1B1B1B;border-color:var(--or)}
.acts2{display:flex;gap:10px;flex-wrap:wrap}
.tcols{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:14px;align-items:start}
.msgs{display:flex;flex-direction:column;gap:10px}.msg{padding:10px 12px;border-radius:12px;background:var(--bg)}.msg.int{background:var(--wa-bg)}
.mhd{display:flex;gap:8px;align-items:center;font-size:13px;margin-bottom:4px}.mhd span{color:var(--mu)}
.ev{display:flex;flex-direction:column;font-size:13px;padding:6px 0;border-top:1px solid var(--bd)}.ev:first-of-type{border-top:0}.ev span:first-child{color:var(--mu)}
.npop{position:fixed;z-index:60;width:380px;max-width:calc(100vw - 24px);box-shadow:0 12px 40px rgba(0,0,0,.15);overflow:hidden}
.nit{display:flex;flex-direction:column;gap:2px;padding:10px 14px;border-bottom:1px solid var(--bd);text-decoration:none;color:var(--ink);font-size:14px}
.nit.un{background:var(--or-soft)}.nit small{color:var(--mu)}
@media (max-width:1100px){.tcols{grid-template-columns:1fr}.bd{grid-template-columns:repeat(4,240px)}}`;
  const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
  window.ZATasks = { api };
})();
