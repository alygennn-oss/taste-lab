import JSZip from 'jszip';
import { Preference, Profile, QMAP } from './types';
import { DOMAINS, FIELD_ZH, ARCHETYPE_ZH } from './content';
import skillTemplate from '../templates/SKILL.md?raw';
import { generateReveal } from './direction';
import { deriveObservations, collectHits, FAMILIES } from './insights';
import { numericRange, accentRange } from './ranges';

const FONT_STACK: Record<string, string> = {
  serif: 'Gelasio, Georgia, serif',
  sans: 'Arimo, Arial, sans-serif',
  mono: 'Cousine, "Courier New", monospace',
  hand: 'Caveat, cursive',
};
const TYPE01 = { A: 'serif', B: 'sans', C: 'mono', D: 'hand' } as Record<string, string>;
const TYPE02 = { A: ['serif', 'sans'], B: ['sans', 'sans'], C: ['serif', 'serif'], D: ['sans', 'mono'] } as Record<string, string[]>;
const TYPE03 = { A: 300, B: 500, C: 900 } as Record<string, number>;
const MOTION = { A: '0ms', B: '220ms', C: '600ms', D: '850ms' } as Record<string, string>;
const SURFACE = { A: '#FAFAFA', B: '#F1EBDD', C: '#242628', D: '#DFE7EF' } as Record<string, string>;

const isUsable = (p: Preference) => p.status !== 'unknown' && p.value !== null;
const statusLabel = (p: Preference) => (p.acceptedDefault ? `${p.status}, accepted default` : p.status);

export const escHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const cssSafe = (s: string) => s.replace(/[^#a-zA-Z0-9 .,%"()\-]/g, '');
const cssComment = (s: string) => s.replace(/\*\//g, '* /').replace(/[\r\n]+/g, ' ');

function domainOf(field: string) {
  return DOMAINS.find((d) => d.prefixes.some((p) => field.startsWith(p)))?.key ?? 'contexts';
}

// ───────── Guide (navigation structure) ─────────
const SECTION_OF: [string, string[]][] = [
  ['core', ['layout.', 'components.', 'typography.', 'form.', 'motion.', 'material.']],
  ['colour', ['color.']],
  ['imagery', ['imagery.', 'illustration.']],
  ['context', ['contexts.']],
  ['principles', ['philosophy.']],
  ['inspiration', ['art.', 'design.']],
  ['boundaries', ['boundaries.']],
];
const sectionOf = (field: string) => SECTION_OF.find(([, ps]) => ps.some((x) => field.startsWith(x)))?.[0] ?? 'core';

/** User's own expression scores, mapped to the skill's presets. */
function presetScores(profile: Profile): string[] {
  const v = (k: string) => profile.preferences.find((p) => p.field === `contexts.${k}.expression_intensity` && p.value !== null && p.status !== 'unknown' && !p.acceptedDefault);
  const line = (preset: string, k: string, label: string) => { const p = v(k); return p ? [`- ${preset} (${label}): ${p.value}/100`] : []; };
  return [...line('Trust', 'presentation', 'e.g. a presentation'), ...line('Memorable', 'personal_website', 'e.g. a personal website'), ...line('Playful', 'social_poster', 'e.g. a social poster'), ...line('Usable', 'utility_app', 'e.g. a utility app')];
}


const PRESET_DEFAULT: [string, string, string, number, string][] = [
  ['Trust', 'company site, proposal, report, CV', 'presentation', 25, 'off'],
  ['Memorable', 'portfolio, personal site', 'personal_website', 55, 'light'],
  ['Playful', 'social posts, posters, invitations', 'social_poster', 70, 'on'],
  ['Usable', 'tools, dashboards, forms, sheets', 'utility_app', 15, 'off'],
  ['Expressive', 'personal art, gifts, side projects', '', 85, 'on'],
];
function presetTable(profile: Profile): string[] {
  const mine = (k: string) => profile.preferences.find((p) => p.field === `contexts.${k}.expression_intensity` && p.value !== null && p.status !== 'unknown' && !p.acceptedDefault)?.value as number | undefined;
  return [
    ...PRESET_DEFAULT.map(([name, work, k, def, insp]) => { const m = k ? mine(k) : undefined; return `- ${name} (${work}): expression ${m ?? def}${m !== undefined ? ' (my own setting)' : ''}; inspiration ${insp}.`; }),
    "- Someone else's brand (client or employer): their rules win on colour, type and tone. Keep only my quality habits (spacing, hierarchy, finish) and my boundaries.",
  ];
}

export function generateGuide(profile: Profile): string {
  const groups: Record<string, string[]> = {}; for (const [k] of SECTION_OF) groups[k] = [];
  const uncertainty: string[] = [], depends: string[] = [];
  for (const p of profile.preferences) {
    if (!isUsable(p) || !p.instruction) continue;
    const line = `- ${p.instruction} _[${statusLabel(p)}; evidence: ${p.evidence.join(', ')}]_`;
    if (p.status === 'conflicting') uncertainty.push(line); else if (p.scope === 'depends') depends.push(line); else groups[sectionOf(p.field)].push(line);
  }
  const rejected = profile.preferences.filter((p) => p.evidence.includes('core_check:wrong'));
  const unknownFields = [...new Set(profile.preferences.filter((p) => !isUsable(p) && !p.evidence.includes('core_check:wrong')).map((p) => p.field))].filter((f) => !profile.preferences.some((p) => p.field === f && isUsable(p)));
  for (const c of profile.conflicts) uncertainty.push(`- Possible conflict between ${c.a} and ${c.b}: ask the user before relying on either.`);
  if (unknownFields.length) uncertainty.push(`- Not yet specified (skipped, no preference, or not asked): ${unknownFields.join(', ')}. Ask rather than guess.`);
  const obs = deriveObservations(profile);
  const a = profile.archetype;
  const none = (k: string, msg = 'Not yet specified.') => (groups[k].length ? groups[k].join('\n') : msg);
  const refs = profile.references.length ? profile.references.map((r) => `- ${r.reaction === 'like' ? 'Liked' : 'Disliked'}: ${r.title}. ${r.notes ?? ''}`).join('\n') : 'None.';
  return [
    '# Personal aesthetic guide', '',
    `From Taste Lab (${profile.mode} quiz, ${profile.coverage.answered}/${profile.coverage.total} answered). A preference profile, not a validated assessment. Use it with SKILL.md: settle purpose and theme colour first, then apply Core, then set the dials.`, '',
    'How to read it: every answer was a choice between a few specimens in one context. A pick means "preferred this over those, there", not "use this everywhere". Numbers are approximate ranges. Status: confirmed = the user set it explicitly; supported = a controlled comparison; tentative = a holistic pick (weak); conflicting = ask first.', '',
    '## Read first: the overall picture',
    ...(obs.length ? obs.slice(0, 4).map((o) => `- ${o.en}`) : ['- Not enough answers for an overall picture yet.']),
    a.label ? `- Descriptive label (not a type): ${a.label}.` : '',
    '',
    '## How they decide (applies everywhere)', none('principles'), '',
    '## Core (applies in every preset unless the brand or purpose says otherwise)', none('core'), '',
    '## Dials: set per project', '',
    '### Theme colour',
    '- Chosen per project: use given colours; otherwise pick a conventional, purpose-fitting colour, keep it adjustable and offer alternatives (SKILL.md step 2).',
    '- Colour answers below are boundaries and hints from comparisons, not a palette to reuse.',
    ...groups.colour, '',
    ...(presetScores(profile).length ? ['### Expression by preset (0 = very restrained, 100 = very expressive)', ...presetScores(profile), ''] : ['### Expression by preset', '- Not adjusted: use the preset table defaults.', '']),
    '### Only in some projects (the user said "depends on the occasion" in the core check)',
    ...(depends.length ? [...depends, '- Use these when the preset or brief points that way; otherwise leave them out.'] : ['None.']), '',
    '### Context picks from the quiz', none('context'), '',
    '### Imagery options (how to depict something when a picture is needed; never decoration)', none('imagery'), '',
    '## Inspiration only (art and objects they admire; never imported into tools or Trust work)', none('inspiration'), '',
    '## Boundaries (respect in every preset)', none('boundaries', 'None stated.'), '',
    '## Where the quiz has no map',
    '- Not covered: video and motion design, packaging, physical products, photo direction, data visualisation, sound. Ask instead of applying web rules.', '',
    '## Annotated references', refs, '',
    '## Rejected by the user in the core check (do not apply)',
    rejected.length ? rejected.map((p) => `- Not them: "${p.instruction}" (${p.field})`).join('\n') : 'None.', '',
    '## Unconfirmed or conflicting', uncertainty.length ? uncertainty.join('\n') : 'None.', '',
  ].filter((l, i, arr) => !(l === '' && arr[i - 1] === '')).join('\n');
}

export const CORRECTIONS_TEMPLATE = `# Corrections

Things the user said after the quiz. These outrank aesthetic-guide.md. Newest first.
Format: date · project or preset · what they said · what to do differently

(none yet)
`;

// ───────── Tokens ─────────
interface Token { name: string; value: string; comment: string }

export function tokenList(profile: Profile): Token[] {
  const conf = (f: string) => profile.preferences.find((p) => p.field === f && p.status === 'confirmed' && p.value !== null);
  const t: Token[] = [];
  const add = (name: string, value: string, p: Preference, ctx: string) => {
    const nr = typeof p.value === 'number' ? numericRange(p.field, p.value) : null;
    t.push({ name, value: cssSafe(value), comment: `${ctx} — ${p.evidence.join(', ')}${nr ? `; representative value, any of ${nr.lo}–${nr.hi} fits` : ''}` });
  };

  // no accent token: the quiz's colour pick is a relative comparison, not a personal constant
  const ar = conf('color.accent_ratio_percent'); if (ar) add('--accent-ratio', `${ar.value}%`, ar, 'Share of composition covered by accent in COLOR-05 specimen');
  const sp = conf('color.surface_preference'); if (sp && Array.isArray(sp.value) && sp.value.length === 1) add('--surface', SURFACE[sp.value[0]], sp, 'UI surface chosen in COLOR-06 (single selection)');
  const pal = conf('color.palette_affinity');
  if (pal && Array.isArray(pal.value)) {
    const opts = QMAP['COLOR-02'].options;
    (pal.value as string[]).forEach((o) => opts.find((x) => x.id === o)!.visual.split(' ').forEach((hex, i) => add(`--palette-${o.toLowerCase()}-${i + 1}`, hex, pal, `Comfortable palette ${o} in COLOR-02`)));
  }
  const vc = conf('color.visual_contrast'); if (vc) add('--decor-contrast-color', QMAP['COLOR-03'].options.find((o) => o.id === vc.value)!.visual.split(' ')[1], vc, 'Decorative contrast color on #E4E5DC in COLOR-03');
  const hm = conf('color.harmony'); if (hm) QMAP['COLOR-04'].options.find((o) => o.id === hm.value)!.visual.split(' ').forEach((hex, i) => add(`--harmony-${i + 1}`, hex, hm, 'Color relationship chosen in COLOR-04'));
  const ws = conf('layout.whitespace_preference'); if (ws) add('--whitespace-preference', String(ws.value), ws, 'Whitespace on 0–100 specimen scale in COMP-02 (unitless)');
  const pair = conf('typography.pairing');
  const disp = conf('typography.display_category');
  if (disp) add('--heading-font', FONT_STACK[TYPE01[disp.value as string]], disp, 'Display category from TYPE-01 (metric-compatible open specimen font)');
  else if (pair) add('--heading-font', FONT_STACK[TYPE02[pair.value as string][0]], pair, 'Heading half of pairing in TYPE-02');
  const bf = conf('typography.body_font'); if (bf) add('--body-font', FONT_STACK[bf.value === 'Georgia' ? 'serif' : 'sans'], bf, 'Body font in TYPE-05 reading specimen');
  else if (pair) add('--body-font', FONT_STACK[TYPE02[pair.value as string][1]], pair, 'Body half of pairing in TYPE-02');
  const fs = conf('typography.font_size_px'); if (fs) add('--font-size', `${fs.value}px`, fs, 'Body size in TYPE-05 reading specimen');
  const lh = conf('typography.line_height'); if (lh) add('--line-height', String(lh.value), lh, 'Line height in TYPE-05 reading specimen');
  const wt = conf('typography.weight'); if (wt) add('--heading-weight', String(TYPE03[wt.value as string]), wt, 'Display weight in TYPE-03');
  const tx = conf('material.texture_intensity'); if (tx) add('--texture-intensity', String(tx.value), tx, 'Texture on 0–100 specimen scale in FORM-03 (unitless)');
  const bv = conf('components.button.variant'); if (bv) add('--button-variant', `"${bv.value}"`, bv, 'Button style in UI-01 playground');
  const br = conf('components.button.radius_px'); if (br) add('--button-radius', `${br.value}px`, br, 'Button radius in UI-01 playground');
  const bh = conf('components.button.height_px'); if (bh) add('--button-height', `${bh.value}px`, bh, 'Button height in UI-01 playground');
  const ba = conf('components.button.arrow'); if (ba) add('--button-arrow', ba.value ? '1' : '0', ba, 'Trailing arrow in UI-01 playground (1 = yes)');
  const cs = conf('components.card.surface'); if (cs) add('--card-surface', `"${cs.value}"`, cs, 'Card surface in UI-02 playground');
  const cr = conf('components.card.radius_px'); if (cr) add('--card-radius', `${cr.value}px`, cr, 'Card radius in UI-02 playground');
  const cp = conf('components.card.padding_px'); if (cp) add('--card-padding', `${cp.value}px`, cp, 'Card padding in UI-02 playground');
  const mo = conf('motion.preference'); if (mo) add('--motion-duration', MOTION[mo.value as string], mo, 'Transition duration in UI-06 motion specimen');
  return t;
}

export function generateTokens(profile: Profile): string {
  const t = tokenList(profile);
  return [
    '/* Taste Lab design tokens — confirmed numerical and color parameters only.',
    '   Each value comes from a specific quiz specimen; see comments. Unconfirmed values are omitted.',
    '   Font stacks use metric-compatible open fonts that stood in for Georgia / Arial / Courier New in the quiz. */',
    ':root {',
    ...(t.length ? t.map((x) => `  ${x.name}: ${x.value}; /* ${cssComment(x.comment)} */`) : ['  /* No confirmed parameters yet. */']),
    '}', '',
  ].join('\n');
}

// ───────── Preview ─────────
const SYSTEM_DEFAULTS = `/* System defaults for the preview only — NOT user preferences. */
:root{--d-surface:#f5f4ef;--d-text:#202020;--d-accent:#253c85;--d-body:Arial,sans-serif;--d-heading:Georgia,serif}`;

function contrastText(hex: string): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex); if (!m) return '#fff';
  const n = parseInt(m[1], 16); const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return L > 0.4 ? '#111' : '#fff';
}

export function generatePreview(profile: Profile, opts: { inlineTokens?: boolean } = {}): string {
  return generateReveal(profile, { inlineTokens: opts.inlineTokens, tokensCss: opts.inlineTokens ? generateTokens(profile) : undefined });
}

// ───────── Other files ─────────
export function generateSkill(): string { return skillTemplate; }

export function generatePreferencesJson(profile: Profile): string {
  const out = {
    version: profile.version,
    profile: {
      mode: profile.mode,
      answers: profile.answers,
      preferences: profile.preferences.map(({ field, value, context, status, evidence, instruction, acceptedDefault, note, scope }) => ({ field, value, context, status, evidence, instruction, ...(acceptedDefault ? { acceptedDefault } : {}), ...(scope ? { scope } : {}), ...(note ? { note } : {}) })),
      references: profile.references.map(({ questionId, assetId, sourceUrl, rights, reaction, notes }) => ({ questionId, assetId, sourceUrl, rights, reaction, notes })),
    },
    archetype: { label: profile.archetype.label, kind: profile.archetype.kind },
    conflicts: profile.conflicts,
    coverage: profile.coverage,
  };
  return JSON.stringify(out, null, 2) + '\n';
}

export function generateReferenceNotes(profile: Profile): string {
  const lines = ['# Reference notes', '', 'Images are not embedded. Links are search links for locating the original; verify rights before reuse. Original Taste Lab specimens are described, not reproduced.', ''];
  if (!profile.references.length) lines.push('No references recorded.');
  for (const r of profile.references) lines.push(`## ${r.title}`, `- Question: ${r.questionId} (asset ${r.assetId})`, `- Reaction: ${r.reaction}`, `- Source: ${r.sourceUrl ?? 'n/a'}`, `- Rights: ${r.rights ?? 'unknown'}`, `- Notes: ${r.notes ?? '—'}`, '');
  return lines.join('\n');
}

/** Questions that ask directly (part 2). A single exhibition pick is a leaning, not a rule. */
const EXPLICIT = new Set(['UI-01', 'UI-02', 'COLOR-05', 'COMP-02', 'TYPE-05', 'FORM-03', 'CTX-04', 'PHIL-01', 'PHIL-02', 'PHIL-03', 'PHIL-04', 'PHIL-05', 'PHIL-06', 'DES-06', 'ART-07', 'NEG-01', 'NEG-02', 'NEG-03', 'ART-08']);
const qidOfEv = (e: string) => e.split(':')[0];
const famOfPref = (p: Preference): string[] => {
  const tags = (p.note?.match(/tags: (.*)$/)?.[1] ?? '').split(', ');
  return Object.keys(FAMILIES).filter((f) => tags.some((t) => FAMILIES[f].tags.includes(t)));
};
const CLASH: Record<string, string[]> = { order: ['natural', 'expressive'], restraint: ['ornament', 'expressive'], ornament: ['restraint'], natural: ['order', 'future'], expressive: ['order', 'restraint'], future: ['natural', 'classic'], classic: ['future', 'expressive'], atmos: [] };

export function generatePrompt(profile: Profile): string {
  const usable = (sec: string, depends = false) => profile.preferences.filter((p) => isUsable(p) && p.instruction && p.status !== 'conflicting' && !p.acceptedDefault && sectionOf(p.field) === sec && !!p.scope === depends);
  const line = (p: Preference) => `- ${p.instruction}`;
  const hits = collectHits(profile.mode, profile.answers);
  const strength = (f: string) => Object.values(hits[f]).reduce((n, xs) => n + xs.length, 0);
  const topFams = Object.keys(FAMILIES).map((f) => [f, strength(f)] as [string, number]).filter(([, n]) => n >= 3).sort((a, b) => b[1] - a[1]).map(([f]) => f).slice(0, 2);

  // Core: explicit settings, or a pick that agrees with a recurring family. One-off picks become leanings.
  const coreAll = usable('core');
  const isExplicit = (p: Preference) => p.evidence.some((e) => EXPLICIT.has(qidOfEv(e))) || p.evidence.includes('user_edit');
  const agrees = (p: Preference) => famOfPref(p).some((f) => topFams.includes(f));
  const core = coreAll.filter((p) => isExplicit(p) || (agrees(p) && p.status !== 'tentative'));
  const leanings = coreAll.filter((p) => !core.includes(p));
  const tensions = leanings.flatMap((p) => {
    const fs = famOfPref(p); const main = topFams.find((t) => fs.some((f) => CLASH[t]?.includes(f)));
    return main ? [`- One answer points to ${fs.map((f) => FAMILIES[f].en).join(' / ')} ("${p.instruction!.replace(/\.$/, '')}"), but the stronger pattern is ${FAMILIES[main].en}. Default to ${FAMILIES[main].en}; keep the other for Expressive or Playful work.`] : [];
  });
  const inspiration = usable('inspiration').filter((p) => famOfPref(p).some((f) => topFams.includes(f))).sort((a, b) => (a.status === 'tentative' ? 1 : 0) - (b.status === 'tentative' ? 1 : 0)).slice(0, 4);
  const obs = deriveObservations(profile).filter((o) => o.kind === 'gap' || o.kind === 'thread').slice(0, 2).map((o) => `- ${o.en}`);
  const sec = (title: string, xs: string[]) => (xs.length ? [title, ...xs, ''] : []);
  return [
    'Use this as my aesthetic navigation whenever you design anything visual for me: websites, app screens, slides, posters, social graphics, documents. It comes from Taste Lab, a short preference quiz. It is a first draft, not a validated test, and my corrections will improve it.', '',
    'My language: 中文. Always reply to me in Chinese, unless I write to you in another language. (This guide is in English only so that it is precise.)', '',
    '## When I first paste this',
    'If this message contains only this guide, do not start designing. Reply once, in Chinese, in 5 lines or fewer:',
    '1. What this is: my personal aesthetic guide from Taste Lab (a first draft from a preference quiz, not a validated test).',
    '2. What it does: it shapes anything visual you make for me (websites, app screens, slides, posters, social graphics, documents).',
    '3. How you will use it: pick a preset, set how expressive the design is, and end each design with a one-line summary of your choices.',
    '4. What you will and will not ask: you decide colour, type and styling yourself; you ask only when the purpose or audience is unclear, or for areas the guide does not cover.',
    '5. Then ask me what I want to design.',
    'Do not repeat the guide back to me. If my message already includes a design request, give this in one or two sentences and then start the work.', '',
    '## How to work',
    '1. Read the purpose: what it is, who will see it, what they should feel or do, and whose voice it is (me, my company, or a client brand).',
    "2. Pick one preset from the table below. If it is someone else's brand, their rules come first.",
    '3. Apply Core. Use Leanings only to break ties. Use Inspiration only where the preset allows it.',
    '4. Colour: use any colour I or the brand give. Otherwise do not ask; choose what is conventional for the purpose, keep it in one easy-to-change variable, and name two alternatives when you deliver.',
    '5. Pictures: use my imagery preferences only when the content needs a picture. Never add decorative illustration.',
    '6. Deliver with the one-line summary described at the end.', '',
    '## When to ask',
    '- Ask one question, before starting, only if the purpose, audience or voice is unclear and guessing wrong would waste the work. Otherwise state your reading in one line and go.',
    '- Never ask about colour, type or styling details: decide, and explain briefly.',
    '- Always ask first for areas this profile does not cover: video and motion, packaging, physical products, photo direction, data visualisation.', '',
    '## The dials',
    '- Expression (0–100): how much the design shows itself. Low = plain type, one accent at most, no ornament, strict alignment. High = bold type contrast, more colour, ornament, texture, freer or asymmetric layout.',
    '- Inspiration (off / light / on): whether my art references (below) may shape the work. Light = one detail at most.',
    '- Density (airy / balanced / dense): follow my whitespace preference in Core unless the content demands otherwise.', '',
    '## Presets (expression 0–100)',
    ...presetTable(profile), '',
    '## How strong each part is',
    '- Core: follow in every preset unless I or the brand say otherwise.',
    '- Leanings: one answer each. Use only when two options fit equally well. Never as rules.',
    '- Inspiration: only in presets where it is on or light. Never in Trust or Usable work.',
    '- Boundaries: always avoid.',
    '- My corrections outrank everything here.', '',
    ...sec('## Overall picture', obs),
    ...sec('## How I decide', usable('principles').map(line)),
    ...sec('## Core', core.map(line)),
    ...sec('## Only in some projects (I said it depends)', usable('core', true).map(line)),
    ...sec('## Leanings', leanings.slice(0, 5).map(line)),
    ...sec('## Mixed signals', tensions.slice(0, 2)),
    ...sec('## Colour hints (comfort zones, not a palette to reuse)', usable('colour').map(line)),
    ...sec('## Imagery, when a picture is needed', usable('imagery').map(line)),
    ...sec('## Boundaries', usable('boundaries').map(line)),
    ...sec('## Inspiration', inspiration.map(line)),
    '## Showing both ways',
    'For my first three projects with you, if a Leaning would change the overall look (not just a detail), make two versions: one with it, one without. Label which is which. Never more than two versions, and never for Core items.', '',
    '## Corrections',
    '- When I react ("too busy", "more professional", "yes, exactly"), apply it now and keep a running list: date · what I corrected · what changes.',
    '- If you have memory, project files or a notes doc, keep the list there. If not, give me the updated list at the end of our session so I can paste it back next time.',
    '- A correction overrides the matching item from then on. Anything I undo twice, stop using.', '',
    '## Delivery line',
    'End each design with one line in this format:',
    '`Preset: Usable | Expression: 20 | Inspiration: off | Colour: near-white base, slate-blue accent (alternatives: forest green, warm grey) | Not applied: <any item you skipped and why>`',
    ...(profile.conflicts.length ? ['', `Ask me before relying on: ${profile.conflicts.map((c) => c.b).join(', ')}.`] : []),
  ].join('\n').trim() + '\n';
}

export const VISUAL_SHEETS_NOTE = `# Visual sheets

references/moodboard.png and references/ui-style-sheet.png are not included in this MVP export.
Taste Lab does not embed third-party artwork, and image rendering of original sheets is not yet implemented.
Use design-preview.html (built from your exported tokens) and reference-notes.md instead.
`;

export function exportFiles(profile: Profile): Record<string, string> {
  return {
    'SKILL.md': generateSkill(),
    'corrections.md': CORRECTIONS_TEMPLATE,
    'aesthetic-guide.md': generateGuide(profile),
    'preferences.json': generatePreferencesJson(profile),
    'design-tokens.css': generateTokens(profile),
    'design-preview.html': generatePreview(profile),
    'references/reference-notes.md': generateReferenceNotes(profile),
    'references/README-visual-sheets.md': VISUAL_SHEETS_NOTE,
  };
}

export async function exportZip(profile: Profile): Promise<Uint8Array> {
  const zip = new JSZip();
  const folder = zip;
  const fixed = new Date('2026-01-01T00:00:00Z'); // deterministic archive
  for (const [path, content] of Object.entries(exportFiles(profile))) folder.file('personal-aesthetic/' + path, content, { date: fixed, createFolders: false });
  return zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
}

export { FIELD_ZH, ARCHETYPE_ZH };
