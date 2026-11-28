// English + Yoruba labels. English is the source; every Yoruba value lives in
// i18n/yo.json and is a placeholder until the author supplies or verifies it.
// No machine translation, ever.

const PENDING_PREFIX = '[YO';
let EN = {};
let YO = {};

export async function loadI18n(base = '') {
  const [en, yo] = await Promise.all([
    fetch(base + 'i18n/en.json').then(r => r.json()).catch(() => ({})),
    fetch(base + 'i18n/yo.json').then(r => r.json()).catch(() => ({})),
  ]);
  EN = en; YO = yo;
}

export const en = (key, fallback = key) => EN[key] ?? fallback;

export function isPending(value) {
  return !value || String(value).startsWith(PENDING_PREFIX);
}

/** Build a bilingual label: English line, Yoruba line beneath. */
export function bi(key, fallback, { inline = false } = {}) {
  const wrap = document.createElement('span');
  wrap.className = 'bi' + (inline ? ' inline' : '');
  const e = document.createElement('span');
  e.className = 'en';
  e.textContent = en(key, fallback);
  const y = document.createElement('span');
  const yv = YO[key];
  if (isPending(yv)) {
    // Shown compactly as "[YO]"; the full placeholder stays in i18n/yo.json.
    y.className = 'yo pending';
    y.textContent = '[YO]';
    y.title = (yv || '[YO — Noah to supply/verify]') + ': Yoruba label pending, to be supplied and verified by the author';
    y.setAttribute('aria-label', 'Yoruba label pending');
  } else {
    y.className = 'yo';
    y.lang = 'yo';
    y.textContent = yv;
  }
  wrap.append(e, y);
  return wrap;
}

/** Upgrade static markup to bilingual labels.
 *  [data-bi]   — the element is replaced by a bilingual label.
 *  [data-i18n] — the element keeps its role; its content becomes a bilingual label. */
export function applyStatic(root = document) {
  root.querySelectorAll('[data-bi]').forEach(el => {
    el.replaceWith(bi(el.dataset.bi, el.textContent.trim(), { inline: el.classList.contains('inline') }));
  });
  root.querySelectorAll('[data-i18n]').forEach(el => {
    const label = bi(el.dataset.i18n, el.textContent.trim(), { inline: el.dataset.i18nInline !== undefined });
    el.replaceChildren(label);
  });
}
