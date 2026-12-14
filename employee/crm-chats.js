// Зеніт-Авто · застосунок працівника · вкладка «Чати» · v1.0
// Список чатів → чат на весь екран. «+» — пошук «кому написати». Push веде прямо в чат (#chat-N).
(function () {
  'use strict';
  if (!window.ZACRM || !window.ZAChat) return;
  const { call, L } = ZACRM._;
  const css = document.createElement('style');
  css.textContent = `.zch-mpg{position:fixed;inset:0;z-index:86;background:var(--bg);display:flex;flex-direction:column;height:100dvh}
.zch-mpg .zch-chat{height:100%}.zch-mpg .zch-hd{padding-top:calc(10px + env(safe-area-inset-top))}
.zch-mlist{display:flex;flex-direction:column;min-height:calc(100dvh - 150px)}`;
  document.head.appendChild(css);
  ZAChat.setLang(L);

  let CUR = null, LIST = null, VS = null, BT = null;
  const api = S => (a, b) => call(S.token, a, b);
  const isHead = () => { try { return localStorage.getItem('zacrm-head') === '1'; } catch (e) { return false; } };
  const me = S => S && S.employee && S.employee.id;

  function setBadge(n) {
    const b = document.querySelector('.tabbar [data-tab=chats]'); if (!b) return;
    let s = b.querySelector('.zt-bd'); if (!s) { s = document.createElement('span'); s.className = 'zt-bd'; b.style.position = 'relative'; b.appendChild(s); }
    s.textContent = n > 99 ? '99+' : (n || ''); s.style.display = n ? '' : 'none';
  }
  let DEAD = null;
  async function badge(S) {
    if (!S || !S.token || S.pending) return;
    if (S.token === DEAD) return;
    try { setBadge((await call(S.token, 'chat_poll', {})).unread); } catch (e) { if (e.status === 401 || e.status === 403) DEAD = S.token; }  // токен не діє — більше не питаємо
  }

  function openChat(S, target) {
    if (CUR) CUR.close();
    const pg = document.createElement('div'); pg.className = 'zch-mpg'; document.body.appendChild(pg);
    const close = () => { cv.destroy(); pg.remove(); CUR = null; if (LIST) LIST.reload(); badge(S); };
    const cv = ZAChat.chatView(pg, api(S), target, {
      mobile: true, me: me(S), canOrder: isHead(),
      onBack: close,
      onTask: id => { if (ZACRM.taskOpen) ZACRM.taskOpen(S, id, () => {}); },
      onOpenChat: id => openChat(S, { chat_id: id }), onOpenPerson: id => openChat(S, { emp_id: id }),
      onListChanged: () => {}, onUnread: n => setBadge(n)
    });
    CUR = { close };
    // системна кнопка «назад» закриває чат
    history.pushState({ zch: 1 }, '');
  }
  window.addEventListener('popstate', () => { if (CUR) CUR.close(); });

  function finder(S) {
    ZAChat.finder(api(S), { mobile: true,
      onPerson: p => openChat(S, { emp_id: p.id }), onGroup: id => openChat(S, { chat_id: id }),
      onNewGroup: () => ZAChat.groupEditor(api(S), { mobile: true, me: me(S), onDone: id => openChat(S, { chat_id: id }) }) });
  }

  function view(v, S) {
    VS = S;
    v.innerHTML = '<div class="zch-mlist"></div>';
    LIST = ZAChat.listView(v.firstElementChild, api(S), { mobile: true, me: me(S), onFind: () => finder(S), onOpen: id => openChat(S, { chat_id: id }) });
    const hm = /^#chat-(\d+)/.exec(location.hash);
    if (hm) { history.replaceState(null, '', location.pathname + location.search); openChat(S, { chat_id: +hm[1] }); }
    badge(S);
  }
  // лічильник раз на 30 с, поки застосунок відкритий
  clearInterval(BT);
  BT = setInterval(() => { if (VS && document.visibilityState === 'visible' && !CUR) { badge(VS); if (LIST && document.querySelector('.zch-mlist')) LIST.reload(); } }, 30000);
  window.addEventListener('hashchange', () => { const hm = /^#chat-(\d+)/.exec(location.hash); if (!hm) return; if (!VS) return location.reload(); history.replaceState(null, '', location.pathname + location.search); openChat(VS, { chat_id: +hm[1] }); });

  Object.assign(window.ZACRM, { chatsView: view, chatsLabel: () => (L() === 'ru' ? 'Чаты' : 'Чати'), chatsBadge: S => { VS = S; return badge(S); }, chatFind: finder, chatWith: (S, empId) => openChat(S, { emp_id: empId }) });
})();
