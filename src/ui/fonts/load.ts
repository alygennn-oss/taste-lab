/** Bundled CJK serif subset, served as artifact files (keeps index.html small). */
const RANGE = 'U+3000-303F,U+4E00-9FFF,U+FF00-FFEF,U+201C-201D,U+2018-2019,U+00B7,U+2014,U+2026';
export function loadSerifSC() {
  const css = [400, 700].map((w) => `@font-face{font-family:'TL Serif SC';font-weight:${w};font-style:normal;font-display:swap;src:url(fonts/serif-sc-${w}.woff2) format('woff2');unicode-range:${RANGE}}`).join('');
  const el = document.createElement('style'); el.textContent = css; document.head.appendChild(el);
}
