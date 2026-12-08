// Зеніт-Авто · CRM · кабінет · Табель за місяць + вивантаження в Excel · v1.1
// Дані — з «обліку» (zenit_crm.tabel → discipline_days). Нічого не зберігає.
(function () {
  'use strict';
  const TX = {
    uk: {
      title: 'Табель', lead: 'Відпрацьований час за місяць з відміток «обліку». Наведіть на клітинку — побачите прихід і вихід.',
      excel: 'Завантажити Excel', team: 'Моя команда', all: 'Усі', all_br: 'Усі філії', search: 'ПІБ або табельний №', bad: 'Лише з порушеннями',
      people: 'Людей', h_worked: 'Годин', h_days: 'Днів', h_late: 'Запізн.', h_absent: 'Неявки', h_exc: 'Поважні', h_early: 'Ранні',
      name: 'ПІБ', tab: 'Таб. №', pos: 'Посада', branch: 'Філія', empty: 'Нікого не знайдено', loading: 'Завантаження…',
      dows: ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'нд'], late: 'запізнення', early: 'ранній вихід', min: 'хв', h: 'год', no_out: 'немає виходу',
      legend: 'Позначення', l_work: 'години роботи', l_late: 'запізнення або ранній вихід', l_absent: 'неявка', l_off: 'вихідний', l_hol: 'свято', l_nc: 'без контролю', l_x: 'ще не підключений до «обліку»', l_noout: 'не відмітив вихід',
      k_vacation: 'відпустка', k_sick: 'лікарняний', k_trip: 'відрядження', k_leave: 'відгул', k_unpaid: 'за свій рахунок', k_remote: 'дистанційно', k_other: 'інше',
      x_title: 'Табель обліку робочого часу', x_made: 'Сформовано', x_scope_team: 'команда', total: 'Разом', manager: 'Керівник'
    },
    ru: {
      title: 'Табель', lead: 'Отработанное время за месяц по отметкам «обліку». Наведите на клетку — увидите приход и уход.',
      excel: 'Скачать Excel', team: 'Моя команда', all: 'Все', all_br: 'Все филиалы', search: 'ФИО или табельный №', bad: 'Только с нарушениями',
      people: 'Людей', h_worked: 'Часов', h_days: 'Дней', h_late: 'Опозд.', h_absent: 'Неявки', h_exc: 'Уважит.', h_early: 'Ранние',
      name: 'ФИО', tab: 'Таб. №', pos: 'Должность', branch: 'Филиал', empty: 'Никого не найдено', loading: 'Загрузка…',
      dows: ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'], late: 'опоздание', early: 'ранний уход', min: 'мин', h: 'ч', no_out: 'нет ухода',
      legend: 'Обозначения', l_work: 'часы работы', l_late: 'опоздание или ранний уход', l_absent: 'неявка', l_off: 'выходной', l_hol: 'праздник', l_nc: 'без контроля', l_x: 'ещё не подключён к «обліку»', l_noout: 'не отметил уход',
      k_vacation: 'отпуск', k_sick: 'больничный', k_trip: 'командировка', k_leave: 'отгул', k_unpaid: 'за свой счёт', k_remote: 'удалённо', k_other: 'другое',
      x_title: 'Табель учёта рабочего времени', x_made: 'Сформировано', x_scope_team: 'команда', total: 'Итого', manager: 'Руководитель'
    }
  };
  // короткі позначки як у паперовому табелі
  const CODE = { vacation: 'В', sick: 'ТН', trip: 'ВД', leave: 'ВХ', unpaid: 'НА', remote: 'ДР', other: 'І', A: 'НН', H: 'С', N: '—' };
  const KINDS = ['vacation', 'sick', 'trip', 'leave', 'unpaid', 'remote', 'other'];
  // кольори клітинок (і на екрані, і в Excel)
  const COL = { late: 'FCE3C6', absent: 'F8D0CC', exc: 'D7E6FB', off: 'EEEFF1', hol: 'E6E0F5', noout: 'FFF1B8', head: 'F3F4F6' };

  const CSS = `.ts-bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:12px}
.ts-mo{display:flex;align-items:center;gap:4px;background:var(--card);border:1px solid var(--bd);border-radius:12px;height:44px;padding:0 4px}
.ts-mo b{min-width:150px;text-align:center;font-size:15px}.ts-mo button{width:36px;height:36px;border:0;background:none;border-radius:8px;cursor:pointer;font-size:18px;color:var(--ink)}.ts-mo button:hover{background:var(--bg)}
.ts-seg{display:flex;background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:3px;height:44px}.ts-seg button{border:0;background:none;padding:0 14px;border-radius:9px;font-weight:700;cursor:pointer;color:var(--mu);font-size:14px}.ts-seg button.on{background:var(--or);color:#1B1B1B}
.ts-sum{display:flex;gap:18px;flex-wrap:wrap;font-size:14px;color:var(--mu);margin-bottom:10px}.ts-sum b{color:var(--ink)}
.ts-wrap{overflow:auto;max-height:calc(100vh - 300px);background:var(--card);border:1px solid var(--bd);border-radius:14px}
.ts{border-collapse:separate;border-spacing:0;font-size:12px}
.ts th,.ts td{border-right:1px solid var(--bd);border-bottom:1px solid var(--bd);padding:0;text-align:center;white-space:nowrap}
.ts thead th{position:sticky;top:0;background:var(--card);z-index:2;font-weight:700;height:40px;line-height:1.15}
.ts thead th small{display:block;font-weight:400;color:var(--mu);font-size:11px}
.ts thead th.we{color:var(--mu)}
.ts .nm{position:sticky;left:0;background:var(--card);z-index:1;text-align:left;padding:6px 10px;min-width:230px;max-width:230px;overflow:hidden;text-overflow:ellipsis}
.ts thead .nm{z-index:3}
.ts .nm a{color:var(--ink);text-decoration:none;font-weight:700;font-size:13px}.ts .nm a:hover{color:var(--or)}.ts .nm span{display:block;color:var(--mu);font-size:11px;overflow:hidden;text-overflow:ellipsis}
.ts td.d{width:42px;min-width:42px;height:38px;font-variant-numeric:tabular-nums}
.ts td.late{background:#${COL.late}}.ts td.abs{background:#${COL.absent};color:#B42318;font-weight:700}.ts td.exc{background:#${COL.exc};color:#1D4ED8;font-weight:700}
.ts td.off{background:#${COL.off}}.ts td.hol{background:#${COL.hol};color:#5B21B6;font-weight:700}.ts td.nc{color:var(--mu)}.ts td.noout{background:#${COL.noout}}.ts td.fut{color:var(--mu)}
.ts td.tt{min-width:58px;padding:0 6px;font-weight:700;background:var(--bg)}.ts th.tt{min-width:58px;padding:0 6px}.ts td.tt.red{color:var(--er)}
.ts tr:hover td.d,.ts tr:hover td.nm{box-shadow:inset 0 0 0 9999px rgba(240,116,35,.06)}
.ts-lg{display:flex;gap:14px;flex-wrap:wrap;margin-top:12px;font-size:13px;color:var(--mu);align-items:center}.ts-lg i{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:20px;border-radius:5px;margin-right:5px;font-style:normal;font-weight:700;font-size:11px;border:1px solid var(--bd)}`;
  let cssOn = false;

  function mount(m, ctx, opt) {
    opt = opt || {};
    const { web, esc, ic, lang } = ctx;
    const t = k => TX[lang()][k] || TX.uk[k] || k;
    if (!cssOn) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); cssOn = true; }
    const st = mount.st || (mount.st = { month: null, scope: '', branch: '', q: '', bad: false });
    let D = null;
    const hm = x => x ? `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}` : '';
    const moName = ym => { const [y, mo] = ym.split('-').map(Number); const s = new Date(y, mo - 1, 1).toLocaleDateString(lang() === 'ru' ? 'ru-RU' : 'uk-UA', { month: 'long', year: 'numeric' }); return s.charAt(0).toUpperCase() + s.slice(1).replace(/\s*р\.$|\s*г\.$/, ''); };
    const shift = (ym, n) => { const [y, mo] = ym.split('-').map(Number); const d = new Date(y, mo - 1 + n, 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; };
    // клітинка → { cls, txt, tip }
    const cell = (x, day) => {
      const [w, a, l, late, early, fl] = x;
      const dd = `${String(day.d).padStart(2, '0')}.${D.month.slice(5)}`;
      if (fl === 'O') return { cls: 'off', txt: '', tip: dd };
      if (fl === 'H') return { cls: 'hol', txt: CODE.H, tip: `${dd} · ${day.hol || t('l_hol')}` };
      if (fl === 'N') return { cls: 'nc', txt: a ? hm(w) || '·' : CODE.N, tip: `${dd} · ${t('l_nc')}${a ? ` · ${a}–${l || '…'}` : ''}` };
      if (fl === 'A') return { cls: 'abs', txt: CODE.A, tip: `${dd} · ${t('l_absent')}` };
      if (fl === 'F') return { cls: 'fut', txt: '', tip: dd };
      if (fl === 'X') return { cls: 'fut', txt: '', tip: `${dd} · ${t('l_x')}` };
      if (KINDS.includes(fl)) return { cls: 'exc', txt: CODE[fl], tip: `${dd} · ${t('k_' + fl)}` };
      if (!a) return { cls: '', txt: '', tip: dd };
      const past = `${D.month}-${String(day.d).padStart(2, '0')}` < D.today;
      const tip = `${dd} · ${a}–${l || '…'}${w ? ` · ${Math.floor(w / 60)} ${t('h')} ${w % 60} ${t('min')}` : ''}${late ? ` · ${t('late')} ${late} ${t('min')}` : ''}${early ? ` · ${t('early')} ${early} ${t('min')}` : ''}${!l && past ? ` · ${t('no_out')}` : ''}`;
      if (!l && past) return { cls: 'noout', txt: a, tip };
      return { cls: late || early ? 'late' : '', txt: w ? hm(w) : a, tip };
    };
    const filtered = () => {
      const q = st.q.toLowerCase();
      return (D.rows || []).filter(r => (!q || r.name.toLowerCase().includes(q) || String(r.tab) === q) && (!st.bad || r.tot.late || r.tot.absent || r.tot.early));
    };

    const shell = () => {
      m.innerHTML = opt.embedded ? `<div style="display:flex;gap:10px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap"><div class="ts-bar" id="bar" style="margin:0"></div><button class="btn pri" id="xl" disabled>${ic('down') || ''} ${t('excel')}</button></div><div id="tb" style="margin-top:12px">${t('loading')}</div>`
        : `<div class="mh"><div><h1>${t('title')}</h1><p class="lead" style="margin:4px 0 0">${t('lead')}</p></div><button class="btn pri" id="xl" disabled>${ic('down') || ''} ${t('excel')}</button></div>
        <div class="ts-bar" id="bar"></div><div id="tb">${t('loading')}</div>`;
      m.querySelector('#xl').onclick = excel;
    };
    const bar = () => {
      const b = m.querySelector('#bar');
      b.innerHTML = `<div class="ts-mo"><button id="pm" title="‹">‹</button><b>${moName(D.month)}</b><button id="nm" title="›">›</button></div>
        ${D.can_all && D.has_team ? `<div class="ts-seg"><button data-sc="team" class="${D.scope === 'team' ? 'on' : ''}">${t('team')}</button><button data-sc="all" class="${D.scope === 'all' ? 'on' : ''}">${t('all')}</button></div>` : ''}
        ${(D.branches || []).length > 1 ? `<select class="in" id="br" style="width:auto"><option value="">${t('all_br')}</option>${D.branches.map(x => `<option value="${x.id}" ${String(st.branch) === String(x.id) ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>` : ''}
        <input class="in" id="q" placeholder="${t('search')}" value="${esc(st.q)}" style="width:240px">
        <label class="chk" style="height:44px"><input type="checkbox" id="bad" ${st.bad ? 'checked' : ''}> ${t('bad')}</label>`;
      b.querySelector('#pm').onclick = () => { st.month = shift(D.month, -1); load(); };
      b.querySelector('#nm').onclick = () => { st.month = shift(D.month, 1); load(); };
      b.querySelectorAll('[data-sc]').forEach(x => x.onclick = () => { st.scope = x.dataset.sc; st.branch = ''; load(); });
      const br = b.querySelector('#br'); if (br) br.onchange = () => { st.branch = br.value; load(); };
      let tm = null; b.querySelector('#q').oninput = e => { clearTimeout(tm); tm = setTimeout(() => { st.q = e.target.value.trim(); table(); }, 200); };
      b.querySelector('#bad').onchange = e => { st.bad = e.target.checked; table(); };
    };
    const table = () => {
      const rows = filtered(), box = m.querySelector('#tb');
      const s = rows.reduce((a, r) => { a.w += r.tot.worked; a.l += r.tot.late; a.a += r.tot.absent; a.e += r.tot.excused; return a; }, { w: 0, l: 0, a: 0, e: 0 });
      box.innerHTML = `<div class="ts-sum"><span>${t('people')}: <b>${rows.length}</b></span><span>${t('h_worked')}: <b>${hm(s.w) || 0}</b></span><span>${t('h_late')}: <b>${s.l}</b></span><span>${t('h_absent')}: <b>${s.a}</b></span><span>${t('h_exc')}: <b>${s.e}</b></span></div>
        ${rows.length ? `<div class="ts-wrap"><table class="ts"><thead><tr><th class="nm">${t('name')}</th>
          ${D.days.map(d => `<th class="${d.dow >= 6 || d.hol ? 'we' : ''}" ${d.hol ? `title="${esc(d.hol)}"` : ''}>${d.d}<small>${t('dows')[d.dow - 1]}</small></th>`).join('')}
          <th class="tt">${t('h_worked')}</th><th class="tt">${t('h_days')}</th><th class="tt">${t('h_late')}</th><th class="tt">${t('h_early')}</th><th class="tt">${t('h_absent')}</th><th class="tt">${t('h_exc')}</th></tr></thead>
          <tbody>${rows.map(r => `<tr><td class="nm"><a href="#person-${r.id}">${esc(r.name)}</a><span>${esc(r.tab)} · ${esc(r.pos || '')}${D.scope === 'all' && !st.branch ? ' · ' + esc(r.branch || '') : ''}</span></td>
            ${r.days.map((x, i) => { const c = cell(x, D.days[i]); return `<td class="d ${c.cls}" title="${esc(c.tip)}">${esc(c.txt)}</td>`; }).join('')}
            <td class="tt">${hm(r.tot.worked) || '0'}</td><td class="tt">${r.tot.days}</td><td class="tt ${r.tot.late ? 'red' : ''}">${r.tot.late || ''}</td><td class="tt ${r.tot.early ? 'red' : ''}">${r.tot.early || ''}</td>
            <td class="tt ${r.tot.absent ? 'red' : ''}">${r.tot.absent || ''}</td><td class="tt">${r.tot.excused || ''}</td></tr>`).join('')}</tbody></table></div>` : `<div class="card sec"><p style="margin:0">${t('empty')}</p></div>`}
        <div class="ts-lg"><b style="color:var(--ink)">${t('legend')}:</b>
          <span><i>8:05</i>${t('l_work')}</span><span><i style="background:#${COL.late}">8:05</i>${t('l_late')}</span><span><i style="background:#${COL.noout}">9:02</i>${t('l_noout')}</span>
          <span><i style="background:#${COL.absent};color:#B42318">${CODE.A}</i>${t('l_absent')}</span><span><i style="background:#${COL.off}"></i>${t('l_off')}</span><span><i style="background:#${COL.hol};color:#5B21B6">${CODE.H}</i>${t('l_hol')}</span>
          ${KINDS.map(k => `<span><i style="background:#${COL.exc};color:#1D4ED8">${CODE[k]}</i>${t('k_' + k)}</span>`).join('')}<span><i>${CODE.N}</i>${t('l_nc')}</span></div>`;
      m.querySelector('#xl').disabled = !rows.length;
    };
    const load = async () => {
      const box = m.querySelector('#tb'); box.innerHTML = t('loading');
      try { D = await web('tabel', { month: st.month || '', scope: st.scope, branch_id: st.branch }); }
      catch (e) { box.innerHTML = `<div class="err">${esc(e.message)}</div>`; return; }
      st.month = D.month; st.scope = D.scope;
      bar(); table();
    };

    // ---------- Excel ----------
    function excel() {
      if (!D || !window.ZAXlsx) return;
      const rows = filtered(), N = D.days.length;
      const B = { border: 1, al: 'center' };
      const sTitle = { b: 1, sz: 14 }, sHead = Object.assign({ b: 1, fill: COL.head, wrap: 1 }, B), sHeadL = { b: 1, fill: COL.head, border: 1, wrap: 1 };
      const sTime = Object.assign({ num: '[h]:mm' }, B), sTot = Object.assign({ b: 1, num: '[h]:mm', fill: COL.head }, B), sTotN = Object.assign({ b: 1, fill: COL.head }, B);
      const brName = st.branch ? ((D.branches || []).find(x => String(x.id) === String(st.branch)) || {}).name : '';
      const out = [];
      out.push([{ v: `${t('x_title')} — ${moName(D.month)}`, s: sTitle }]);
      out.push([`${D.scope === 'team' ? t('team') : t('all')}${brName ? ' · ' + brName : ''} · ${t('x_made')}: ${new Date().toLocaleString(lang() === 'ru' ? 'ru-RU' : 'uk-UA')}`]);
      out.push([]);
      const h1 = [{ v: '№', s: sHead }, { v: t('tab'), s: sHead }, { v: t('name'), s: sHeadL }, { v: t('pos'), s: sHeadL }, { v: t('branch'), s: sHeadL }];
      const h2 = [{ v: '', s: sHead }, { v: '', s: sHead }, { v: '', s: sHeadL }, { v: '', s: sHeadL }, { v: '', s: sHeadL }];
      D.days.forEach(d => { const we = d.dow >= 6 || d.hol; h1.push({ v: d.d, s: Object.assign({}, sHead, we ? { fill: COL.off } : {}) }); h2.push({ v: t('dows')[d.dow - 1], s: Object.assign({}, sHead, { b: 0 }, we ? { fill: COL.off } : {}) }); });
      [t('h_worked'), t('h_days'), t('h_late'), t('late') + ', ' + t('min'), t('h_early'), t('h_absent'), t('h_exc')].forEach(x => { h1.push({ v: x, s: sHead }); h2.push({ v: '', s: sHead }); });
      out.push(h1, h2);
      rows.forEach((r, i) => {
        const row = [{ v: i + 1, s: B }, { v: String(r.tab), s: B }, { v: r.name, s: { border: 1 } }, { v: r.pos || '', s: { border: 1 } }, { v: r.branch || '', s: { border: 1 } }];
        r.days.forEach((x, j) => {
          const c = cell(x, D.days[j]), [w] = x;
          const fill = { late: COL.late, abs: COL.absent, exc: COL.exc, off: COL.off, hol: COL.hol, noout: COL.noout }[c.cls];
          if (w && ['', 'late', 'nc'].includes(c.cls)) row.push({ v: w / 1440, s: Object.assign({}, sTime, fill ? { fill } : {}) });
          else row.push({ v: c.txt, s: Object.assign({}, B, fill ? { fill } : {}, c.cls === 'abs' ? { b: 1, color: 'B42318' } : c.cls === 'exc' ? { b: 1, color: '1D4ED8' } : {}) });
        });
        row.push({ v: r.tot.worked / 1440, s: sTot }, { v: r.tot.days, s: sTotN }, { v: r.tot.late, s: sTotN }, { v: r.tot.late_min, s: sTotN }, { v: r.tot.early, s: sTotN }, { v: r.tot.absent, s: sTotN }, { v: r.tot.excused, s: sTotN });
        out.push(row);
      });
      out.push([]);
      out.push([{ v: t('legend') + ':', s: { b: 1 } }]);
      const lg = [[CODE.A, t('l_absent'), COL.absent], ['', t('l_late'), COL.late], ['', t('l_noout'), COL.noout], ['', t('l_off'), COL.off], [CODE.H, t('l_hol'), COL.hol]]
        .concat(KINDS.map(k => [CODE[k], t('k_' + k), COL.exc])).concat([[CODE.N, t('l_nc'), '']]);
      lg.forEach(x => out.push(['', '', '', '', '', { v: x[0], s: Object.assign({}, B, x[2] ? { fill: x[2] } : {}) }, x[1]]));
      const cols = [5, 8, 32, 24, 14].concat(D.days.map(() => 6.2)).concat([9, 6, 8, 9, 7, 7, 8]);
      const last = ZAXlsx.colName(4 + N + 7);
      const fn = `Tabel_${D.month}${D.scope === 'team' ? '_komanda' : ''}${brName ? '_' + brName.replace(/[^\p{L}\p{N}]+/gu, '_') : ''}.xlsx`;
      ZAXlsx.save(fn, { name: `${t('title')} ${D.month}`, rows: out, cols, freeze: { row: 5, col: 3 }, merges: [`A1:${last}1`, `A2:${last}2`], heights: { 3: 22, 4: 16 } });
    }

    shell(); load();
  }
  window.ZATabel = { mount };
})();
