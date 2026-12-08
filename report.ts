/**
 * Written Chinese report, assembled from copy blocks (copy.ts). Prose only: no question IDs,
 * no option letters, no lists of answers. Unknowns stay unknown.
 */
import { Profile, QMAP } from './types';
import { OPT, ARCHETYPE_ZH } from './content';
import { collectHits, FAMILIES, Domain } from './insights';
import { COPY, fill } from './copy';
import { WORKS } from './works';

export interface ReportSection { title: string; paras: string[] }

const joinZh = (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join('、')}和${xs[xs.length - 1]}`);
const CTX_ZH: Record<string, string> = { personal_website: '个人网站', utility_app: '每天用的工具', presentation: '演示文稿', social_poster: '社交海报' };
const NEVER_ZH: Record<string, string> = { gradients: '渐变', large_radius: '大圆角', decorative_illustration: '装饰性插画', strong_color_contrast: '强烈色彩对比', experimental_layout: '实验性版式', complex_motion: '复杂动效' };

export function generateReport(profile: Profile): { kicker: string; type: { name: string; tagline: string } | null; lead: string; sections: ReportSection[] } {
  const { mode, answers } = profile;
  const hits = collectHits(mode, answers);
  const val = (id: string) => { const a = answers[id]; return a && !a.skipped ? a.value : null; };
  const count = (f: string, ds: Domain[]) => ds.reduce((n, d) => n + hits[f][d].length, 0);
  const rank = (ds: Domain[]) => Object.keys(FAMILIES).map((f) => [f, count(f, ds)] as [string, number]).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).map(([f]) => f);

  const artTop = rank(['art']), useTop = rank(['make', 'use']);
  const morris = val('ART-08') as Record<string, string> | null;
  const morrisSplit = !!(morris && morris.art === 'like' && morris.website && morris.website !== 'like');
  const sawApart = val('PHIL-04') === 'C';

  // gap: what you admire is not what you use
  let gap: { a: string; b: string } | null = null;
  if (artTop[0] && useTop[0] && artTop[0] !== useTop[0] && !useTop.slice(0, 2).includes(artTop[0]) && !artTop.slice(0, 2).includes(useTop[0])) gap = { a: artTop[0], b: useTop[0] };

  // threads: one quality across ≥3 domains
  const threads = Object.keys(FAMILIES)
    .map((f) => ({ f, doms: (['art', 'make', 'use', 'mind'] as Domain[]).filter((d) => hits[f][d].length).length, n: count(f, ['art', 'make', 'use', 'mind']) }))
    .filter((t) => t.doms >= 3 && t.n >= 3).sort((x, y) => y.doms - x.doms || y.n - x.n)
    .filter((t) => !gap || (t.f !== gap.a && t.f !== gap.b));

  // ── 你怎么感知美 (from the exhibition picks only) ──
  const seeTop = rank(['art', 'make']);
  const lead = seeTop[0] ? PERCEIVE[seeTop[0]].lead : profile.coverage.answered < 6 ? COPY['L-2'] : COPY['L-1'];
  const sections: ReportSection[] = [];
  const pc: string[] = [];
  if (seeTop[0]) {
    const works = [...hits[seeTop[0]].art, ...hits[seeTop[0]].make].map((e) => WORKS[e.replace(':', '-')]).filter(Boolean).slice(0, 2);
    const nm = (w: [string, string, string]) => (w[0] === '杂志封面' ? `《${w[1]}》的封面` : `${w[0]}的《${w[1]}》`);
    const proof = works.length === 2 ? `在展厅里，你停在了${nm(works[0])}和${nm(works[1])}前面。` : works.length === 1 ? `在展厅里，你停在了${nm(works[0])}前面。` : '';
    pc.push(`${PERCEIVE[seeTop[0]].body}${proof}`);
    if (seeTop[1]) pc.push(`${PERCEIVE[seeTop[1]].second}`);
    const n = (fs: string[]) => fs.reduce((x, f) => x + count(f, ['art', 'make']), 0);
    const slow = n(['ornament', 'atmos', 'restraint', 'classic', 'natural']), fast = n(['expressive', 'future', 'order']);
    const feel = n(['atmos', 'expressive', 'natural']), know = n(['order', 'restraint', 'classic']);
    const tempo = slow >= fast + 3 ? COPY['P-slow'] : fast >= slow + 3 ? COPY['P-fast'] : '';
    const mind = feel >= know + 3 ? COPY['P-feel'] : know >= feel + 3 ? COPY['P-know'] : '';
    if (tempo || mind) pc.push(`${tempo}${mind}`);
  } else pc.push(COPY['W-1']);
  sections.push({ title: '你怎么感知美', paras: pc });

  // ── 你的审美价值观 ──
  const rules = ['PHIL-01', 'PHIL-06', 'PHIL-05', 'PHIL-04', 'PHIL-02', 'PHIL-03'].map((id) => { const v = val(id); return typeof v === 'string' && COPY[`R-${id}-${v}`] ? COPY[`R-${id}-${v}`] : null; }).filter(Boolean) as string[];
  const goals = val('ART-07') as string[] | null;
  const pv: string[] = [];
  if (rules.length) pv.push(`${COPY['V-0']}${rules.slice(0, 2).join('')}`);
  if (rules.length > 2) pv.push(rules.slice(2).join(''));
  if (goals?.length) pv.push(goalSentence(goals));
  if (pv.length) sections.push({ title: '你的审美价值观', paras: pv });

  // ── 你的审美取向 ──
  const p2: string[] = [];
  if (gap) {
    const extra = [morrisSplit ? COPY['G-3'] : '', sawApart ? COPY['G-4'] : ''].join('');
    p2.push(`${COPY['G-1']}${COPY[`F-${gap.a}-2`]}可轮到自己每天用的东西，${COPY[`F-${gap.b}-3`]}`);
    p2.push(`${extra}${COPY['G-2']}`);
  } else {
    if (artTop[0]) p2.push(COPY[`F-${artTop[0]}-2`]);
    if (useTop[0]) p2.push(`轮到自己每天用的东西，${COPY[`F-${useTop[0]}-3`]}`);
    if (morrisSplit || sawApart) p2.push([morrisSplit ? COPY['G-3'] : '', sawApart ? COPY['G-4'] : ''].join(''));
  }
  const thread = threads.find((t) => t.f !== seeTop[0]);
  if (thread) p2.push(`${fill('T-2', { 眼光: FAMILIES[thread.f].zh })}${COPY[`F-${thread.f}-2`]}`);
  sections.push({ title: '你的审美取向', paras: p2.length ? p2 : [COPY['W-1']] });

  // ── 场合 ──
  const ctx = val('CTX-04') as Record<string, number> | null;
  if (ctx) {
    const vs = Object.entries(ctx).map(([k, v]) => [k.split('.')[1], Number(v)] as [string, number]);
    const hi = vs.reduce((x, y) => (y[1] > x[1] ? y : x)), lo = vs.reduce((x, y) => (y[1] < x[1] ? y : x));
    const touched = (answers['CTX-04']?.touched?.length ?? 0) > 0;
    if (hi[1] - lo[1] >= 40) sections.push({ title: '不同场合的你', paras: [fill('C-1', { 高场合: CTX_ZH[hi[0]], 高程度: hi[1] >= 75 ? '把个性放得很开' : '多露一点自己', 低场合: CTX_ZH[lo[0]], 低程度: lo[1] <= 25 ? '几乎把自己收起来' : '收着一点' })] });
    else if (hi[1] - lo[1] <= 15 && touched) sections.push({ title: '不同场合的你', paras: [COPY['C-2']] });
  }

  // ── 禁区 (interpreted, not a copy of the picks) ──
  const bounds = boundarySentence(val('NEG-02') as string[] | null, val('NEG-01') as string[] | null, val('NEG-03') as Record<string, string> | null);
  if (bounds.length) sections.push({ title: '你受不了什么', paras: bounds });

  // ── 还没说清的 ──
  const p7 = profile.conflicts.slice(0, 2).map((c) => fill('X-1', { 矛盾: c.message }));
  if (profile.preferences.some((p) => p.status === 'unknown')) p7.push(COPY['U-1']);
  p7.push(COPY['E-1']);
  sections.push({ title: '最后', paras: p7 });

  return { kicker: '你的审美报告', type: seeTop[0] ? { name: TYPE_ZH[seeTop[0]], tagline: TYPE_LINE[seeTop[0]] } : null, lead, sections };
}

/** How each quality shows up in perception: what catches the eye first. */
const PERCEIVE: Record<string, { lead: string; body: string; second: string }> = {
  order: { lead: '你先看见骨架，再看见表面。', body: '你看一样东西，最先注意到的是它怎么搭起来的：线往哪里走，块面怎么分，整体站不站得稳。结构对了，你才会开始欣赏别的。', second: '除了骨架，你也会留意东西是不是各就各位、层次是否清楚。' },
  restraint: { lead: '你先看见空白，再看见东西。', body: '别人看一幅画里画了什么，你会先注意到哪里没画。空出来的地方、安静下来的那一块，对你来说和画出来的部分一样重要。', second: '除此之外，你对"少"很敏感：多一样东西，你马上就能感觉到。' },
  ornament: { lead: '你愿意为细节停下来。', body: '你是会凑近看的人。一圈花边、一片重复的纹样、一层层的工艺，别人一扫而过，你却能看出里面花了多少时间，也被这份时间打动。', second: '你也会被细节吸引：越看越多的纹样和手工，会让你多停一会儿。' },
  expressive: { lead: '颜色和力度，最先抓住你。', body: '颜色撞得狠一点、笔触粗一点、形状出格一点的东西，会让你一眼停下来。你对"差不多"的东西很快就会厌倦，总想要一点心跳。', second: '你也会被大胆的东西吸引：浓烈的颜色、带着力气的笔触。' },
  natural: { lead: '你先感觉到质地，再看到形状。', body: '纸的纤维、木头的纹路、陶器上不太对称的边，这些"有人碰过"的痕迹最先让你有感觉。比起机器般的完美，你更信任手。', second: '你也在意质地：能看出材料和手作痕迹的东西，会让你觉得它是活的。' },
  atmos: { lead: '你先看见光，再看见东西。', body: '你记住一张画，往往不是因为画了什么，而是那里面的光和空气。窗边的光、雾、黄昏，那种说不清的情绪会先于内容抵达你。', second: '你也对光很敏感：柔和的、朦胧的画面，会让你安静下来。' },
  classic: { lead: '你被时间留下的东西打动。', body: '你喜欢经得起时间的东西：老派的版式、端正的字、用了很多年还好看的造型。它们身上那种不急不躁的笃定，最先让你信服。', second: '你也偏爱有来历的东西，经典的规矩会让你安心。' },
  future: { lead: '你被精确和材料本身吸引。', body: '金属的反光、利落的几何、像雕塑一样的体量，最先抓住你的是那种冷静的精确。你欣赏把一件事做到极致的东西。', second: '你也会被利落的造型和工业感的材料吸引。' },
};

const TYPE_ZH: Record<string, string> = { order: '理性主义者', restraint: '纯粹主义者', ornament: '繁复主义者', expressive: '反叛者', natural: '自然主义者', atmos: '诗人', classic: '收藏家', future: '未来主义者' };
const TYPE_LINE: Record<string, string> = {
  order: '相信好东西都有骨架。', restraint: '相信少一点，才看得见。', ornament: '相信细节里住着用心。',
  expressive: '受不了平庸，宁可冒险也不要无聊。', natural: '信任有温度、有手的痕迹的东西。', atmos: '记住的是那一刻的光和空气。',
  classic: '相信经得起时间的东西。', future: '被精确和来自明天的材料吸引。',
};

const GOAL_PHRASE: Record<string, string> = { A: '让人安静下来', B: '带你去别的地方', C: '让你一下子觉得自己很小', D: '引着你一直往下追问', E: '出其不意地逗你一下', F: '勾起一点旧日的记忆', G: '单纯好看就够了', H: '让你回头想想自己' };
function goalSentence(goals: string[]): string {
  const ps = goals.map((g) => GOAL_PHRASE[g]).filter(Boolean);
  const think = goals.some((g) => ['C', 'D', 'H'].includes(g)), ease = goals.some((g) => ['A', 'G'].includes(g));
  const head = ps.length >= 2 ? `在你看来，一件好作品最好能${ps[0]}，或者${ps[1]}。` : `在你看来，一件好作品最好能${ps[0]}。`;
  const tail = think && !ease ? '你不太满足于"好看"本身，更在意它在你心里留下了什么。' : ease && !think ? '你不需要艺术讲大道理，舒服、好看，本身就是它的价值。' : think && ease ? '你既要它让人放松，也要它留点东西给你回味。' : '';
  return head + tail;
}

const NOISE = ['excess_gradients', 'excess_rounding', 'card_heavy', 'excess_shadows', 'excess_ornament', 'chaotic', 'gratuitous_motion', 'excess_saturation'];
const FLAT = ['excess_muting', 'too_sparse', 'generic_fonts', 'template_like', 'unnatural_imagery'];
const POSE = ['excess_retro', 'excess_tech'];
function boundarySentence(avoid: string[] | null, sites: string[] | null, strict: Record<string, string> | null): string[] {
  const tags = (avoid ?? []).map((o) => QMAP['NEG-02']?.options.find((x) => x.id === o)?.tags[0]).filter(Boolean) as string[];
  const n = tags.filter((t) => NOISE.includes(t)).length, f = tags.filter((t) => FLAT.includes(t)).length, p = tags.filter((t) => POSE.includes(t)).length;
  const siteTags = (sites ?? []).map((o) => QMAP['NEG-01']?.options.find((x) => x.id === o)?.tags[0]).filter(Boolean) as string[];
  const loud = siteTags.filter((t) => ['gradient_reference', 'ornate_reference', 'cute_reference', 'experimental_reference'].includes(t)).length;
  const bland = siteTags.filter((t) => ['corporate_reference', 'minimal_reference'].includes(t)).length;
  const out: string[] = [];
  if (n && f) out.push('你的雷区在两头。一头是"多余"：不为任何目的服务的装饰、阴影和动效，会让你觉得吵；另一头是"平庸"：灰扑扑、套模板、没个性的东西，同样留不住你。你要的是每一处都有理由，又不能没有脾气。');
  else if (n) out.push('你对"多余"很敏感。不为任何目的服务的装饰、阴影、动效，在你眼里都是噪音。东西可以丰富，但每一样都得有它在那里的理由。');
  else if (f) out.push('比起"太多"，你更怕"太平"。灰扑扑、套模板、看不出是谁做的东西，最容易让你失去兴趣。');
  if (p) out.push('你也不喜欢刻意摆出来的风格，复古或科技感一旦用力过头，就只剩下姿态。');
  if (loud && !bland) out.push('让你转身就走的网站，往往是太用力的那种：浑身都在喊"看我"。');
  else if (bland && !loud) out.push('让你转身就走的网站，往往是太安全的那种：正确，但没有人味。');
  else if (loud && bland) out.push('太用力和太安全的网站，你都不太买账。');
  if (strict && Object.values(strict).some((c) => c === 'never')) out.push('而且其中有几样不是轻微的偏好，你说得很死。在这些事上，AI 不该拿你的底线去试。');
  return out;
}
