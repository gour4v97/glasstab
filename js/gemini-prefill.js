/* GlassTab — Gemini prefill helper (content script).
   gemini.google.com ignores ?q= natively, so this content script reads the
   parameter, types the prompt into Gemini's editor, and strips the param
   from the URL so a refresh doesn't re-trigger. Fails silently. */

(function () {
  "use strict";

  const params = new URLSearchParams(location.search);
  const q = (params.get("q") || params.get("prompt") || "").trim();
  if (!q) return;

  // Clean the URL first so reloads don't re-run the prefill.
  try {
    history.replaceState(null, "", location.origin + location.pathname);
  } catch { /* ignore */ }

  const SELECTORS = [
    "rich-textarea .ql-editor",
    ".ql-editor[contenteditable='true']",
    "div[contenteditable='true']",
    "textarea"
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
    // Dispatch standard InputEvent for modern rich editors
    try {
      const beforeEvent = new InputEvent("beforeinput", {
        bubbles: true,
        cancelable: true,
        inputType: "insertText",
        data: q
      });
      editor.dispatchEvent(beforeEvent);
    } catch { /* ignore */ }

    // Fallback if beforeinput didn't populate the contenteditable
    if (!document.execCommand("insertText", false, q)) {
      editor.textContent = q;
      editor.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: q }));
    }
  }

  // Immediate check if editor is already in DOM
  const existing = findEditor();
  if (existing) {
    try { fill(existing); } catch { /* ignore */ }
    return;
  }

  // Reactive MutationObserver instead of polling setInterval
  const observer = new MutationObserver(() => {
    const editor = findEditor();
    if (editor) {
      observer.disconnect();
      try { fill(editor); } catch { /* ignore */ }
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  // Timeout cleanup after 15s
  setTimeout(() => observer.disconnect(), 15000);
})();
