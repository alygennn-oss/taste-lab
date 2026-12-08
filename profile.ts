import archetypes from '../data/archetypes.json';
import scoring from '../data/scoring-rules.json';
import {
  Answers, ArchetypeResult, Conflict, Edits, Mode, Preference, Profile, Question, QMAP, Reference,
  SEQ, Status, prefKey, PlaygroundValue, CORE_KEY, CoreVerdict } from './types';
import { NO_PREF, validateAnswer } from './validate';
import { OPT, CONFLICT_RULES, ART08_REF } from './content';
import { assetFor, REAL_IMAGE_QUESTIONS } from './assets';
import { numericRange, accentRange } from './ranges';

const W = scoring.weights as Record<string, number>;
export const statusForWeight = (w: number): Status => (w >= W.explicit ? 'confirmed' : w >= W.controlled ? 'supported' : 'tentative');

/** Questions whose options reference real artworks / designs (asset sourcing required). */
export const REFERENCE_QUESTIONS: string[] = [];

/** Questions answered in this mode's sequence, plus any extra answered ones (after upgrade). */
export function questionIds(mode: Mode): string[] {
  return SEQ[mode];
}

const searchUrl = (q: string) => `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(q)}`;

function playgroundInstruction(key: string, v: unknown, ctx: string, accepted: boolean): string {
  const suffix = accepted ? ' (left at the default, not adjusted: weak signal)' : '';
  const nr = typeof v === 'number' ? numericRange(key, v) : null;
  if (nr) return `${nr.en[0].toUpperCase()}${nr.en.slice(1)}.${suffix}${ctx !== 'general' ? ` Context: ${ctx}.` : ''}`;
  const m: Record<string, (x: any) => string> = {
    'color.accent_color': (x) => `Bold accent color chosen in the specimen: ${x}.`,
    'color.accent_ratio_percent': (x) => `Bold accent covers about ${x}% of the composition in the confirmed specimen.`,
    'layout.whitespace_preference': (x) => `Whitespace preference ${x}/100 on the specimen scale (0 = dense, 100 = very airy).`,
    'typography.body_font': (x) => `Reading specimen body font: ${x === 'Georgia' ? 'serif (Georgia-metric)' : 'sans-serif (Arial-metric)'}.`,
    'typography.font_size_px': (x) => `Reading specimen body size: ${x}px.`,
    'typography.line_height': (x) => `Reading specimen line height: ${x}.`,
    'material.texture_intensity': (x) => `Surface texture intensity ${x}/100 on the specimen scale (0 = perfectly smooth).`,
    'components.button.variant': (x) => `Button style: ${x}.`,
    'components.button.radius_px': (x) => `Button corner radius: ${x}px.`,
    'components.button.height_px': (x) => `Button height: ${x}px (never below 44px touch target in production).`,
    'components.button.arrow': (x) => (x ? 'Buttons include a trailing arrow.' : 'Buttons without a trailing arrow.'),
    'components.card.surface': (x) => `Card surface treatment: ${x}.`,
    'components.card.radius_px': (x) => `Card corner radius: ${x}px.`,
    'components.card.padding_px': (x) => `Card inner padding: ${x}px.`,
  };
  if (key.startsWith('contexts.') && key.endsWith('.expression_intensity')) {
    const c = key.split('.')[1].replace(/_/g, ' ');
    return `Personality/expression intensity for ${c}: ${v}/100.${suffix}`;
  }
  return (m[key]?.(v) ?? `${key}: ${String(v)}.`) + suffix + (ctx !== 'general' ? ` Context: ${ctx}.` : '');
}

function matrixInstruction(qid: string, row: string, choice: string): string {
  if (qid === 'ART-08') {
    const where = { art: 'as art to look at', daily_objects: 'on everyday objects', website: 'on websites' }[row] || row;
    return `Pattern-rich decorative imagery (reference: ${ART08_REF.title}) ${where}: ${choice}.`;
  }
  const feat = row.replace(/_/g, ' ');
  const map: Record<string, string> = {
    never: `Never use ${feat} unless the project explicitly requires it.`,
    avoid: `Avoid ${feat} by default; use only with a clear reason.`,
    conditional: `${feat[0].toUpperCase() + feat.slice(1)} are acceptable when the context calls for them.`,
    like: `Likes ${feat}; may use where appropriate.`,
  };
  return map[choice] ?? `${feat}: ${choice}`;
}

export function deriveProfile(mode: Mode, answers: Answers): Profile {
  const ids = questionIds(mode);
  const prefs: Preference[] = [];
  const references: Reference[] = [];
  let answered = 0, skipped = 0;

  for (const id of ids) {
    const q = QMAP[id];
    const a = answers[id];
    const ok = a && validateAnswer(q, a) === null;
    const base = { context: q.context, weight: q.weight, source: 'quiz' as const };

    if (!ok || a!.skipped) {
      if (ok && a!.skipped) skipped++;
      if (q.type === 'matrix') {
        for (const r of q.rows!) prefs.push({ ...base, field: `${q.field}.${r}`, value: null, status: 'unknown', evidence: [], instruction: null });
      } else if (q.type === 'playground') {
        for (const c of q.controls!) prefs.push({ ...base, field: c.key, value: null, status: 'unknown', evidence: [], instruction: null });
      } else prefs.push({ ...base, field: q.field, value: null, status: 'unknown', evidence: [], instruction: null });
      continue;
    }
    answered++;
    const v = a!.value;

    if (q.type === 'single') {
      if (v === NO_PREF) {
        prefs.push({ ...base, field: q.field, value: null, status: 'unknown', evidence: [`${id}:no_preference`], instruction: null, note: 'User stated no preference / both acceptable.' });
      } else {
        const opt = q.options.find((o) => o.id === v)!;
        prefs.push({ ...base, field: q.field, value: v, status: statusForWeight(q.weight), evidence: [`${id}:${v}`], instruction: OPT[id]?.[v as string]?.en ?? null, note: `Specimen: ${opt.visual}; tags: ${opt.tags.join(', ')}` });
        const asset = REAL_IMAGE_QUESTIONS.includes(id) ? assetFor(id, v as string) : undefined;
        if (asset) {
          references.push({ questionId: id, assetId: asset.assetId, title: `${asset.creator}, ${asset.title} (${asset.date}), ${asset.holder}`, sourceUrl: asset.sourceUrl, rights: asset.rights, reaction: 'like', notes: 'Chosen over the other artworks in a holistic comparison (weak evidence). Does not establish every attribute of the work as a preference.' + (asset.note ? ` ${asset.note}` : '') });
        } else if (REFERENCE_QUESTIONS.includes(id)) {
          references.push({ questionId: id, assetId: `${id}-${v}`, title: `Style of: ${opt.visual}`, sourceUrl: searchUrl(opt.visual), rights: 'Quiz showed an original Taste Lab style specimen; representative work linked for reference only, not embedded', reaction: 'like', notes: 'Chosen over the other options in a holistic comparison of original style specimens (weak evidence). Does not establish every attribute of the representative work as a preference.' });
        }
      }
    } else if (q.type === 'multi') {
      const arr = v as string[];
      const isDislike = q.field === 'boundaries.disliked_references';
      prefs.push({
        ...base, field: q.field, value: arr, status: statusForWeight(q.weight),
        evidence: arr.length ? arr.map((o) => `${id}:${o}`) : [`${id}:none_selected`],
        instruction: arr.length ? arr.map((o) => OPT[id]?.[o]?.en).filter(Boolean).join(' ') : null,
        note: arr.length ? undefined : 'Confirmed with no options selected.',
      });
      if (isDislike) for (const o of arr) references.push({ questionId: id, assetId: `${id}-${o}`, title: q.options.find((x) => x.id === o)!.visual, sourceUrl: null, rights: 'original Taste Lab specimen', reaction: 'dislike', notes: 'Disliked as a whole; this does not prohibit each individual attribute of the specimen.' });
    } else if (q.type === 'matrix') {
      const m = v as Record<string, string>;
      for (const r of q.rows!) {
        const c = m[r];
        prefs.push(c
          ? { ...base, field: `${q.field}.${r}`, value: c, status: statusForWeight(q.weight), evidence: [`${id}:${r}=${c}`], instruction: matrixInstruction(id, r, c) }
          : { ...base, field: `${q.field}.${r}`, value: null, status: 'unknown', evidence: [], instruction: null });
      }
      if (id === 'ART-08' && Object.keys(m).length) {
        const mo = assetFor('ART-08')!;
        references.push({ questionId: id, assetId: mo.assetId, title: `${mo.creator}, ${mo.title}, ${mo.holder}`, sourceUrl: mo.sourceUrl, rights: mo.rights, reaction: m.art === 'dislike' ? 'dislike' : 'like', notes: `Art: ${m.art ?? 'unknown'}; daily objects: ${m.daily_objects ?? 'unknown'}; website: ${m.website ?? 'unknown'}. Appreciation, use and self-expression are kept separate.` });
      }
    } else {
      const pv = v as PlaygroundValue;
      const touched = new Set(a!.touched || []);
      for (const c of q.controls!) {
        const accepted = !touched.has(c.key);
        // a slider/selector the user moved is a confirmed position; an untouched default is weak evidence.
        // the accent swatch is a forced choice among a few swatches, so at most "supported".
        const status: Status = c.key === 'color.accent_color' ? (accepted ? 'tentative' : 'supported') : accepted ? 'supported' : 'confirmed';
        prefs.push({ ...base, field: c.key, value: pv[c.key], status, acceptedDefault: accepted, evidence: [`${id}:${c.key}=${String(pv[c.key])}`], instruction: playgroundInstruction(c.key, pv[c.key], q.context, accepted) });
      }
    }
  }

  // the accent swatch is one comparison among a few swatches, in one poster: record it as that, not as a signature colour
  const acc = prefs.find((p) => p.field === 'color.accent_color' && p.value !== null);
  if (acc) {
    const names: Record<string, [string, string]> = { '#244BD6': ['钴蓝', 'cobalt blue'], '#1F8A7A': ['青绿', 'teal'], '#2F6B3F': ['森林绿', 'forest green'], '#C9D83D': ['荧光黄绿', 'acid yellow-green'], '#E0A91B': ['芥末黄', 'mustard'], '#E85C31': ['橙红', 'orange-red'], '#D2334A': ['正红', 'red'], '#E88FB0': ['粉', 'pink'], '#A94778': ['梅红', 'plum'], '#6B4FA0': ['紫', 'violet'] };
    const picked = names[String(acc.value)] ?? [String(acc.value), String(acc.value)];
    const others = Object.entries(names).filter(([h]) => h !== acc.value).map(([, n]) => n);
    acc.status = acc.acceptedDefault ? 'tentative' : 'supported';
    acc.instruction = `In one poster specimen, picked ${picked[1]} as the bold colour out of ${others.length + 1} candidates (${others.map((o) => o[1]).join(', ')})${acc.acceptedDefault ? ' (left at the default)' : ''}. This was a relative choice in that context, not a signature colour: choose accent colours per project.`;
    acc.note = `在一张海报样本里，从 ${others.length + 1} 个颜色里选了${picked[0]}。这只是当时的比较，不是固定的颜色。`;
  }

  const conflicts = detectConflicts(prefs);
  for (const c of conflicts) {
    const p = prefs.find((x) => x.field === c.b && x.status !== 'unknown');
    if (p) p.status = 'conflicting';
  }

  applyCoreCheck(prefs, answers[CORE_KEY]?.value as Record<string, CoreVerdict> | undefined);

  return {
    version: '0.1', mode, answers: pickAnswers(answers, ids), preferences: prefs, references,
    archetype: chooseArchetype(mode, answers), themes: findThemes(mode, answers), conflicts,
    coverage: { answered, skipped, total: ids.length },
  };
}

function pickAnswers(answers: Answers, ids: string[]): Answers {
  const out: Answers = {};
  for (const id of ids) if (answers[id]) out[id] = { value: answers[id].value, skipped: answers[id].skipped, ...(answers[id].touched ? { touched: [...answers[id].touched!].sort() } : {}) };
  return out;
}

export function detectConflicts(prefs: Preference[]): Conflict[] {
  const out: Conflict[] = [];
  const avoid = prefs.find((p) => p.field === 'boundaries.avoid_features');
  const avoidIds = new Set((avoid?.value as string[] | null)?.map((o) => `NEG-02:${o}`) || []);
  const get = (f: string) => prefs.find((p) => p.field === f && p.value !== null);
  for (const r of CONFLICT_RULES) {
    const p = get(r.field);
    if (avoidIds.has(r.avoid) && p && r.test(p.value)) out.push({ a: r.avoid, b: r.field, message: r.zh });
  }
  const strict = (row: string) => get(`boundaries.strictness.${row}`)?.value;
  const neverish = (x: unknown) => x === 'never' || x === 'avoid';
  const pairs: [string, string, (v: any) => boolean, string][] = [
    ['large_radius', 'components.button.radius_px', (v) => v >= 20, '你对"大圆角"设了禁区，但按钮圆角较大'],
    ['large_radius', 'components.card.radius_px', (v) => v >= 24, '你对"大圆角"设了禁区，但卡片圆角较大'],
    ['complex_motion', 'motion.preference', (v) => v === 'D', '你对"复杂动效"设了禁区，但偏好表现性动效'],
    ['experimental_layout', 'layout.grid_strictness', (v) => v === 'C', '你对"实验性版式"设了禁区，但接受自由排版'],
    ['strong_color_contrast', 'color.visual_contrast', (v) => v === 'C', '你对"强烈色彩对比"设了禁区，但偏好高对比'],
  ];
  for (const [row, f, t, msg] of pairs) {
    const p = get(f);
    if (neverish(strict(row)) && p && t(p.value)) out.push({ a: `NEG-03:${row}`, b: f, message: msg });
  }
  return out;
}

/** Tags recurring across ≥2 distinct, liked answers → tentative cross-field theme. Dislike questions excluded. */
export function findThemes(mode: Mode, answers: Answers) {
  const byTag: Record<string, string[]> = {};
  for (const id of questionIds(mode)) {
    const q = QMAP[id]; const a = answers[id];
    if (!a || a.skipped || id.startsWith('NEG') || validateAnswer(q, a)) continue;
    const chosen = q.type === 'single' ? [a.value as string] : q.type === 'multi' ? (a.value as string[]) : [];
    const tags = new Set(chosen.flatMap((o) => q.options.find((x) => x.id === o)?.tags || []));
    for (const t of tags) (byTag[t] ||= []).push(id);
  }
  return Object.entries(byTag).filter(([, ev]) => ev.length >= 2)
    .map(([tag, evidence]) => ({ tag, evidence }))
    .sort((a, b) => b.evidence.length - a.evidence.length || a.tag.localeCompare(b.tag));
}

export function chooseArchetype(mode: Mode, answers: Answers): ArchetypeResult {
  const types = archetypes.types as Record<string, string[]>;
  const scores = Object.entries(types).map(([name, tags]) => {
    let hits = 0, opportunities = 0; const evidence: string[] = [];
    for (const id of questionIds(mode)) {
      const q = QMAP[id]; const a = answers[id];
      if (!a || a.skipped || id.startsWith('NEG') || validateAnswer(q, a)) continue;
      if (q.type !== 'single' && q.type !== 'multi') continue;
      if (!q.options.some((o) => o.tags.some((t) => tags.includes(t)))) continue;
      opportunities++;
      const chosen = q.type === 'single' ? [a.value as string] : (a.value as string[]);
      const hit = chosen.find((o) => q.options.find((x) => x.id === o)?.tags.some((t) => tags.includes(t)));
      if (hit) { hits++; evidence.push(`${id}:${hit}`); }
    }
    return { name, hits, opportunities, evidence };
  });
  const qualifying = scores.filter((s) => s.hits >= 2 && s.opportunities > 0 && s.hits / s.opportunities >= 0.5)
    .sort((a, b) => b.hits / b.opportunities - a.hits / a.opportunities || b.hits - a.hits);
  const totalHits = scores.reduce((n, s) => n + s.hits, 0);
  if (!qualifying.length) return { label: null, kind: totalHits < 4 ? 'insufficient' : 'mixed', scores };
  const top = qualifying[0];
  const tie = qualifying[1] && qualifying[1].hits / qualifying[1].opportunities === top.hits / top.opportunities && qualifying[1].hits === top.hits;
  return tie ? { label: null, kind: 'mixed', scores } : { label: top.name, kind: 'single', scores };
}

/** Apply results-page edits. Never mutates the original profile; adds user_edit evidence. */
export function applyEdits(profile: Profile, edits: Edits): Profile {
  const preferences = profile.preferences
    .filter((p) => !edits[prefKey(p)]?.removed)
    .map((p) => {
      const e = edits[prefKey(p)];
      if (!e || (!e.status && !e.note)) return p;
      return { ...p, status: e.status ?? p.status, evidence: [...p.evidence, 'user_edit'], source: 'user_edit' as const, note: e.note ? sanitizeText(e.note) : p.note };
    });
  return { ...profile, preferences };
}

export function sanitizeText(s: string): string {
  return s.replace(/[\u0000-\u001f<>{}]/g, ' ').replace(/\*\//g, '* /').slice(0, 280);
}

const CORE_PREFIXES = ['layout.', 'components.', 'typography.', 'form.', 'motion.', 'material.'];

/** Preferences offered in the final core check: usable, chosen (not a left default), in the core sections. */
export function coreCandidates(prefs: Preference[]): Preference[] {
  return prefs.filter((p) => p.status !== 'unknown' && p.status !== 'conflicting' && p.value !== null && p.instruction && !p.acceptedDefault
    && !(Array.isArray(p.value) && !p.value.length) && CORE_PREFIXES.some((x) => p.field.startsWith(x)));
}

function applyCoreCheck(prefs: Preference[], verdicts?: Record<string, CoreVerdict>) {
  if (!verdicts || typeof verdicts !== 'object') return;
  const offered = new Set(coreCandidates(prefs).map((p) => p.field));
  for (const p of prefs) {
    const v = verdicts[p.field];
    if (!v || !offered.has(p.field)) continue;
    p.evidence = [...p.evidence, `core_check:${v}`];
    if (v === 'everywhere') p.status = 'confirmed';
    else if (v === 'depends') p.scope = 'depends';
    else if (v === 'wrong') { p.status = 'unknown'; p.note = 'User said this does not describe them (core check). Do not apply.'; }
  }
}
