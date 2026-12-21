// Keeps chrome://extensions free of false alarms: handled failures go through note() at
// Verbose level only (never console.warn/error), and stray rejected promises are noted the
// same way. Real bugs still show. Imported first by app.js and engine.js.

export const note = (...args) => console.debug('[GlassTab]', ...args);

const EXPECTED = /abort|network|failed to fetch|load failed|timed? ?out|decode|not ?allowed|quota|offline/i;
const expected = (reason) => reason?.name === 'AbortError' || EXPECTED.test(`${reason?.name || ''} ${reason?.message || reason || ''}`);

addEventListener('unhandledrejection', (e) => {
  if (!expected(e.reason)) return;
  e.preventDefault();
  note('ignored a failed request:', e.reason);
});
