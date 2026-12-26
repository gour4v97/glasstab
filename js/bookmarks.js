// Bookmarks panel under the top-right button: the browser's bookmarks bar first, then the
// other bookmark folders, with a filter on top. Reads chrome.bookmarks live, stores nothing.

const MAX_RESULTS = 100;
const api = typeof chrome !== 'undefined' && chrome.bookmarks ? chrome.bookmarks : null;
const FOLDER = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/></svg>';

// Bookmarklets can't run from an extension page, so they are left out.
const usable = (n) => n.url && !/^(javascript|data):/i.test(n.url);
const isBar = (n) => (n.folderType ? n.folderType === 'bookmarks-bar' : n.id === '1');
const hasLinks = (n) => usable(n) || !!n.children?.some(hasLinks);

function faviconUrl(pageUrl) {
  const u = new URL(chrome.runtime.getURL('/_favicon/'));
  u.searchParams.set('pageUrl', pageUrl);
  u.searchParams.set('size', '32');
  return u.href;
}

function linkRow(n) {
  const a = document.createElement('a');
  a.className = 'bm-row';
  a.href = n.url;
  a.title = n.title ? `${n.title}\n${n.url}` : n.url;
  a.draggable = false;
  const img = document.createElement('img');
  img.alt = '';
  img.width = img.height = 16;
  img.loading = 'lazy';
  img.src = faviconUrl(n.url);
  const name = document.createElement('span');
  name.textContent = n.title || n.url;
  a.append(img, name);
  // Pages can't link to chrome:// or file:// addresses; the tabs API can open them.
  if (!/^https?:/i.test(n.url)) {
    const open = (e) => {
      if (e.type === 'auxclick' && e.button !== 1) return;
      e.preventDefault();
      if (e.type === 'auxclick' || e.ctrlKey || e.metaKey) chrome.tabs.create({ url: n.url, active: false });
      else chrome.tabs.update({ url: n.url });
    };
    a.addEventListener('click', open);
    a.addEventListener('auxclick', open);
  }
  return a;
}

function folderRow(n, openIds) {
  const d = document.createElement('details');
  d.className = 'bm-folder';
  const s = document.createElement('summary');
  s.className = 'bm-row';
  s.innerHTML = FOLDER + '<span></span>';
  s.querySelector('span').textContent = n.title || 'Folder';
  const kids = document.createElement('div');
  kids.className = 'bm-kids';
  d.append(s, kids);
  // Filled the first time it opens, so thousands of bookmarks stay cheap.
  const fill = () => { if (!kids.firstChild) kids.append(...rows(n.children, openIds)); };
  if (openIds.has(n.id)) { d.open = true; fill(); }
  d.addEventListener('toggle', () => {
    if (d.open) { openIds.add(n.id); fill(); } else openIds.delete(n.id);
  });
  return d;
}

const rows = (nodes, openIds) => nodes.filter(hasLinks).map((n) => (n.url ? linkRow(n) : folderRow(n, openIds)));
const flatten = (nodes) => nodes.flatMap((n) => (n.children ? flatten(n.children) : usable(n) ? [n] : []));

export function initBookmarks(btn, panel) {
  const input = panel.querySelector('input');
  const list = panel.querySelector('.bm-list');
  const openIds = new Set();
  let roots = [];

  const say = (text) => {
    const p = document.createElement('p');
    p.className = 'bm-empty';
    p.textContent = text;
    list.replaceChildren(p);
  };
  function render() {
    const q = input.value.trim().toLowerCase();
    if (q) {
      const words = q.split(/\s+/);
      const hits = flatten(roots).filter((n) => {
        const hay = `${n.title} ${n.url}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      });
      if (hits.length) list.replaceChildren(...hits.slice(0, MAX_RESULTS).map(linkRow));
      else say('No matching bookmarks');
      return;
    }
    const top = roots.flatMap((n) => (isBar(n) ? n.children || [] : []));
    const out = rows([...top, ...roots.filter((n) => !isBar(n))], openIds);
    if (out.length) list.replaceChildren(...out);
    else say('No bookmarks yet');
  }
  async function load() {
    if (!api) return say('Bookmarks show here when GlassTab runs as an extension.');
    try {
      roots = (await api.getTree())[0]?.children || [];
      render();
    } catch {
      say('Couldn’t read your bookmarks.');
    }
  }
  function setOpen(on) {
    if (on === !panel.hidden) return;
    panel.hidden = !on;
    btn.setAttribute('aria-expanded', String(on));
    if (!on) return;
    input.value = '';
    list.scrollTop = 0;
    load();
    input.focus();
  }

  btn.addEventListener('click', () => setOpen(panel.hidden));
  input.addEventListener('input', () => { list.scrollTop = 0; render(); });
  panel.addEventListener('keydown', (e) => {
    e.stopPropagation(); // the dock and search bar listen for keys on the page
    if (e.key === 'Escape') { setOpen(false); btn.focus(); }
    if (e.key === 'Enter' && e.target === input && input.value.trim()) list.querySelector('a')?.click();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const stops = [input, ...list.querySelectorAll('.bm-row')].filter((el) => el.checkVisibility());
      const i = stops.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1);
      stops[Math.max(0, Math.min(stops.length - 1, i))].focus();
    }
  });
  document.addEventListener('pointerdown', (e) => {
    if (!panel.contains(e.target) && !btn.contains(e.target)) setOpen(false);
  });
  for (const ev of ['onCreated', 'onRemoved', 'onChanged', 'onMoved', 'onChildrenReordered']) {
    api?.[ev]?.addListener(() => { if (!panel.hidden) load(); });
  }
}
