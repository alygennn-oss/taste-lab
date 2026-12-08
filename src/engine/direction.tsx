/**
 * Design direction for the preview: one personal website assembled from answers across the whole quiz.
 * Every decision records its evidence and status. Unanswered areas fall back to labelled system defaults.
 * The CSS token export is unaffected (confirmed values only); the preview may also use supported and
 * tentative answers, clearly marked as such.
 */
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Preference, Profile, Status } from './types';
import { tokenList, escHtml } from './outputs';
import { Apple, Cup, Vase, Orange } from '../specimens/imagery';
import { Icons } from '../specimens/ui';
import { Defs } from '../specimens/shared';
import { OPT } from './content';

export type DStatus = Status | 'default';
export interface Decision { area: string; choice: string; evidence: string[]; status: DStatus }

const FONTS = { serif: "Gelasio,'Noto Serif SC',Georgia,serif", sans: "Arimo,'Noto Sans SC',Arial,sans-serif", mono: "Cousine,'Noto Sans SC','Courier New',monospace", hand: "Caveat,'Ma Shan Zheng',cursive" };
const FONT_ZH = { serif: '衬线', sans: '无衬线', mono: '等宽', hand: '手写' };

export function deriveDirection(profile: Profile) {
  const usable = (f: string) => profile.preferences.find((p) => p.field === f && p.value !== null && p.status !== 'unknown');
  const decisions: Decision[] = [];
  const dec = (area: string, p: Preference | undefined, choice: string) => decisions.push({ area, choice, evidence: p ? p.evidence.filter((e) => e !== 'user_edit') : [], status: p ? p.status : 'default' });
  const zh = (p: Preference | undefined) => { if (!p) return ''; const [q, o] = p.evidence[0].split(':'); return OPT[q]?.[o]?.zh ?? String(p.value); };

  // layout archetype of the site
  const ctx = usable('contexts.personal_website'), info = usable('layout.information_style');
  const layout = ctx ? ({ A: 'magazine', B: 'lab', C: 'archive', D: 'atmos' } as any)[ctx.value as string]
    : info ? ({ A: 'archive', B: 'magazine', C: 'lab', D: 'magazine' } as any)[info.value as string] : 'archive';
  dec('整体版式', ctx ?? info, ctx ? zh(ctx) : info ? `${zh(info)}（由信息组织方式推断）` : '作品档案式（系统默认）');

  // type
  const disp = usable('typography.display_category'), pair = usable('typography.pairing'), bodyF = usable('typography.body_font');
  const headKey = disp ? ({ A: 'serif', B: 'sans', C: 'mono', D: 'hand' } as any)[disp.value as string] : pair ? ({ A: 'serif', B: 'sans', C: 'serif', D: 'sans' } as any)[pair.value as string] : 'serif';
  const bodyKey = bodyF ? (bodyF.value === 'Georgia' ? 'serif' : 'sans') : pair ? ({ A: 'sans', B: 'sans', C: 'serif', D: 'mono' } as any)[pair.value as string] : 'sans';
  dec('标题字体', disp ?? pair, (FONT_ZH as any)[headKey] + (disp || pair ? '' : '（系统默认）'));
  dec('正文字体', bodyF ?? pair, (FONT_ZH as any)[bodyKey] + (bodyF || pair ? '' : '（系统默认）'));
  const wt = usable('typography.weight'); const weight = wt ? ({ A: 300, B: 500, C: 900 } as any)[wt.value as string] : 700;
  dec('标题字重', wt, wt ? zh(wt) : '700（系统默认）');
  const fs = usable('typography.font_size_px'), lh = usable('typography.line_height');
  const fontSize = fs ? Number(fs.value) : 16, lineHeight = lh ? Number(lh.value) : 1.6;
  if (fs || lh) dec('阅读节奏', fs ?? lh, `${fontSize}px / ${lineHeight}`);
  const hier = usable('layout.hierarchy'); const strong = hier ? hier.value === 'A' : true;
  dec('层级', hier, hier ? zh(hier) : '强层级（系统默认）');
  const exprType = usable('typography.expressiveness'); const expressiveTitle = exprType?.value === 'B';
  if (exprType) dec('文字处理', exprType, zh(exprType));
  const comp = usable('layout.composition'); const centered = comp?.value === 'A';
  dec('构图', comp, comp ? zh(comp) : '偏移（系统默认）');

  // colour
  const surf = usable('color.surface_preference'); const surfOpt = Array.isArray(surf?.value) && (surf!.value as string[])[0];
  const surface = surfOpt ? ({ A: '#FAFAFA', B: '#F1EBDD', C: '#242628', D: '#DFE7EF' } as any)[surfOpt] : '#F5F4EF';
  const dark = surfOpt === 'C';
  dec('底色', surf, surfOpt ? OPT['COLOR-06'][surfOpt].zh : '暖白（系统默认）');
  const pal = usable('color.palette_affinity'), harm = usable('color.harmony');
  const palOpt = Array.isArray(pal?.value) && (pal!.value as string[])[0];
  const palette: string[] = palOpt ? ({ A: ['#E9E0D1', '#C5AD92', '#9D7863', '#665044'], B: ['#E0E8EE', '#A6BBCD', '#718FA9', '#3D586E'], C: ['#ECECE5', '#C5C7BE', '#81857F', '#383C3B'], D: ['#EFE4DF', '#C0B3D4', '#8BA7BC', '#D4A08F'] } as any)[palOpt]
    : harm ? ({ A: ['#D7E1EA', '#9AB0C9', '#527DA8', '#294C70'], B: ['#D7E4C7', '#97BAA3', '#649D9A', '#427F89'], C: ['#E7E3D9', '#2856A3', '#DA834C', '#252525'], D: ['#ECE8DE', '#F1CF53', '#CE4945', '#3766B4'] } as any)[harm.value as string]
      : ['#E8E6E0', '#CFCBC2', '#A9A49A', '#5F5B53'];
  dec('辅助色', pal ?? harm, palOpt ? OPT['COLOR-02'][palOpt].zh : harm ? zh(harm) : '中性灰（系统默认）');
  const acc = usable('color.accent_color'); const accent = acc ? String(acc.value) : '#253C85';
  dec('强调色', acc, acc ? String(acc.value) + (acc.acceptedDefault ? '（默认值，未调整）' : '') : '#253C85（系统默认）');

  // imagery
  const med = usable('imagery.medium'), abs = usable('imagery.abstraction_level');
  const heroOpt = med ? (med.value as string) : abs ? ({ A: 'A', B: 'B', C: 'D' } as any)[abs.value as string] : null;
  dec('主图风格', med ?? abs, heroOpt ? OPT['IMG-01'][heroOpt].zh + (med ? '' : '（由写实度推断）') : '几何块面（系统默认）');
  const illus = usable('illustration.technique'), light = usable('imagery.lighting');
  if (illus) dec('插画', illus, zh(illus));
  if (light) dec('摄影氛围', light, zh(light));
  if (abs) dec('图像写实度', abs, zh(abs));
  const shape = usable('form.geometry');
  dec('图片外形', shape, shape ? zh(shape) : '直角（系统默认）');
  const orn = usable('form.ornamentation');
  dec('装饰', orn, orn ? zh(orn) : '无（系统默认）');
  const tex = usable('material.texture_intensity'); const texture = tex ? Number(tex.value) : 0;
  if (tex) dec('肌理', tex, `${texture}/100`);
  const ws = usable('layout.whitespace_preference'); const whitespace = ws ? Number(ws.value) : 55;
  dec('留白', ws, ws ? `${whitespace}/100` : '55/100（系统默认）');

  // components
  const sep = usable('components.separation_style'), nav = usable('components.navigation.preference'), icon = usable('components.icon.style'), mo = usable('motion.preference');
  dec('导航', nav, nav ? zh(nav) : '顶部导航（系统默认）');
  dec('分隔方式', sep, sep ? zh(sep) : '细线（系统默认）');
  if (icon) dec('图标', icon, zh(icon));
  dec('动效', mo, mo ? zh(mo) : '即时（系统默认）');
  const tokens = tokenList(profile); const tk = (n: string) => tokens.find((t) => t.name === n)?.value;
  const bVariant = (tk('--button-variant') || '"filled"').replace(/"/g, ''); const bRadiusRaw = parseInt(tk('--button-radius') || '4'); const bHeight = Math.max(44, parseInt(tk('--button-height') || '44')); const bArrow = tk('--button-arrow') !== '0';
  const bt = usable('components.button.variant'); dec('按钮', bt, bt ? `${({ filled: '实心', outline: '描边', text: '纯文字' } as any)[bVariant]} · 圆角 ${bRadiusRaw}px` : '实心（系统默认）');
  const cSurface = (tk('--card-surface') || '"border"').replace(/"/g, ''); const cRadiusRaw = parseInt(tk('--card-radius') || '0'); const cPad = parseInt(tk('--card-padding') || '16');
  const intensity = usable('contexts.personal_website.expression_intensity'); const expr = intensity ? Number(intensity.value) : 50;
  if (intensity) dec('个性强度', intensity, `${expr}/100`);

  // boundaries
  const avoid = usable('boundaries.avoid_features'); const av = new Set((avoid?.value as string[]) || []);
  const strictRadius = usable('boundaries.strictness.large_radius'); const noBigRadius = av.has('B') || ['never', 'avoid'].includes(String(strictRadius?.value));
  const noShadow = av.has('D');
  if (avoid && (av.size)) dec('避开', avoid, [...av].map((o) => OPT['NEG-02'][o]?.zh).join('、'));
  const cap = (r: number) => (noBigRadius ? Math.min(r, 8) : r);

  return {
    decisions, layout, headFont: (FONTS as any)[headKey], bodyFont: (FONTS as any)[bodyKey], weight, fontSize, lineHeight, strong, expressiveTitle, centered,
    surface, dark, palette, accent, heroOpt, cupOpt: illus?.value as string | undefined, vaseOpt: light?.value as string | undefined, orangeOpt: abs?.value as string | undefined,
    shape: shape?.value as string | undefined, ornament: (orn?.value as string) || 'A', texture, whitespace,
    sep: (sep?.value as string) || 'B', nav: (nav?.value as string) || 'A', icon: icon?.value as string | undefined, motionMs: mo ? ({ A: 0, B: 220, C: 600, D: 850 } as any)[mo.value as string] : 0,
    bVariant, bRadius: cap(bRadiusRaw), bHeight, bArrow, cSurface: noShadow && cSurface === 'shadow' ? 'border' : cSurface, cRadius: cap(cRadiusRaw), cPad, expr,
  };
}

const svg = (el: React.ReactElement) => renderToStaticMarkup(el);
function contrastInk(hex: string) { const n = parseInt(hex.slice(1), 16); const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255]; return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? '#111' : '#fff'; }

export function generateReveal(profile: Profile, opts: { inlineTokens?: boolean; tokensCss?: string } = {}): string {
  const d = deriveDirection(profile);
  const ink = d.dark ? '#ECEBE6' : '#1C1C1C', mute = d.dark ? '#A6A5A0' : '#66635C', line = d.dark ? '#ffffff22' : '#00000022';
  const pad = Math.round(14 + (d.whitespace / 100) * 70), gap = Math.round(10 + (d.whitespace / 100) * 34);
  const h1 = d.strong ? 'clamp(40px,7vw,76px)' : 'clamp(30px,4.6vw,46px)';
  const shapeCss = ({ A: 'border-radius:0', B: 'border-radius:18px', C: 'border-radius:46% 54% 42% 58% / 52% 44% 56% 48%', D: 'clip-path:polygon(0 8%,92% 0,100% 88%,10% 100%)' } as any)[d.shape ?? 'A'];
  const hero = d.heroOpt ? svg(<Apple opt={d.heroOpt} />) : `<svg viewBox="0 0 300 225" class="spec-svg"><rect width="300" height="225" fill="${d.palette[1]}"/><circle cx="190" cy="100" r="56" fill="${d.palette[3]}"/><rect x="40" y="60" width="90" height="120" fill="${d.palette[2]}"/></svg>`;
  const thumbs = [
    { img: d.cupOpt ? svg(<Cup opt={d.cupOpt} />) : null, t: '杯 · Cup', c: d.palette[0] },
    { img: d.vaseOpt ? svg(<Vase opt={d.vaseOpt} />) : null, t: '瓶 · Vase', c: d.palette[1] },
    { img: d.orangeOpt ? svg(<Orange opt={d.orangeOpt} />) : null, t: '橙 · Orange', c: d.palette[2] },
  ].map((x) => ({ ...x, img: x.img ?? `<svg viewBox="0 0 300 225" class="spec-svg"><rect width="300" height="225" fill="${x.c}"/></svg>` }));
  const icons = d.icon ? `<span class="pv-icons">${svg(<Icons opt={d.icon} />)}</span>` : '';
  const btnBg = d.bVariant === 'filled' ? `background:var(--accent,${d.accent});color:${contrastInk(d.accent)};border:1.5px solid transparent` : d.bVariant === 'outline' ? `background:transparent;color:${ink};border:1.5px solid ${ink}` : `background:none;border:0;padding-inline:0;color:${d.dark ? '#fff' : `var(--accent,${d.accent})`};text-decoration:underline;text-underline-offset:4px`;
  const cardCss = d.cSurface === 'shadow' ? 'box-shadow:0 10px 28px #0000001f' : d.cSurface === 'border' ? `border:1px solid ${line}` : `background:${d.dark ? '#ffffff0d' : d.palette[0]}`;
  const sepCss = ({ A: '', B: `border-top:1px solid ${line}`, C: `${cardCss};border-radius:${d.cRadius}px;padding:${d.cPad}px`, D: `background:${d.dark ? '#ffffff0a' : d.palette[0]};padding:${d.cPad}px` } as any)[d.sep];
  const ornTop = d.ornament === 'B' ? `<div class="pv-orn" aria-hidden="true"><span></span>✦<span></span></div>` : d.ornament === 'C' ? `<div class="pv-orn rich" aria-hidden="true">${'❦ ✿ '.repeat(10)}</div>` : '';
  const tilt = d.expr >= 70 ? 'rotate(-2deg)' : 'none';
  const title = d.expressiveTitle ? `<span class="pv-x1">日常</span><span class="pv-x2">之物</span>` : '日常之物';
  const navHtml = ({
    A: `<nav class="pv-nav top"><b>日常之物</b><span>收藏</span><span>关于</span><span>联系</span>${icons}</nav>`,
    B: `<nav class="pv-nav side"><b>日常之物</b><span>收藏</span><span>关于</span><span>联系</span>${icons}</nav>`,
    C: `<nav class="pv-nav pill"><span>收藏</span><span>关于</span><span>联系</span></nav>`,
    D: `<nav class="pv-nav compact"><b>日常之物</b><span class="burger" aria-label="菜单">☰</span></nav>`,
  } as any)[d.nav];
  const heroBlock = `<section class="pv-hero ${d.centered ? 'center' : ''}">${ornTop}<p class="pv-kicker"><i class="pv-acc" aria-hidden="true"></i>A small collection · 一份小小的收藏</p><h1>${title}</h1><p class="pv-lede">普通的东西，被重新看见。An ordinary thing, looked at again.</p><button class="pv-btn" type="button">进入收藏${d.bArrow ? ' <span aria-hidden="true">→</span>' : ''}</button></section>`;
  const heroImg = `<figure class="pv-heroimg">${hero}</figure>`;
  const items = `<section class="pv-items">${thumbs.map((t, i) => `<article class="pv-item"><figure>${t.img}</figure><h3><span class="pv-no">No. 0${i + 1}</span>　${t.t}</h3><p>一件日常器物的小记录。</p></article>`).join('')}</section>`;
  const about = `<section class="pv-about"><h2>关于</h2><p>这里收藏的都是每天会碰到的东西：一只杯子、一个花瓶、一个橙子。它们不贵，也不稀有，只是值得被认真看一眼。</p></section>`;
  const body = ({
    magazine: `${navHtml}${heroBlock}<div class="pv-mag">${heroImg}${about}</div>${items}`,
    archive: `${navHtml}${heroBlock}${items}${heroImg.replace('pv-heroimg', 'pv-heroimg wide')}${about}`,
    lab: `${navHtml}<div class="pv-lab">${heroBlock}${heroImg}</div>${items}${about}`,
    atmos: `${navHtml}<div class="pv-atmos">${heroImg}<div class="pv-atmos-copy">${heroBlock}</div></div>${about}${items}`,
  } as any)[d.layout];
  const tokensTag = opts.inlineTokens ? `<style>${opts.tokensCss ?? ''}</style>` : '<link rel="stylesheet" href="design-tokens.css">';
  const notes = d.decisions.map((x) => `  ${x.area}: ${x.choice} [${x.status}${x.evidence.length ? '; ' + x.evidence.join(', ') : ''}]`).join('\n').replace(/--/g, '—');
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Taste Lab — design preview</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;900&family=Noto+Sans+SC:wght@300;400;500;700;900&family=Gelasio:ital,wght@0,400;0,700;1,400&family=Arimo:wght@400;700&family=Cousine&family=Caveat:wght@500&family=Ma+Shan+Zheng&display=swap">${tokensTag}
<!-- Design decisions (status: confirmed / supported / tentative / default = system default, not a preference)
${escHtml(notes)}
-->
<style>
body{margin:0;background:var(--surface,${d.surface});color:${ink};font-family:var(--body-font,${d.bodyFont});font-size:var(--font-size,${d.fontSize}px);line-height:var(--line-height,${d.lineHeight})}
.pv{max-width:980px;margin:0 auto;padding:${pad}px;position:relative;container-type:inline-size}
.pv *{box-sizing:border-box}
.pv h1,.pv h2,.pv h3,.pv-nav b{font-family:var(--heading-font,${d.headFont});font-weight:var(--heading-weight,${d.weight});margin:0}
.pv h1{font-size:${d.strong ? 'clamp(36px,13cqi,84px)' : 'clamp(28px,7cqi,48px)'};white-space:nowrap;line-height:1.05;margin:.15em 0 .25em;transform:${tilt};transform-origin:left}
.pv h2{font-size:1.6em;margin-bottom:.4em}.pv h3{font-size:1em;margin:.6em 0 .2em}
.pv p{margin:0 0 .8em;max-width:36em}.pv-kicker{color:${mute};font-size:.85em}.pv-lede{font-size:1.1em}
.pv figure{margin:0;overflow:hidden;${shapeCss}}.pv figure svg{display:block;width:100%;height:auto}
.pv-btn{display:inline-flex;align-items:center;gap:8px;font:inherit;min-height:var(--button-height,${d.bHeight}px);padding:0 22px;border-radius:${d.bRadius}px;cursor:pointer;${btnBg};transition:transform ${d.motionMs}ms ease,opacity ${d.motionMs}ms ease}
.pv-btn:hover{transform:translateY(-2px)}.pv-btn:focus-visible{outline:3px solid ${d.accent};outline-offset:3px}
.pv-nav{display:flex;gap:18px;align-items:center;margin-bottom:${gap}px;font-size:.9em}.pv-nav span{color:${mute}}
.pv-nav.top b{margin-right:auto}.pv-nav.side{flex-direction:column;align-items:flex-start;float:left;width:120px;margin-right:${gap}px;gap:10px}
.pv-nav.pill{position:sticky;bottom:12px;justify-content:center;width:fit-content;margin:0 auto ${gap}px;padding:8px 18px;border-radius:999px;background:${ink};}.pv-nav.pill span{color:${d.dark ? '#111' : '#fff'}}
.pv-nav.compact{justify-content:space-between}.pv-nav .burger{font-size:1.3em;color:${ink}}
.pv-icons{width:72px;display:inline-block}.pv-icons svg{width:100%;height:auto;display:block}
.pv-hero{margin-bottom:${gap}px}.pv-hero.center{text-align:center}.pv-hero.center p{margin-inline:auto}
.pv-mag{display:grid;grid-template-columns:1fr 1fr;gap:${gap}px;align-items:end;margin-bottom:${gap}px}
.pv-lab{display:grid;grid-template-columns:1.2fr .8fr;gap:${gap}px;align-items:start;margin-bottom:${gap}px}.pv-lab .pv-heroimg{transform:rotate(3deg) translateY(20px)}
.pv-heroimg.wide{margin:${gap}px 0}
.pv-atmos{position:relative;margin:-${pad}px -${pad}px ${gap}px}.pv-atmos .pv-heroimg{border-radius:0;clip-path:none;filter:brightness(.55)}.pv-atmos-copy{position:absolute;inset:auto 0 0 0;padding:${pad}px;color:#fff}.pv-atmos-copy .pv-kicker{color:#ddd}
.pv-items{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:${gap}px;margin-bottom:${gap}px}
.pv-item{${sepCss};padding-top:${d.sep === 'B' ? gap / 2 + 'px' : ''}}.pv-item p{color:${mute};font-size:.88em}
.pv-about{${d.sep === 'B' ? `border-top:1px solid ${line};padding-top:${gap / 2}px` : ''}}
.pv-orn{display:flex;align-items:center;gap:10px;color:var(--accent,${d.accent});margin-bottom:10px}.pv-orn span{flex:1;height:1px;background:currentColor;opacity:.5}
.pv-orn.rich{display:block;white-space:nowrap;overflow:hidden;letter-spacing:4px;border-block:3px double currentColor;padding:2px 0}
.pv-acc{display:inline-block;vertical-align:middle;width:${Math.max(14, Math.round(Number((tokenList(profile).find((t) => t.name === '--accent-ratio')?.value || '15%').replace('%', '')) * 2.4))}px;height:10px;margin-right:8px;background:var(--accent,${d.accent})}.pv-no{color:var(--accent,${d.accent})}
.pv-x1{font-size:1.25em}.pv-x2{font-family:${FONTS.mono};font-weight:400;font-size:.55em;color:${d.accent};margin-left:.2em;vertical-align:top}
.pv-tex{position:absolute;inset:0;pointer-events:none;opacity:${((d.texture / 100) * 0.4).toFixed(2)};background-image:radial-gradient(#0000002a 1px,transparent 1.4px);background-size:4px 4px;mix-blend-mode:multiply}
@media(max-width:640px){.pv-mag,.pv-lab{grid-template-columns:1fr}.pv-items{grid-template-columns:1fr 1fr}.pv-nav.side{float:none;flex-direction:row;width:auto}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
</style></head><body><div class="pv">${svg(<Defs />)}${body}${d.texture ? '<div class="pv-tex" aria-hidden="true"></div>' : ''}<p class="pv-kicker" style="margin-top:${gap}px">Taste Lab 预览 · 未指定的部分使用系统默认值，它们不是你的偏好。</p></div></body></html>`;
}
