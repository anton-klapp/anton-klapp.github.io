// Keeps the last two words together, and never leaves "a" or "I" hanging at the end of a line.
export const tidy = (s: string) => {
  const t = s.replace(/(^|\s)(a|A|I) /g, '$1$2\u00a0');
  const w = t.split(' ');
  if (w.length < 4) return t;
  const last = w.pop()!, prev = w.pop()!;
  return [...w, (prev + last).length < 20 ? `${prev}\u00a0${last}` : `${prev} ${last}`].join(' ');
};
