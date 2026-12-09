// Portfolio-style custom mouse pointer, Figma-like "You" hover selection box,
// click ripple, and floating pill chip inspired by gour4v97/portfolio.

export const CREW_COLORS = [
  { id: '#ff4d2e', name: 'Coral' },
  { id: '#2f4bff', name: 'Cobalt' },
  { id: '#9ad600', name: 'Lime' },
  { id: '#ff5fc8', name: 'Pink' },
  { id: '#ffb800', name: 'Amber' },
  { id: '#00b884', name: 'Mint' },
];

const DARK_INK_COLORS = new Set(['#9ad600', '#ffb800', '#c6f05a', '#ffcf3d']);

const ARROW_SVG = '<svg class="gt-cur-arrow" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 2.5l15 8.2-6.6 1.6-3.1 6.9z"/></svg>';

function hexLuminance(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  if (!m) return 0;
  const n = parseInt(m[1], 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Pick an accessible label text color (dark on bright colors like Lime/Amber, white otherwise). */
function inkFor(color) {
  if (DARK_INK_COLORS.has(color?.toLowerCase())) return '#111216';
  return hexLuminance(color) > 0.52 ? '#111216' : '#ffffff';
}

/** Derive a concise Figma-style inspection label for an interactive element. */
function describeTarget(el) {
  if (!el) return null;
  if (el.dataset.gtLabel) return el.dataset.gtLabel;
  if (el.classList.contains('tile')) {
    const name = el.querySelector('.label')?.textContent?.trim() || el.getAttribute('aria-label') || el.title || 'App';
    return el.classList.contains('util') ? name : `App · ${name}`;
  }
  if (el.classList.contains('watch-card')) {
    const title = el.querySelector('.wc-title')?.textContent?.trim();
    return title ? `Watch · ${title}` : 'Keep watching';
  }
  if (el.classList.contains('widget')) {
    const head = el.querySelector('.w-name')?.textContent?.trim();
    const kind = [...el.classList].find((c) => c.startsWith('type-'))?.slice(5);
    const nice = kind ? kind.charAt(0).toUpperCase() + kind.slice(1) : 'Widget';
    return `Widget · ${head || nice}`;
  }
  if (el.closest('.profiles') && el.tagName === 'BUTTON') {
    return `Mode · ${el.textContent.trim()}`;
  }
  if (el.classList.contains('search')) return 'Search';
  if (el.classList.contains('round-btn')) return el.getAttribute('aria-label') || el.title || 'Button';
  if (el.classList.contains('s-head')) {
    const t = el.querySelector('.s-head-title')?.textContent?.trim();
    return t ? `Settings · ${t}` : 'Settings';
  }
  if (el.classList.contains('wall-item')) return el.title || 'Wallpaper';
  if (el.classList.contains('pop-tile')) return el.title || 'Add app';
  if (el.classList.contains('wc-add')) return el.querySelector('.wc-name')?.textContent?.trim() || 'Add widget';
  return null;
}

const TARGET_SELECTOR = [
  '[data-gt-label]',
  '.tile',
  '.watch-card',
  '.widget',
  '.profiles button',
  '.round-btn',
  '.search',
  '.s-head',
  '.wall-item',
  '.pop-tile',
  '.wc-add',
].join(',');

export function initCursor({ getSettings, getWallpaperColor }) {
  const finePointer = matchMedia('(pointer: fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const canPopover = typeof HTMLElement.prototype.showPopover === 'function';

  // Pointer layer: lives in the browser's top layer via manual popover when supported
  // so it remains visible above modal dialogs (App dialog, Add sheet, Confirm popups).
  const cursor = document.createElement('div');
  cursor.id = 'gtCursor';
  cursor.className = 'gt-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  if (canPopover) cursor.popover = 'manual';
  cursor.innerHTML = `${ARROW_SVG}<span class="gt-cur-dot"></span><span class="gt-cur-tag">You</span><span class="gt-cur-chip"></span>`;

  const rippleLayer = document.createElement('div');
  rippleLayer.id = 'gtRippleLayer';
  rippleLayer.className = 'gt-ripple-layer';
  rippleLayer.setAttribute('aria-hidden', 'true');
  if (canPopover) rippleLayer.popover = 'manual';

  // Figma-style "You" hover selection box
  const youBox = document.createElement('div');
  youBox.id = 'youBox';
  youBox.className = 'you-box';
  youBox.setAttribute('aria-hidden', 'true');
  youBox.innerHTML = '<span class="you-badge">You</span><i class="you-h tl"></i><i class="you-h tr"></i><i class="you-h bl"></i><i class="you-h br"></i>';

  document.body.append(youBox, rippleLayer, cursor);

  const tagEl = cursor.querySelector('.gt-cur-tag');
  const chipEl = cursor.querySelector('.gt-cur-chip');
  const badgeEl = youBox.querySelector('.you-badge');

  let mx = -200, my = -200;
  let cx = -200, cy = -200;
  let visible = false;
  let overNative = false;
  let hovered = null;
  let boxRect = null; // smoothed { x, y, w, h }
  let targetRect = null;
  let raf = 0;

  function ensureTopLayer() {
    if (!canPopover) return;
    try {
      if (rippleLayer.matches(':popover-open')) rippleLayer.hidePopover();
      rippleLayer.showPopover();
      if (cursor.matches(':popover-open')) cursor.hidePopover();
      cursor.showPopover();
    } catch { /* ignore if detached */ }
  }

  function resolvedColor() {
    const st = getSettings();
    const pick = st.cursorColor || '#2f4bff';
    if (pick === 'wallpaper') return getWallpaperColor?.() || '#2f4bff';
    if (pick === 'custom') return st.cursorCustom || '#2f4bff';
    return pick;
  }

  function applyStyle() {
    const st = getSettings();
    const style = st.cursorStyle || 'portfolio';
    const enabled = finePointer.matches && style !== 'system';
    const color = resolvedColor();
    const ink = inkFor(color);
    const root = document.documentElement.style;

    root.setProperty('--pt-color', color);
    root.setProperty('--pt-ink', ink);
    document.body.dataset.design = st.designStyle || 'crew';
    document.body.classList.toggle('gt-ptr-on', enabled);
    document.body.classList.toggle('gt-ptr-pill', enabled && style === 'pill');
    document.body.classList.toggle('gt-ptr-tag', enabled && st.cursorTag !== false && style === 'portfolio');
    document.body.classList.toggle('gt-box-on', finePointer.matches && st.cursorBox !== false);

    if (!enabled) {
      visible = false;
      cursor.classList.remove('on');
      if (canPopover) {
        try { if (cursor.matches(':popover-open')) cursor.hidePopover(); } catch { /* ignore */ }
      }
    } else {
      ensureTopLayer();
    }

    if (st.cursorBox === false || !finePointer.matches) {
      hovered = null;
      youBox.classList.remove('on');
    }
    badgeEl.textContent = 'You';
    tagEl.textContent = 'You';
  }

  function isOverlayBlocking() {
    const overlay = document.getElementById('engineOverlay');
    return overlay && !overlay.hidden;
  }

  function shouldUseNativeCursor(el) {
    if (!el || isOverlayBlocking()) return true;
    if (el.closest?.('input, textarea, select, [contenteditable], .w-resize')) return true;
    // Fallback if browser doesn't support top-layer popover over modal dialogs
    if (!canPopover && document.querySelector('dialog:modal')) return true;
    return false;
  }

  function updateHover(el) {
    const st = getSettings();
    const boxEnabled = finePointer.matches && st.cursorBox !== false;
    const style = st.cursorStyle || 'portfolio';

    // Pill action chip on Watch cards or clickable tiles in pill mode
    const watch = el?.closest?.('.watch-card');
    const tile = el?.closest?.('.tile');
    let chipText = '';
    if (watch) chipText = 'Resume ↗';
    else if (style === 'pill' && tile) {
      chipText = tile.querySelector('.label')?.textContent?.trim() || tile.getAttribute('aria-label') || '';
    }
    chipEl.textContent = chipText;
    cursor.classList.toggle('has-chip', !!chipText);

    // Interactive pointer highlight
    const interactive = !!el?.closest?.('a, button, summary, label, [role="button"], [role="tab"], [role="option"], .tile, .watch-card, .wall-item, .pop-tile, .wc-add');
    cursor.classList.toggle('is-hover', interactive);

    if (!boxEnabled || isOverlayBlocking()) {
      hovered = null;
      youBox.classList.remove('on');
      return;
    }

    const t = el?.closest?.(TARGET_SELECTOR);
    if (!t || t.closest('.widget.dragging') || t.closest('.menu') || document.body.classList.contains('drawer-open')) {
      hovered = null;
      youBox.classList.remove('on');
      return;
    }
    const label = describeTarget(t);
    if (!label) {
      hovered = null;
      youBox.classList.remove('on');
      return;
    }
    const r = t.getBoundingClientRect();
    if (!r.width || !r.height) return;
    hovered = t;
    targetRect = { x: r.left - 5, y: r.top - 5, w: r.width + 10, h: r.height + 10 };
    youBox.dataset.label = `${label} · ${Math.round(r.width)}×${Math.round(r.height)}`;
    if (!youBox.classList.contains('on')) {
      boxRect = { ...targetRect };
      paintBox(boxRect);
      youBox.classList.add('on');
    }
  }

  function paintBox(b) {
    youBox.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
    youBox.style.width = `${b.w}px`;
    youBox.style.height = `${b.h}px`;
  }

  function syncBoxRect() {
    if (!hovered || !hovered.isConnected) {
      hovered = null;
      youBox.classList.remove('on');
      return;
    }
    const r = hovered.getBoundingClientRect();
    if (!r.width || !r.height) {
      hovered = null;
      youBox.classList.remove('on');
      return;
    }
    targetRect = { x: r.left - 5, y: r.top - 5, w: r.width + 10, h: r.height + 10 };
    youBox.dataset.label = `${describeTarget(hovered)} · ${Math.round(r.width)}×${Math.round(r.height)}`;
  }

  function tick() {
    raf = 0;
    const st = getSettings();
    const style = st.cursorStyle || 'portfolio';
    const ptrOn = finePointer.matches && style !== 'system';

    if (ptrOn && visible && !overNative) {
      const k = reducedMotion.matches ? 1 : 0.42;
      cx += (mx - cx) * k;
      cy += (my - cy) * k;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    }

    if (hovered && targetRect && boxRect) {
      syncBoxRect();
      if (hovered && targetRect) {
        const bk = reducedMotion.matches ? 1 : 0.24;
        boxRect.x += (targetRect.x - boxRect.x) * bk;
        boxRect.y += (targetRect.y - boxRect.y) * bk;
        boxRect.w += (targetRect.w - boxRect.w) * bk;
        boxRect.h += (targetRect.h - boxRect.h) * bk;
        paintBox(boxRect);
        const settled = Math.abs(targetRect.x - boxRect.x) < 0.3 && Math.abs(targetRect.y - boxRect.y) < 0.3 && Math.abs(targetRect.w - boxRect.w) < 0.3;
        if (!settled) schedule();
      }
    }

    if (ptrOn && visible && !overNative && (Math.abs(mx - cx) > 0.2 || Math.abs(my - cy) > 0.2)) {
      schedule();
    }
  }

  function schedule() {
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function spawnRipple(x, y) {
    if (reducedMotion.matches) return;
    const st = getSettings();
    if (!finePointer.matches || (st.cursorStyle || 'portfolio') === 'system') return;
    const r = document.createElement('span');
    r.className = 'gt-ripple';
    r.style.left = `${x}px`;
    r.style.top = `${y}px`;
    rippleLayer.append(r);
    r.addEventListener('animationend', () => r.remove(), { once: true });
    setTimeout(() => r.remove(), 600);
  }

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    mx = e.clientX;
    my = e.clientY;
    overNative = shouldUseNativeCursor(e.target);

    const st = getSettings();
    const ptrOn = finePointer.matches && (st.cursorStyle || 'portfolio') !== 'system';
    if (!visible && ptrOn && !overNative) {
      cx = mx;
      cy = my;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    }
    visible = ptrOn && !overNative;
    cursor.classList.toggle('on', visible);
    document.body.classList.toggle('gt-ptr-native', overNative);

    updateHover(e.target);
    schedule();
  }, { passive: true });

  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    cursor.classList.add('is-down');
    if (!shouldUseNativeCursor(e.target)) spawnRipple(e.clientX, e.clientY);
  }, { passive: true });

  document.addEventListener('pointerup', () => {
    cursor.classList.remove('is-down');
  }, { passive: true });

  document.documentElement.addEventListener('pointerleave', () => {
    visible = false;
    hovered = null;
    cursor.classList.remove('on', 'is-down');
    youBox.classList.remove('on');
  });

  window.addEventListener('blur', () => {
    visible = false;
    hovered = null;
    cursor.classList.remove('on', 'is-down');
    youBox.classList.remove('on');
  });

  window.addEventListener('scroll', () => {
    if (hovered) { syncBoxRect(); schedule(); }
  }, { passive: true, capture: true });

  window.addEventListener('resize', () => {
    if (hovered) { syncBoxRect(); schedule(); }
  }, { passive: true });

  // Re-promote cursor above newly opened <dialog> modals in the top layer
  const dlgObs = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.target?.tagName === 'DIALOG' && m.target.hasAttribute('open')) {
        requestAnimationFrame(() => ensureTopLayer());
      }
    }
  });
  dlgObs.observe(document.body, { attributes: true, attributeFilter: ['open'], subtree: true });

  finePointer.addEventListener('change', applyStyle);
  applyStyle();

  return { refresh: applyStyle };
}
