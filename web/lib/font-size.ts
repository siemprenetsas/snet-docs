export const FONT_SIZE_KEY = 'snet-font-size';
export const FONT_SIZES = ['small', 'medium', 'large'] as const;
export type FontSize = (typeof FONT_SIZES)[number];
export function readFontSize(): FontSize {
  const value = document.documentElement.dataset.snetFontSize;
  return FONT_SIZES.includes(value as FontSize) ? value as FontSize : 'medium';
}
export function setFontSize(size: FontSize) {
  document.documentElement.dataset.snetFontSize = size;
  try { localStorage.setItem(FONT_SIZE_KEY, size); } catch { /* Keep the selection for this visit when storage is unavailable. */ }
  window.dispatchEvent(new Event('snet-font-size-change'));
}
export function subscribeFontSize(callback: () => void) {
  const syncStorage = (event: StorageEvent) => {
    if (event.key !== FONT_SIZE_KEY && event.key !== null) return;
    document.documentElement.dataset.snetFontSize = FONT_SIZES.includes(event.newValue as FontSize) ? event.newValue! : 'medium';
    callback();
  };
  window.addEventListener('snet-font-size-change', callback);
  window.addEventListener('storage', syncStorage);
  return () => {
    window.removeEventListener('snet-font-size-change', callback);
    window.removeEventListener('storage', syncStorage);
  };
}
export const FONT_SIZE_BOOTSTRAP = `(function(){try{var v=localStorage.getItem('snet-font-size');if(v==='small'||v==='medium'||v==='large')document.documentElement.dataset.snetFontSize=v;}catch(e){}})();`;
