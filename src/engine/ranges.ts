/**
 * Turn point answers into ranges. A picked swatch or a slider value is an anchor in a region,
 * not an exact requirement.
 */

// ── OKLCH ⇄ sRGB ──
const toLin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toSrgb = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

export function hexToOklch(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((v) => toLin(v / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const H = (Math.atan2(B, A) * 180) / Math.PI;
  return [L, Math.hypot(A, B), (H + 360) % 360];
}

function oklchToRgb(L: number, C: number, H: number): [number, number, number] {
  const a = C * Math.cos((H * Math.PI) / 180), b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}

export function oklchToHex(L: number, C: number, H: number): string {
  let c = C;
  for (let i = 0; i < 40; i++) {
    const rgb = oklchToRgb(L, c, H);
    if (rgb.every((v) => v >= -0.0005 && v <= 1.0005)) break;
    c *= 0.95; // pull into gamut by reducing chroma
  }
  const rgb = oklchToRgb(L, c, H).map((v) => Math.round(Math.min(1, Math.max(0, toSrgb(Math.min(1, Math.max(0, v))))) * 255));
  return '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}

const HUES: [number, string, string][] = [
  [20, '玫红到红', 'rose-red'], [50, '红到橙红', 'red to red-orange'], [80, '橙到橙黄', 'orange to amber'], [110, '黄', 'yellow'],
  [150, '黄绿', 'yellow-green'], [190, '绿', 'green'], [230, '青到青蓝', 'teal to cyan-blue'], [275, '蓝到蓝紫', 'blue to blue-violet'],
  [315, '紫', 'violet-purple'], [345, '紫红到梅红', 'magenta to plum'], [361, '玫红到红', 'rose-red'],
];
export const hueName = (h: number) => { const x = HUES.find(([lim]) => h < lim)!; return { zh: x[1], en: x[2] }; };

export interface AccentRange { zh: string; en: string; examples: string[]; center: string }

/** Accent as a region of colour space, narrowed by the other colour answers. */
export function accentRange(hex: string, opts: { avoidSaturated?: boolean; saturation?: 'A' | 'B' | 'C' | null; ratio?: number | null; ground?: string | null }): AccentRange {
  const [L, C, H] = hexToOklch(hex);
  const cScale = opts.avoidSaturated || opts.saturation === 'A' ? [0.6, 0.9] : opts.saturation === 'C' ? [0.85, 1.05] : [0.7, 1.0];
  const name = hueName(H);
  const chromaZh = cScale[1] < 1 ? '浓但不刺眼' : '饱满、鲜明';
  const chromaEn = cScale[1] < 1 ? 'clearly saturated but never neon' : 'rich and vivid';
  const lightZh = L < 0.5 ? '偏深' : L < 0.68 ? '中等明度' : '偏亮';
  const lightEn = L < 0.5 ? 'on the deeper side' : L < 0.68 ? 'mid lightness' : 'on the lighter side';
  const midC = C * (cScale[0] + cScale[1]) / 2;
  const examples = [-18, 0, 18].map((d) => oklchToHex(L, midC, (H + d + 360) % 360));
  const ratio = opts.ratio != null ? `，大约占画面的 ${Math.max(0, opts.ratio - 5)}%–${opts.ratio + 5}%` : '';
  const ratioEn = opts.ratio != null ? `, covering roughly ${Math.max(0, opts.ratio - 5)}–${opts.ratio + 5}% of a composition` : '';
  const ground = opts.ground ? `底色和大面积用色是${opts.ground}；` : '';
  return {
    center: examples[1], examples,
    zh: `${ground}强调色在「${name.zh}」这一片，${chromaZh}，${lightZh}${ratio}。示例：${examples.join('、')}。这只是范围里的几个点，不是指定色。`,
    en: `${opts.ground ? `Ground and large areas: ${opts.ground}. ` : ''}One bold accent from the ${name.en} family (OKLCH hue ≈${Math.round((H - 20 + 360) % 360)}°–${Math.round((H + 20) % 360)}°), ${chromaEn}, ${lightEn}${ratioEn}. Examples: ${examples.join(', ')}. The quiz offered only four candidate swatches, so treat any colour in this range as acceptable; the swatch is an anchor, not a requirement.`,
  };
}

// ── numbers ──
interface NumRange { lo: number; hi: number; zh: string; en: string }
const band = (v: number, w: number, min = -Infinity, max = Infinity) => [Math.max(min, v - w), Math.min(max, v + w)] as [number, number];
const words100 = (v: number, zh: string[], en: string[]) => { const i = v < 20 ? 0 : v < 40 ? 1 : v < 60 ? 2 : v < 80 ? 3 : 4; return { zh: zh[i], en: en[i] }; };

export function numericRange(key: string, v: number): NumRange | null {
  const r = (lo: number, hi: number, zh: string, en: string) => ({ lo, hi, zh, en });
  switch (key) {
    case 'components.button.radius_px': case 'components.card.radius_px': {
      const [lo, hi] = band(v, 4, 0); const w = v <= 2 ? ['直角或几乎直角', 'square or nearly square'] : v <= 12 ? ['微微圆一点', 'slightly rounded'] : v <= 20 ? ['明显的圆角', 'clearly rounded'] : ['很圆', 'very rounded'];
      return r(lo, hi, `${w[0]}（约 ${lo}–${hi}px）`, `${w[1]} corners, roughly ${lo}–${hi}px`);
    }
    case 'components.button.height_px': { const [lo, hi] = band(v, 4, 44); return r(lo, hi, `按钮高度约 ${lo}–${hi}px`, `button height roughly ${lo}–${hi}px (never below 44px)`); }
    case 'components.card.padding_px': { const [lo, hi] = band(v, 4, 4); return r(lo, hi, `卡片内边距约 ${lo}–${hi}px`, `card padding roughly ${lo}–${hi}px`); }
    case 'typography.font_size_px': { const [lo, hi] = band(v, 1, 12); return r(lo, hi, `正文 ${lo}–${hi}px`, `body text ${lo}–${hi}px`); }
    case 'typography.line_height': { const lo = Math.round((v - 0.1) * 10) / 10, hi = Math.round((v + 0.1) * 10) / 10; return r(lo, hi, `行高 ${lo}–${hi}`, `line height ${lo}–${hi}`); }
    case 'color.accent_ratio_percent': { const [lo, hi] = band(v, 5, 0, 100); return r(lo, hi, `大胆色彩占约 ${lo}%–${hi}%`, `bold colour covering roughly ${lo}–${hi}% of a composition`); }
    case 'layout.whitespace_preference': { const w = words100(v, ['很密', '偏紧凑，但别挤', '适中', '偏宽松', '非常宽松'], ['dense', 'fairly compact but not cramped', 'balanced', 'airy', 'very airy']); return r(v - 10, v + 10, `留白${w.zh}`, `whitespace ${w.en}`); }
    case 'material.texture_intensity': { const w = v === 0 ? { zh: '完全平滑', en: 'perfectly smooth' } : words100(v, ['一点点肌理', '轻微肌理', '明显肌理', '肌理很重', '肌理非常重'], ['a hint of texture', 'light texture', 'noticeable texture', 'heavy texture', 'very heavy texture']); return r(v - 10, v + 10, `表面${w.zh}`, `surfaces with ${w.en}`); }
  }
  if (key.endsWith('.expression_intensity')) { const w = words100(v, ['非常克制', '克制', '适中', '有个性', '非常张扬'], ['very restrained', 'restrained', 'moderate', 'expressive', 'very expressive']); return r(v - 10, v + 10, w.zh, w.en); }
  return null;
}
