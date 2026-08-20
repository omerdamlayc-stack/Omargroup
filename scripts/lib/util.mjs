// Ortak yardımcılar: kaçış, i18n metin seçimi, biçimleme.

export const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// İki dilli alanlardan metin seçer: t({tr,en}, 'en')
export const t = (field, lang) => {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  return field[lang] ?? field.tr ?? field.en ?? '';
};

export const attr = esc;

export const formatDate = (iso, lang) => {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00Z');
  return d.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
};

// Yayında olan (draft olmayan) kayıtlar
export const published = (items = []) => items.filter((i) => !i.draft && i.active !== false);
