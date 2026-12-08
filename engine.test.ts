import JSZip from 'jszip';
import { QUESTIONS, QMAP, SEQ, Answers, Answer } from './types';
import { validateAnswer, defaultPlayground, NO_PREF } from './validate';
import { deriveProfile, applyEdits } from './profile';
import { generateGuide, generateTokens, generatePreview, exportZip, exportFiles, generatePrompt } from './outputs';
import { OPT } from './content';

function fullAnswers(pick: (i: number) => number = () => 0): Answers {
  const out: Answers = {};
  QUESTIONS.forEach((q, i) => {
    let a: Answer;
    if (q.type === 'single') a = { value: q.options[pick(i) % q.options.length].id, skipped: false };
    else if (q.type === 'multi') a = { value: [q.options[pick(i) % q.options.length].id], skipped: false };
    else if (q.type === 'matrix') a = { value: Object.fromEntries(q.rows!.map((r) => [r, q.choices![0]])), skipped: false };
    else a = { value: defaultPlayground(q), skipped: false, touched: [] };
    out[q.id] = a;
  });
  return out;
}

describe('question bank & sequences', () => {
  it('has 47 unique IDs', () => { expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(47); expect(SEQ.long.length).toBe(47); expect(new Set(SEQ.long).size).toBe(47); });
  it('short has 22 unique, all in long', () => { expect(new Set(SEQ.short).size).toBe(22); SEQ.short.forEach((id) => expect(SEQ.long).toContain(id)); });
  it('upgrade is exactly 25 = long − short, no repeats', () => {
    expect(SEQ.upgrade.length).toBe(25); expect(new Set(SEQ.upgrade).size).toBe(25);
    SEQ.upgrade.forEach((id) => expect(SEQ.short).not.toContain(id));
    expect(new Set([...SEQ.short, ...SEQ.upgrade])).toEqual(new Set(SEQ.long));
  });
  it('every option has content (caption + instruction)', () => {
    for (const q of QUESTIONS) for (const o of q.options) { expect(OPT[q.id]?.[o.id]?.en, `${q.id}:${o.id}`).toBeTruthy(); expect(OPT[q.id][o.id].zh).toBeTruthy(); }
  });
});

describe('validateAnswer', () => {
  it('accepts valid answers of every type', () => { const a = fullAnswers(); for (const q of QUESTIONS) expect(validateAnswer(q, a[q.id]), q.id).toBeNull(); });
  it('rejects bad values', () => {
    expect(validateAnswer(QMAP['ART-01'], { value: 'Z', skipped: false })).toBeTruthy();
    expect(validateAnswer(QMAP['ART-07'], { value: ['A', 'B', 'C', 'D'], skipped: false })).toMatch(/max/);
    expect(validateAnswer(QMAP['COMP-02'], { value: { 'layout.whitespace_preference': 57 }, skipped: false })).toMatch(/step/);
    expect(validateAnswer(QMAP['COLOR-05'], { value: { 'color.accent_color': '#000000', 'color.accent_ratio_percent': 15 }, skipped: false })).toBeTruthy();
    expect(validateAnswer(QMAP['NEG-03'], { value: { gradients: 'maybe' }, skipped: false })).toBeTruthy();
  });
  it('accepts no-preference, empty multi, partial matrix', () => {
    expect(validateAnswer(QMAP['ART-01'], { value: NO_PREF, skipped: false })).toBeNull();
    expect(validateAnswer(QMAP['NEG-02'], { value: [], skipped: false })).toBeNull();
    expect(validateAnswer(QMAP['NEG-03'], { value: { gradients: 'never' }, skipped: false })).toBeNull();
  });
});

describe('deriveProfile', () => {
  it('skipped and unanswered questions produce only unknowns, no instructions', () => {
    const p = deriveProfile('short', { 'ART-01': { value: null, skipped: true } });
    expect(p.preferences.every((x) => x.status === 'unknown' && x.instruction === null)).toBe(true);
    expect(p.coverage).toEqual({ answered: 0, skipped: 1, total: 22 });
    expect(generateTokens(p)).toMatch(/No confirmed parameters/);
    expect(generateGuide(p)).not.toMatch(/Monet/);
  });
  it('distinguishes empty confirmed multi from unanswered', () => {
    const empty = deriveProfile('short', { 'NEG-02': { value: [], skipped: false } }).preferences.find((x) => x.field === 'boundaries.avoid_features')!;
    const none = deriveProfile('short', {}).preferences.find((x) => x.field === 'boundaries.avoid_features')!;
    expect(empty.status).toBe('confirmed'); expect(empty.evidence).toEqual(['NEG-02:none_selected']);
    expect(none.status).toBe('unknown');
  });
  it('matrix rows are distinct fields; skipped rows unknown', () => {
    const p = deriveProfile('long', { 'NEG-03': { value: { gradients: 'never' }, skipped: false } });
    expect(p.preferences.find((x) => x.field === 'boundaries.strictness.gradients')!.status).toBe('confirmed');
    expect(p.preferences.find((x) => x.field === 'boundaries.strictness.large_radius')!.status).toBe('unknown');
  });
  it('weight-1 references are tentative and use cautious wording', () => {
    const pr = deriveProfile('short', { 'ART-01': { value: 'A', skipped: false } }).preferences.find((x) => x.field === 'art.landscape')!;
    expect(pr.status).toBe('tentative'); expect(pr.instruction).toMatch(/may/i);
  });
  it('playground: unchanged defaults marked accepted, moved values not', () => {
    const v = { ...defaultPlayground(QMAP['UI-01']), 'components.button.radius_px': 12 };
    const p = deriveProfile('short', { 'UI-01': { value: v, skipped: false, touched: ['components.button.radius_px'] } });
    expect(p.preferences.find((x) => x.field === 'components.button.radius_px')!.acceptedDefault).toBe(false);
    expect(p.preferences.find((x) => x.field === 'components.button.height_px')!.acceptedDefault).toBe(true);
  });
  it('flags conflicts between explicit avoid and a preference', () => {
    const ui = { ...defaultPlayground(QMAP['UI-01']), 'components.button.radius_px': 24 };
    const p = deriveProfile('short', { 'NEG-02': { value: ['B'], skipped: false }, 'UI-01': { value: ui, skipped: false, touched: ['components.button.radius_px'] } });
    expect(p.conflicts.length).toBe(1);
    expect(p.preferences.find((x) => x.field === 'components.button.radius_px')!.status).toBe('conflicting');
    expect(generateGuide(p)).toMatch(/Possible conflict/);
  });
  it('archetype needs multiple independent hits, otherwise mixed/insufficient', () => {
    expect(deriveProfile('short', { 'ART-01': { value: 'D', skipped: false } }).archetype.label).toBeNull();
    const a = deriveProfile('long', fullAnswers()).archetype;
    expect(['single', 'mixed']).toContain(a.kind);
    a.scores.forEach((s) => expect(s.hits).toBeLessThanOrEqual(s.opportunities));
  });
  it('user edits add user_edit evidence and can confirm into tokens', () => {
    const p = deriveProfile('long', { 'TYPE-01': { value: 'A', skipped: false } });
    expect(generateTokens(p)).not.toMatch(/--heading-font/);
    const e = applyEdits(p, { 'typography.display_category|general': { status: 'confirmed' } });
    expect(e.preferences.find((x) => x.field === 'typography.display_category')!.evidence).toContain('user_edit');
    expect(generateTokens(e)).toMatch(/--heading-font/);
  });
});

describe('exports', () => {
  it('are deterministic for the same answers', async () => {
    const a = fullAnswers((i) => i * 7);
    const p1 = deriveProfile('long', a), p2 = deriveProfile('long', JSON.parse(JSON.stringify(a)));
    expect(exportFiles(p1)).toEqual(exportFiles(p2));
    expect(generatePrompt(p1)).toEqual(generatePrompt(p2));
    expect(Array.from(await exportZip(p1))).toEqual(Array.from(await exportZip(p2)));
  });
  it('ZIP opens and contains required files; preview uses tokens', async () => {
    const p = deriveProfile('long', fullAnswers((i) => i));
    const z = await JSZip.loadAsync(await exportZip(p));
    for (const f of ['SKILL.md', 'corrections.md', 'aesthetic-guide.md', 'preferences.json', 'design-tokens.css', 'design-preview.html', 'references/reference-notes.md']) expect(z.file(`personal-aesthetic/${f}`), f).toBeTruthy();
    const json = JSON.parse(await z.file('personal-aesthetic/preferences.json')!.async('string'));
    expect(json.profile.mode).toBe('long');
    expect(generatePreview(p)).toMatch(/design-tokens\.css/);
    expect(generatePreview(p)).toMatch(/var\(--accent/);
  });
  it('tokens contain only confirmed values', () => {
    const p = deriveProfile('long', fullAnswers());
    const css = generateTokens(p);
    expect(css).not.toMatch(/--accent:/); // untouched defaults are weak evidence, not tokens
    expect(css).not.toMatch(/--whitespace-preference/);
    expect(css).not.toMatch(/--heading-weight/); // TYPE-03 is weight 2 → supported, not confirmed
  });
  it('moved values become ranges; accent becomes a colour region', () => {
    const p = deriveProfile('long', ORNATE_ADMIRER);
    const r = p.preferences.find((x) => x.field === 'components.button.radius_px')!;
    expect(r.status).toBe('confirmed'); expect(r.instruction).toMatch(/0–4px/);
    const a = p.preferences.find((x) => x.field === 'color.accent_color')!;
    expect(a.status).toBe('supported'); expect(a.instruction).toMatch(/relative choice in that context/); expect(a.instruction).toMatch(/not a signature colour/);
    expect(generateTokens(p)).not.toMatch(/--accent:/);
    expect(generateTokens(p)).toMatch(/any of 0–4 fits/);
  });
  it('user note is sanitized', () => {
    const p = deriveProfile('short', fullAnswers());
    const e = applyEdits(p, { 'color.accent_color|general': { note: '<script>*/ body{}' } });
    const n = e.preferences.find((x) => x.field === 'color.accent_color')!.note!;
    expect(n).not.toMatch(/[<>{}]|\*\//);
  });
});

import { deriveObservations } from './insights';
import { deriveDirection } from './direction';
import { ORNATE_ADMIRER } from './persona';
describe('observations & direction', () => {
  it('no answers → no observations, preview uses only system defaults', () => {
    const p = deriveProfile('short', {});
    expect(deriveObservations(p)).toEqual([]);
    expect(deriveDirection(p).decisions.every((d) => d.status === 'default')).toBe(true);
  });
  it('detects admire-vs-use gap with evidence, deterministically', () => {
    for (const q of Object.keys(ORNATE_ADMIRER)) expect(validateAnswer(QMAP[q], ORNATE_ADMIRER[q]), q).toBeNull();
    const p = deriveProfile('long', ORNATE_ADMIRER);
    const o = deriveObservations(p);
    expect(o[0].kind).toBe('gap');
    expect(o[0].evidence).toContain('ART-02:C');
    expect(o.some((x) => x.kind === 'context')).toBe(true);
    expect(deriveObservations(deriveProfile('long', JSON.parse(JSON.stringify(ORNATE_ADMIRER))))).toEqual(o);
  });
  it('every non-default decision carries evidence', () => {
    const d = deriveDirection(deriveProfile('long', ORNATE_ADMIRER));
    for (const x of d.decisions) if (x.status !== 'default') expect(x.evidence.length, x.area).toBeGreaterThan(0);
    expect(d.layout).toBe('magazine');
  });
});

import { generateReport } from './report';
describe('written report', () => {
  it('is prose: no question ids, no unfilled variables', () => {
    for (const ans of [ORNATE_ADMIRER, fullAnswers((i) => i * 3), {}]) {
      const r = generateReport(deriveProfile('long', ans as any));
      const text = r.lead + r.sections.flatMap((s) => s.paras).join('');
      expect(text).not.toMatch(/[A-Z]{2,5}-\d{2}/);
      expect(text).not.toMatch(/\{[^}]+\}/);
    }
  });
  it('tells the admire-vs-use story for the persona', () => {
    const r = generateReport(deriveProfile('long', ORNATE_ADMIRER));
    expect(r.sections[0].title).toBe('你怎么感知美');
    const o = r.sections.find((s) => s.title === '你的审美取向')!;
    expect(o.paras.join('')).toContain('你欣赏的，和你愿意每天用的，不是同一种东西。');
    expect(o.paras.join('')).toContain('可轮到自己每天用的东西');
  });
});

describe('navigation export', () => {
  it('skill and prompt start from purpose and theme colour', () => {
    const p = deriveProfile('long', ORNATE_ADMIRER);
    const f = exportFiles(p);
    expect(f['SKILL.md']).toMatch(/Read the purpose/); expect(f['SKILL.md']).toMatch(/do not stop to ask/); expect(f['SKILL.md']).toMatch(/Imagery only where the content needs it/);
    expect(f['aesthetic-guide.md']).toMatch(/## Core/); expect(f['aesthetic-guide.md']).toMatch(/## Inspiration only/);
    expect(f['aesthetic-guide.md']).toMatch(/Memorable \(e.g. a personal website\): 80\/100/);
    const pr = generatePrompt(p);
    expect(pr.indexOf('Colour:')).toBeLessThan(pr.indexOf('How I decide'));
  });
});

import { coreCandidates } from './profile';
import { CORE_KEY } from './types';
import { buildOrder, startMode, upgrade, INTER, CORE, PART2, initialState } from '../ui/store';
describe('two-part order + core check', () => {
  it('puts the exhibition first, then intermission, the manual, and the core check', () => {
    const o = startMode('short').order;
    const i = o.indexOf(INTER);
    expect(i).toBeGreaterThan(0);
    expect(o.slice(0, i).every((id) => !PART2.has(id))).toBe(true);
    expect(o.slice(i + 1).every((id) => PART2.has(id))).toBe(true);
    expect(o.includes(CORE)).toBe(false);
    expect(o.filter((id) => id !== INTER && id !== CORE).sort()).toEqual([...SEQ.short].sort());
  });
  it('upgrade keeps short answers and starts after the short order', () => {
    const s = upgrade({ ...startMode('short'), phase: 'results' });
    expect(s.upgradeStart).toBe(buildOrder(SEQ.short).length);
    expect(s.order.slice(s.upgradeStart).filter((id) => id !== INTER && id !== CORE).sort()).toEqual([...SEQ.upgrade].sort());
    expect(initialState().phase).toBe('landing');
  });
  it('applies everywhere / depends / wrong', () => {
    const base = deriveProfile('long', ORNATE_ADMIRER);
    const cands = coreCandidates(base.preferences);
    expect(cands.length).toBeGreaterThan(2);
    const [a, b, c] = cands;
    const answers = { ...ORNATE_ADMIRER, [CORE_KEY]: { value: { [a.field]: 'everywhere', [b.field]: 'depends', [c.field]: 'wrong' } as any, skipped: false } };
    const p = deriveProfile('long', answers);
    const get = (f: string) => p.preferences.find((x) => x.field === f)!;
    expect(get(a.field).status).toBe('confirmed');
    expect(get(b.field).scope).toBe('depends');
    expect(get(c.field).status).toBe('unknown');
    const guide = generateGuide(p);
    expect(guide).toContain('Only in some projects');
    expect(guide).toContain(`Not them: "${c.instruction}"`);
    const prompt = generatePrompt(p);
    expect(prompt).toContain(b.instruction!);
    expect(prompt).not.toContain(c.instruction!);
  });
});
