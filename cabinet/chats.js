// Зеніт-Авто · кабінет · Чати · v1.0
// Три колонки: список чатів · переписка · картка людини / групи. Пошук «кому написати» — кнопка або Ctrl+K з будь-якої сторінки.
(function () {
  'use strict';
  const css = document.createElement('style');
  css.textContent = `.main.zch-main{max-width:none;padding:0;gap:0;height:calc(100vh - 61px);overflow:hidden}
.zch-cab{display:grid;grid-template-columns:340px minmax(0,1fr) 300px;height:100%;min-height:0}
.zch-cab>.l{background:var(--card);border-right:1px solid var(--bd);min-height:0}
.zch-cab>.c{min-width:0;min-height:0;display:flex;flex-direction:column}
.zch-cab>.i{background:var(--card);border-left:1px solid var(--bd);padding:20px;overflow:auto;min-height:0}
.zch-cab>.i[hidden]{display:none}
.zch-cab.noinfo{grid-template-columns:340px minmax(0,1fr)}
@media (max-width:1280px){.zch-cab{grid-template-columns:300px minmax(0,1fr)}.zch-cab>.i{position:fixed;right:0;top:61px;bottom:0;width:300px;z-index:40;box-shadow:-8px 0 24px rgba(0,0,0,.12)}}
@media (max-width:820px){.zch-cab{grid-template-columns:1fr}.zch-cab.open>.l{display:none}.zch-cab:not(.open)>.c{display:none}}`;
  document.head.appendChild(css);

  let CUR = null;
  function mount(m, ctx, route) {
    ZAChat.setLang(ctx.lang);
    if (CUR) { CUR.destroy(); CUR = null; }
    m.classList.add('zch-main');
    m.innerHTML = `<div class="zch-cab"><section class="l"></section><section class="c"></section><aside class="i" hidden></aside></div>`;
    const root = m.firstElementChild, L = root.querySelector('.l'), C = root.querySelector('.c'), I = root.querySelector('.i');
    const narrow = () => window.matchMedia('(max-width:1280px)').matches;
    const api = (a, b) => ctx.web(a, b);
    const list = ZAChat.listView(L, api, { me: ctx.me(), onFind: () => find(ctx), onOpen: id => { location.hash = '#chat-' + id; } });
    let lt = null;
    const listChanged = () => { clearTimeout(lt); lt = setTimeout(() => list.reload(), 400); };
    function open(target) {
      if (CUR) CUR.destroy();
      root.classList.add('open');
      I.hidden = narrow(); I.innerHTML = '';
      CUR = ZAChat.chatView(C, api, target, {
        me: ctx.me(), canOrder: ctx.has('head') || ctx.has('lead') || ctx.has('admin'), infoEl: I,
        onBack: window.matchMedia('(max-width:820px)').matches ? () => { location.hash = '#chats'; } : null,
        onTask: id => { location.hash = '#task-' + id; },
        onOpened: id => { list.setActive(id); if (!/^chat-\d+$/.test(location.hash.slice(1))) history.replaceState(null, '', '#chat-' + id); },
        onListChanged: listChanged, onOpenChat: id => { location.hash = '#chat-' + id; }, onOpenPerson: id => { location.hash = '#chat-e-' + id; },
        onUnread: n => ctx.setUnread(n)
      });
    }
    const mm = /^chat-(e-)?(\d+)$/.exec(route);
    if (mm) open(mm[1] ? { emp_id: +mm[2] } : { chat_id: +mm[2] });
    else { C.innerHTML = `<div class="zch-empty">${ZAChat.t('pick_chat')}</div>`; root.classList.add('noinfo'); I.hidden = true; }
    // без відкритого чату — оновлюємо список і лічильник раз на 5 с
    if (!mm) {
      let top = -1, dead = false;
      const tick = async () => {
        if (dead) return;
        if (document.visibilityState === 'visible') {
          try { const d = await ctx.web('chat_poll', {}); ctx.setUnread(d.unread); if (top >= 0 && d.top !== top) list.reload(); top = d.top; }
          catch (e) { if (e.status === 401 || e.status === 403) { dead = true; return; } }
        }
        if (!dead) setTimeout(tick, 5000);
      };
      setTimeout(tick, 5000);
      CUR = { destroy: () => { dead = true; } };
    }
  }
  function find(ctx, q) {
    ZAChat.setLang(ctx.lang);
    const api = (a, b) => ctx.web(a, b);
    ZAChat.finder(api, { q,
      onPerson: p => { location.hash = '#chat-e-' + p.id; },
      onGroup: id => { location.hash = '#chat-' + id; },
      onNewGroup: () => ZAChat.groupEditor(api, { me: ctx.me(), onDone: id => { location.hash = '#chat-' + id; } }) });
  }
  function leave() { if (CUR) { CUR.destroy(); CUR = null; } const m = document.querySelector('.main.zch-main'); if (m) m.classList.remove('zch-main'); }
  window.ZAChats = { mount, find, leave };
})();
