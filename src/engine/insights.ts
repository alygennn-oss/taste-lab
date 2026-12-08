/**
 * Cross-domain observations: deterministic, evidence-backed, descriptive.
 * They describe relationships between answers (e.g. what you admire vs. what you'd use);
 * they never turn an art preference into a UI rule.
 */
import { Answers, Mode, Profile, QMAP } from './types';
import { questionIds } from './profile';
import { validateAnswer, NO_PREF } from './validate';

export const FAMILIES: Record<string, { zh: string; en: string; tags: string[] }> = {
  order: { zh: '秩序与结构', en: 'order and structure', tags: ['ordered', 'structured', 'geometric', 'strict_grid', 'symmetrical', 'precision', 'swiss', 'bauhaus', 'de_stijl', 'modernism', 'clarity', 'functional', 'informational_type', 'strong_hierarchy', 'catalog', 'stability'] },
  restraint: { zh: '克制与留白', en: 'restraint and quiet', tags: ['minimal', 'restrained', 'no_ornament', 'whitespace', 'quiet', 'muted', 'simplified', 'subtle', 'low_contrast', 'calm', 'text_led', 'no_motion', 'subtle_motion', 'longform', 'white_surface', 'studio_clean', 'thin_outline'] },
  ornament: { zh: '装饰与细节', en: 'ornament and detail', tags: ['ornate', 'patterned', 'art_nouveau', 'rococo', 'detailed', 'restrained_ornament', 'layered'] },
  expressive: { zh: '表现与实验', en: 'expression and experiment', tags: ['expressive', 'experimental', 'freeform', 'gestural', 'saturated', 'fauvism', 'pop_art', 'memphis', 'psychedelic', 'postmodern', 'playful', 'dynamic', 'expressive_type', 'unusual', 'challenge', 'collage', 'playful_motion', 'high_contrast', 'multicolor', 'complementary'] },
  natural: { zh: '自然与手作', en: 'nature and the handmade', tags: ['natural', 'organic', 'handmade', 'craft', 'wood', 'paper', 'ceramic', 'imperfection', 'intentional_imperfection', 'hand_drawn', 'handwritten', 'hand_drawn_icon', 'botanical', 'scandinavian', 'warm', 'process_priority'] },
  atmos: { zh: '氛围与诗意', en: 'atmosphere and poetry', tags: ['atmospheric', 'soft_light', 'romantic', 'romanticism', 'mysterious', 'introspective', 'reflective', 'film_grain', 'sublime', 'dramatic', 'impressionism', 'immersive', 'color_field', 'soft_edges'] },
  classic: { zh: '古典与时间感', en: 'the classical and the timeworn', tags: ['historical', 'classical', 'classic', 'nostalgic', 'engraving', 'harmonious', 'realistic', 'warm_editorial', 'editorial'] },
  future: { zh: '工业与未来感', en: 'the industrial and futuristic', tags: ['industrial', 'metallic', 'glass', 'sculptural', 'matte_plastic', 'dark_professional', 'dark_surface'] },
};

export type Domain = 'art' | 'make' | 'use' | 'mind';
const DOMAIN_ZH: Record<Domain, string> = { art: '欣赏的艺术与物件', make: '视觉与版式', use: '界面与日常工具', mind: '审美观念' };
export function domainOf(qid: string): Domain | null {
  if (qid.startsWith('NEG')) return null;
  if (/^ART-(0[1-6]|09|1[0-2])$/.test(qid) || ['DES-01', 'DES-02', 'DES-03', 'DES-07', 'COMP-07'].includes(qid)) return 'art';
  if (qid.startsWith('UI') || qid.startsWith('CTX') || qid === 'COLOR-06') return 'use';
  if (qid.startsWith('PHIL') || qid === 'DES-06' || qid === 'ART-07') return 'mind';
  return 'make';
}

export interface Observation { kind: 'gap' | 'thread' | 'rule' | 'context' | 'tension'; zh: string; zhBody: string; en: string; evidence: string[]; weight: number }

export interface Hits { [fam: string]: Record<Domain, string[]> }
export function collectHits(mode: Mode, answers: Answers): Hits {
  const hits: Hits = {};
  for (const f of Object.keys(FAMILIES)) hits[f] = { art: [], make: [], use: [], mind: [] };
  for (const id of questionIds(mode)) {
    const q = QMAP[id]; const a = answers[id]; const d = domainOf(id);
    if (!d || !a || a.skipped || validateAnswer(q, a) || a.value === NO_PREF) continue;
    const chosen = q.type === 'single' ? [a.value as string] : q.type === 'multi' ? (a.value as string[]) : [];
    for (const o of chosen) {
      const tags = q.options.find((x) => x.id === o)?.tags || [];
      for (const [f, def] of Object.entries(FAMILIES)) if (tags.some((t) => def.tags.includes(t)) && !hits[f][d].includes(`${id}:${o}`)) hits[f][d].push(`${id}:${o}`);
    }
  }
  return hits;
}

const ans = (answers: Answers, id: string) => { const a = answers[id]; return a && !a.skipped ? a.value : null; };

export function deriveObservations(profile: Profile): Observation[] {
  const { mode, answers } = profile;
  const hits = collectHits(mode, answers);
  const out: Observation[] = [];
  const total = (f: string, ds: Domain[]) => ds.reduce((n, d) => n + hits[f][d].length, 0);

  // ── 1. Admire vs use ──
  const pairs: [string, string][] = [['ornament', 'restraint'], ['expressive', 'restraint'], ['expressive', 'order'], ['atmos', 'order'], ['ornament', 'order']];
  const morris = ans(answers, 'ART-08') as Record<string, string> | null;
  const morrisSplit = morris && morris.art === 'like' && morris.website && morris.website !== 'like';
  const phil04 = ans(answers, 'PHIL-04'); const phil01 = ans(answers, 'PHIL-01');
  let gapDone = false;
  for (const [admire, use] of pairs) {
    const artEv = hits[admire].art, useEv = [...hits[use].make, ...hits[use].use], admireInUse = total(admire, ['make', 'use']);
    if (artEv.length >= 2 && useEv.length >= 2 && admireInUse <= Math.floor(artEv.length / 2)) {
      const extra: string[] = []; const extraEv: string[] = [];
      if (morrisSplit) { extra.push('莫里斯的花鸟图案你作为艺术喜欢，用在网站上却不想要'); extraEv.push(`ART-08:art=${morris!.art}`, `ART-08:website=${morris!.website}`); }
      if (phil04 === 'C') { extra.push('你自己也说过，欣赏不一定要用'); extraEv.push('PHIL-04:C'); }
      if (phil01 === 'C') { extra.push('你认为艺术品和家具应该分开评价'); extraEv.push('PHIL-01:C'); }
      out.push({
        kind: 'gap', weight: 5,
        zh: '你欣赏的，和你愿意每天用的，不是同一种东西。',
        zhBody: `看画、挑物件时，吸引你的常常是「${FAMILIES[admire].zh}」；可一到版式和界面，你几乎总是回到「${FAMILIES[use].zh}」。${extra.length ? extra.join('；') + '。' : ''}这说明你给"欣赏"和"使用"划了一条清楚的线，帮你设计时不该把你喜欢的艺术直接搬进工具里。`,
        en: `Admires ${FAMILIES[admire].en} in art and objects but chooses ${FAMILIES[use].en} for layout and interfaces. Keep appreciation and everyday use separate: do not import the admired style into tools by default.`,
        evidence: [...artEv, ...useEv, ...extraEv],
      });
      gapDone = true; break;
    }
  }
  if (!gapDone && morrisSplit) {
    out.push({ kind: 'gap', weight: 4, zh: '喜欢看，不等于想天天用。', zhBody: `莫里斯的花鸟图案，你作为艺术${morris!.art === 'like' ? '喜欢' : '可以接受'}，用在日常物品上「${morris!.daily_objects ? ({ like: '喜欢', neutral: '一般', dislike: '不喜欢' } as any)[morris!.daily_objects] : '没回答'}」，放到网站上却「${({ like: '喜欢', neutral: '一般', dislike: '不喜欢' } as any)[morris!.website]}」。装饰性的美，在你这里有适用的场合。`, en: `Pattern-rich decoration: liked as art, ${morris!.daily_objects ?? 'unknown'} on objects, ${morris!.website} on websites. Decorative richness has a context in which it belongs.`, evidence: [`ART-08:art=${morris!.art}`, `ART-08:website=${morris!.website}`] });
  }

  // ── 2. Through-line across domains ──
  const threads = Object.keys(FAMILIES).map((f) => {
    const doms = (['art', 'make', 'use', 'mind'] as Domain[]).filter((d) => hits[f][d].length);
    return { f, doms, n: total(f, ['art', 'make', 'use', 'mind']) };
  }).filter((t) => t.doms.length >= 3 || (t.doms.length >= 2 && t.n >= 4)).sort((a, b) => b.doms.length - a.doms.length || b.n - a.n);
  for (const t of threads.slice(0, 2)) {
    const ev = (['art', 'make', 'use', 'mind'] as Domain[]).flatMap((d) => hits[t.f][d]);
    out.push({
      kind: 'thread', weight: 3 + t.doms.length / 2,
      zh: threads[0] === t ? (t.doms.length >= 4 ? `不管在看什么，你都在找「${FAMILIES[t.f].zh}」。` : `「${FAMILIES[t.f].zh}」是你反复回到的地方。`) : `另一条暗线：「${FAMILIES[t.f].zh}」。`,
      zhBody: threads[0] === t ? `它出现在${t.doms.map((d) => DOMAIN_ZH[d]).join('、')}里。这不是某一道题的偏好，而是一种反复出现的眼光。` : `它同样出现在${t.doms.map((d) => DOMAIN_ZH[d]).join('、')}里。`,
      en: `A recurring quality in what I look at, make and use: ${FAMILIES[t.f].en}. Treat it as a tendency, not a rule.`,
      evidence: ev,
    });
  }

  // ── 3. Decision rule from philosophy ──
  const R: Record<string, Record<string, [string, string]>> = {
    'PHIL-01': { A: ['美本身可以是理由', 'beauty can justify itself'], B: ['好用是底线', 'function is the baseline'], C: ['美和好用分开评价', 'judge beauty and function separately'] },
    'PHIL-06': { A: ['不必为了不同而不同', 'no need to be different for its own sake'], B: ['结构稳定，细节出彩', 'keep the structure, make the details distinctive'], C: ['宁可鲜明，不要平庸', 'rather distinctive than generic'] },
    'PHIL-05': { A: ['手作的不完美更有生命力', 'handmade imperfection feels alive'], B: ['精准本身就是美', 'precision is beautiful'], C: ['有意的不完美可以，粗糙不行', 'intentional imperfection yes, sloppiness no'] },
    'PHIL-04': { A: ['让人不安的设计也可以很迷人', 'unsettling design can be compelling'], B: ['最终还是要舒服', 'in the end it should feel comfortable'], C: ['欣赏不等于要用', 'admiring is not the same as using'] },
  };
  const parts = ['PHIL-01', 'PHIL-06', 'PHIL-05', 'PHIL-04'].map((id) => { const v = ans(answers, id) as string | null; return v && R[id][v] ? { id, v, zh: R[id][v][0], en: R[id][v][1] } : null; }).filter(Boolean) as { id: string; v: string; zh: string; en: string }[];
  if (parts.length >= 2) {
    out.push({ kind: 'rule', weight: 3, zh: '你做取舍时，有自己的顺序。', zhBody: `${parts.map((p, i) => `${['首先', '然后', '再者', '最后'][i]}，${p.zh}`).join('；')}。这比任何一种颜色或字体都更能决定一个设计像不像你。`, en: `Decision order: ${parts.map((p) => p.en).join('; then ')}.`, evidence: parts.map((p) => `${p.id}:${p.v}`) });
  }

  // ── 4. Context switching ──
  const ctx = ans(answers, 'CTX-04') as Record<string, number> | null;
  if (ctx) {
    const vals = Object.entries(ctx).map(([k, v]) => [k.split('.')[1], Number(v)] as [string, number]);
    const max = vals.reduce((a, b) => (b[1] > a[1] ? b : a)), min = vals.reduce((a, b) => (b[1] < a[1] ? b : a));
    const name: Record<string, string> = { personal_website: '个人网站', utility_app: '每日工具', presentation: '演示文稿', social_poster: '社交海报' };
    if (max[1] - min[1] >= 40) out.push({ kind: 'context', weight: 2.5, zh: '你会看场合换一副面孔。', zhBody: `在${name[max[0]]}上你想表达 ${max[1]} 分的个性，在${name[min[0]]}上只要 ${min[1]} 分。同一个人，不同场景，审美的音量完全不同。`, en: `Expression intensity varies by context: ${max[0]} ${max[1]}/100 vs ${min[0]} ${min[1]}/100.`, evidence: [`CTX-04:${max[0]}=${max[1]}`, `CTX-04:${min[0]}=${min[1]}`] });
    else if (max[1] - min[1] <= 15 && !(profile.answers['CTX-04']?.touched?.length === 0)) out.push({ kind: 'context', weight: 1.5, zh: '你在哪儿都是同一个你。', zhBody: `个人网站、工具、演示、海报，你希望的个性强度都差不多（${min[1]}–${max[1]} 分）。你的审美不太随场合切换。`, en: `Similar expression intensity across contexts (${min[1]}–${max[1]}/100).`, evidence: vals.map(([k, v]) => `CTX-04:${k}=${v}`) });
  }

  // ── 5. Tension ──
  for (const c of profile.conflicts.slice(0, 2)) out.push({ kind: 'tension', weight: 1, zh: '你心里有一点拉扯。', zhBody: `${c.message}。这不是错，只是说明在这件事上，你的原则和你的直觉不完全一致。`, en: `Tension: ${c.a} vs ${c.b}; ask before relying on either.`, evidence: [c.a, c.b] });

  return out.sort((a, b) => b.weight - a.weight);
}

/** One-paragraph portrait assembled from the strongest observations. */
export function portrait(obs: Observation[]): string | null {
  if (!obs.length) return null;
  return obs.slice(0, 2).map((o) => o.zh).join('');
}
