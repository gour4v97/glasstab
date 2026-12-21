// Gemini ignores ?q=, so read it here, type the prompt into the editor, and strip the
// parameter from the URL so a refresh doesn't re-trigger. Fails silently.

(function () {
  'use strict';

  const params = new URLSearchParams(location.search);
  const q = (params.get('q') || params.get('prompt') || '').trim();
  if (!q) return;

  // Clean the URL first so reloads don't re-run the prefill.
  try {
    history.replaceState(null, '', location.origin + location.pathname);
  } catch { /* ignore */ }

  const SELECTORS = [
    'rich-textarea .ql-editor',
    ".ql-editor[contenteditable='true']",
    "div[contenteditable='true']",
    'textarea'
  ];

  function findEditor() {
    for (const sel of SELECTORS) {
      const node = document.querySelector(sel);
      if (node) return node;
    }
    return null;
  }

  function fill(editor) {
    editor.focus();
    try {
      const beforeEvent = new InputEvent('beforeinput', {
        bubbles: true,
        cancelable: true,
        inputType: 'insertText',
        data: q
      });
      editor.dispatchEvent(beforeEvent);
    } catch { /* ignore */ }

    // beforeinput alone doesn't always land in the editor
    if (!document.execCommand('insertText', false, q)) {
      editor.textContent = q;
      editor.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: q }));
    }
  }

  const existing = findEditor();
  if (existing) {
    try { fill(existing); } catch { /* ignore */ }
    return;
  }

  // The editor may not exist yet; watch for it instead of polling.
  const observer = new MutationObserver(() => {
    const editor = findEditor();
    if (editor) {
      observer.disconnect();
      try { fill(editor); } catch { /* ignore */ }
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  setTimeout(() => observer.disconnect(), 15000);
})();
