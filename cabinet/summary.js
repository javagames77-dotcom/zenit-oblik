// Зеніт-Авто · CRM · кабінет · Зведення керівника · v1.0
// Тиждень / місяць по команді (керівництво — по всіх): завдання, напрями, завантаження людей, дисципліна, що чекає рішення.
(function () {
  'use strict';
  const TX = {
    uk: {
      title: 'Зведення', week: '7 днів', month: 'Місяць', team: 'Моя команда', all: 'Усі', loading: 'Завантаження…',
      k_open: 'Відкрито', k_new: 'Ще не взяли', k_check: 'На перевірці', k_over: 'Прострочено', k_blk: 'Блокери', k_closed: 'Закрито за період', k_avg: 'Середній строк', k_ontime: 'Вчасно', days: 'дн.',
      by_dir: 'Відкриті завдання за напрямами', by_type: 'За видами', blockers: 'Блокери', overdue: 'Прострочені', decide: 'Чекають вашого рішення', decide_hint: 'прийняти роботу або призначити виконавця',
      load: 'Завантаження людей', load_hint: 'відкриті завдання · прострочені · закрито за період', disc: 'Дисципліна за період', people: 'людей', late: 'Запізнень', absent: 'Неявок', early: 'Ранніх виходів', min: 'хв', h: 'год',
      worked: 'Відпрацьовано', none: 'Немає', no_dir: 'Без напряму', disc_all: 'По всьому підприємству — у «Табелі».', more: 'ще',
      t_order: 'Доручення', t_it: 'Заявки IT', t_aho: 'Заявки АГЧ', t_car: 'Ремонт машин', t_dev: 'Доробки 1С / сайту',
      s_new: 'Нова', s_work: 'В роботі', s_check: 'На перевірці', due: 'строк', no_exec: 'без виконавця', period: 'Період'
    },
    ru: {
      title: 'Сводка', week: '7 дней', month: 'Месяц', team: 'Моя команда', all: 'Все', loading: 'Загрузка…',
      k_open: 'Открыто', k_new: 'Ещё не взяли', k_check: 'На проверке', k_over: 'Просрочено', k_blk: 'Блокеры', k_closed: 'Закрыто за период', k_avg: 'Средний срок', k_ontime: 'В срок', days: 'дн.',
      by_dir: 'Открытые задачи по направлениям', by_type: 'По видам', blockers: 'Блокеры', overdue: 'Просроченные', decide: 'Ждут вашего решения', decide_hint: 'принять работу или назначить исполнителя',
      load: 'Загрузка людей', load_hint: 'открытые задачи · просроченные · закрыто за период', disc: 'Дисциплина за период', people: 'человек', late: 'Опозданий', absent: 'Неявок', early: 'Ранних уходов', min: 'мин', h: 'ч',
      worked: 'Отработано', none: 'Нет', no_dir: 'Без направления', disc_all: 'По всему предприятию — в «Табеле».', more: 'ещё',
      t_order: 'Поручения', t_it: 'Заявки IT', t_aho: 'Заявки АХО', t_car: 'Ремонт машин', t_dev: 'Доработки 1С / сайта',
      s_new: 'Новая', s_work: 'В работе', s_check: 'На проверке', due: 'срок', no_exec: 'без исполнителя', period: 'Период'
    }
  };
  const CSS = `.kpis.k8{grid-template-columns:repeat(8,minmax(0,1fr))}.kpis.k8>div{padding:14px 16px}.kpis.k8 b{font-size:24px}@media (max-width:1300px){.kpis.k8{grid-template-columns:repeat(4,1fr)}.kpis.k8>div:nth-child(5){border-left:0}.kpis.k8>div:nth-child(n+5){border-top:1px solid var(--bd)}}
.sv-g{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:14px;align-items:start}@media (max-width:1100px){.sv-g{grid-template-columns:1fr}}
.sv-c{display:flex;flex-direction:column;gap:14px}.sv-b{padding:16px 18px}.sv-b h2{margin:0 0 12px;font-size:17px}.sv-b h2 small{font-weight:400;color:var(--mu);font-size:13px;margin-left:6px}
.bars{display:flex;flex-direction:column;gap:9px}.bar{display:grid;grid-template-columns:minmax(120px,190px) 1fr 40px;gap:10px;align-items:center;font-size:14px}.bar .tr{height:10px;background:var(--bg);border-radius:999px;overflow:hidden}.bar .tr i{display:block;height:100%;background:var(--or);border-radius:999px}.bar b{text-align:right}
.sv-l{display:flex;flex-direction:column}.sv-l a{display:flex;gap:10px;align-items:baseline;padding:9px 0;border-top:1px solid var(--bd);color:var(--ink);text-decoration:none;font-size:14.5px}.sv-l a:first-child{border-top:0}.sv-l a:hover b{color:var(--or-ink)}.sv-l a span{color:var(--mu);font-size:12.5px;white-space:nowrap}.sv-l a b{font-weight:600;flex:1;min-width:0}
.sv-p{display:grid;grid-template-columns:32px minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 0;border-top:1px solid var(--bd);text-decoration:none;color:var(--ink)}.sv-p:first-of-type{border-top:0}.sv-p .nm{font-weight:600;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sv-p .nm small{display:block;font-weight:400;color:var(--mu);font-size:12px}
.sv-p .ld{height:6px;background:var(--bg);border-radius:999px;overflow:hidden;margin-top:4px}.sv-p .ld i{display:block;height:100%;background:var(--ink)}.sv-p .nn{font-size:13px;color:var(--mu);white-space:nowrap;text-align:right}.sv-p .nn b{color:var(--ink);font-size:15px}
.sv-d{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:10px}.sv-d div{background:var(--bg);border-radius:12px;padding:10px 12px}.sv-d b{display:block;font-size:20px}.sv-d span{font-size:12.5px;color:var(--mu)}`;
  let cssOn = false;

  function mount(m, ctx) {
    const { web, esc, lang } = ctx;
    const t = k => TX[lang()][k] || TX.uk[k] || k;
    if (!cssOn) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); cssOn = true; }
    const st = mount.st || (mount.st = { period: 'week', scope: '' });
    const PAL = [['#1B1B1B', '#fff'], ['#2350B8', '#fff'], ['#E36A1C', '#fff'], ['#1E6B33', '#fff'], ['#5B36B8', '#fff'], ['#0F766E', '#fff']];
    const av = (name, sz) => { const w = (name || '').trim().split(/\s+/); const ini = ((w[0] || '')[0] || '') + ((w[1] || '')[0] || ''); let h = 0; for (const c of name || '') h = (h * 31 + c.charCodeAt(0)) >>> 0; const c = PAL[h % PAL.length];
      return `<span class="tav" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * .38)}px;background:${c[0]};color:${c[1]};margin:0">${esc(ini.toUpperCase())}</span>`; };
    const fd = d => d ? d.slice(8, 10) + '.' + d.slice(5, 7) : '';
    const list = (arr, extra) => arr.length ? `<div class="sv-l">${arr.map(x => `<a href="#task-${x.id}"><span>#${x.id}</span><b>${esc(x.title)}</b><span>${extra(x)}</span></a>`).join('')}</div>` : `<p style="margin:0;color:var(--mu)">${t('none')}</p>`;
    const bars = (arr, name) => { const mx = Math.max(1, ...arr.map(x => x.n)); return arr.length ? `<div class="bars">${arr.map(x => `<div class="bar"><span>${esc(name(x))}</span><span class="tr"><i style="width:${Math.round(x.n / mx * 100)}%"></i></span><b>${x.n}</b></div>`).join('')}</div>` : `<p style="margin:0;color:var(--mu)">${t('none')}</p>`; };

    const paint = D => {
      const k = D.kpi, cell = (n, l, c) => `<div><b style="color:${c || 'var(--ink)'}">${n}</b><span>${l}</span></div>`;
      const mxL = Math.max(1, ...D.load.map(x => x.open));
      m.innerHTML = `<div class="mh"><div><h1>${t('title')}</h1><p class="lead" style="margin:4px 0 0">${t('period')}: ${fd(D.from)} – ${fd(D.to)}</p></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap"><div class="seg" id="sp">${['week', 'month'].map(p => `<button data-p="${p}" class="${D.period === p ? 'on' : ''}">${t(p)}</button>`).join('')}</div>
          ${D.can_all && D.has_team ? `<div class="seg" id="ss">${['team', 'all'].map(p => `<button data-s="${p}" class="${D.scope === p ? 'on' : ''}">${t(p)}</button>`).join('')}</div>` : ''}</div></div>
        <div class="card kpis k8">${cell(k.open, t('k_open'))}${cell(k.new, t('k_new'), '#B45309')}${cell(k.check, t('k_check'), '#2350B8')}${cell(k.overdue, t('k_over'), k.overdue ? 'var(--er)' : '')}${cell(k.blockers, t('k_blk'), k.blockers ? 'var(--er)' : '')}
          ${cell(k.closed, t('k_closed'), 'var(--ok)')}${cell(k.avg_days != null ? String(k.avg_days).replace('.', ',') + ' ' + t('days') : '—', t('k_avg'))}${cell(k.ontime != null ? k.ontime + '%' : '—', t('k_ontime'))}</div>
        <div class="sv-g"><div class="sv-c">
          <section class="card sv-b"><h2>${t('by_dir')}</h2>${bars(D.by_dir, x => x.name === '—' ? t('no_dir') : (lang() === 'ru' ? x.name_ru : x.name))}
            <h2 style="margin-top:18px">${t('by_type')}</h2>${bars(D.by_type, x => t('t_' + x.type))}</section>
          <section class="card sv-b"><h2>${t('decide')}<small>${t('decide_hint')}</small></h2>${list(D.decide, x => x.status === 'check' ? t('s_check') : t('no_exec'))}</section>
          <section class="card sv-b"><h2>${t('overdue')}</h2>${list(D.overdue, x => `${t('due')} ${fd(x.due)} · ${esc(x.exec ? x.exec.name.split(' ').slice(0, 2).join(' ') : t('no_exec'))}`)}</section>
          <section class="card sv-b"><h2>${t('blockers')}</h2>${list(D.blockers, x => esc((x.blocker || '').slice(0, 60)))}</section>
        </div><aside class="sv-c">
          <section class="card sv-b"><h2>${t('load')}<small>${t('load_hint')}</small></h2>${D.load.length ? D.load.map(p => `<a class="sv-p" href="#person-${p.id}">${av(p.name, 32)}<div style="min-width:0"><div class="nm">${esc(p.name)}<small>${esc(p.pos || '')}</small></div><div class="ld"><i style="width:${Math.round(p.open / mxL * 100)}%"></i></div></div>
              <div class="nn"><b>${p.open}</b> · <span style="color:${p.overdue ? 'var(--er)' : 'inherit'}">${p.overdue}</span> · ${p.closed}</div></a>`).join('') : `<p style="margin:0;color:var(--mu)">${t('none')}</p>`}</section>
          <section class="card sv-b"><h2>${t('disc')}</h2>${D.disc ? `<div class="sv-d"><div><b style="color:${D.disc.late ? 'var(--er)' : 'inherit'}">${D.disc.late}</b><span>${t('late')} · ${D.disc.late_min} ${t('min')}</span></div>
              <div><b style="color:${D.disc.absent ? 'var(--er)' : 'inherit'}">${D.disc.absent}</b><span>${t('absent')}</span></div><div><b>${D.disc.early}</b><span>${t('early')}</span></div>
              <div><b>${Math.round(D.disc.worked_min / 60)} ${t('h')}</b><span>${t('worked')} · ${D.disc.people} ${t('people')}</span></div></div>
              ${D.disc.top.map(p => `<a class="sv-p" href="#person-${p.id}">${av(p.name, 28)}<div class="nm">${esc(p.name)}</div><div class="nn">${p.late ? `${p.late} × ${p.late_min} ${t('min')}` : ''}${p.late && p.absent ? ' · ' : ''}${p.absent ? `<span style="color:var(--er)">${p.absent} ${t('absent').toLowerCase()}</span>` : ''}</div></a>`).join('')}`
            : `<p style="margin:0;color:var(--mu);font-size:14px">${t('disc_all')}</p>`}</section>
        </aside></div>`;
      m.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { st.period = b.dataset.p; load(); });
      m.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { st.scope = b.dataset.s; load(); });
    };
    const load = async () => {
      try { const D = await web('summary', { period: st.period, scope: st.scope }); st.scope = D.scope; paint(D); }
      catch (e) { m.innerHTML = `<div class="err">${esc(e.message)}</div>`; }
    };
    m.innerHTML = t('loading'); load();
  }
  window.ZASummary = { mount };
})();
