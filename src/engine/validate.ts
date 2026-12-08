import { Answer, Question, PlaygroundValue } from './types';

export const NO_PREF = '__no_preference__';

/** Returns null when valid, otherwise an error string. Skipped answers are always valid. */
export function validateAnswer(q: Question, a: Answer | undefined): string | null {
  if (!a) return 'missing';
  if (a.skipped) return a.value === null ? null : 'skipped answer must have null value';
  const v = a.value;
  const optIds = new Set(q.options.map((o) => o.id));
  switch (q.type) {
    case 'single':
      if (typeof v !== 'string') return 'single expects an option id';
      if (v !== NO_PREF && !optIds.has(v)) return `unknown option ${v}`;
      return null;
    case 'multi': {
      if (!Array.isArray(v)) return 'multi expects an array';
      if (new Set(v).size !== v.length) return 'duplicate options';
      for (const id of v) if (!optIds.has(id)) return `unknown option ${id}`;
      if (q.maxSelections && v.length > q.maxSelections) return `max ${q.maxSelections}`;
      return null;
    }
    case 'matrix': {
      if (!v || typeof v !== 'object' || Array.isArray(v)) return 'matrix expects an object';
      for (const [row, choice] of Object.entries(v as Record<string, string>)) {
        if (!q.rows?.includes(row)) return `unknown row ${row}`;
        if (!q.choices?.includes(choice)) return `unknown choice ${choice}`;
      }
      return null;
    }
    case 'playground': {
      if (!v || typeof v !== 'object' || Array.isArray(v)) return 'playground expects an object';
      const pv = v as PlaygroundValue;
      for (const c of q.controls || []) {
        if (!(c.key in pv)) return `missing control ${c.key}`;
        const x = pv[c.key];
        if (c.type === 'select') {
          if (!c.values!.some((cv) => cv === x)) return `invalid value for ${c.key}`;
        } else {
          if (typeof x !== 'number' || Number.isNaN(x)) return `${c.key} must be a number`;
          if (x < c.min! - 1e-9 || x > c.max! + 1e-9) return `${c.key} out of range`;
          const steps = (x - c.min!) / c.step!;
          if (Math.abs(steps - Math.round(steps)) > 1e-6) return `${c.key} off step`;
        }
      }
      for (const k of Object.keys(pv)) if (!q.controls!.some((c) => c.key === k)) return `unknown control ${k}`;
      for (const k of a.touched || []) if (!q.controls!.some((c) => c.key === k)) return `unknown touched ${k}`;
      return null;
    }
  }
}

export function defaultPlayground(q: Question): PlaygroundValue {
  return Object.fromEntries((q.controls || []).map((c) => [c.key, c.default]));
}

export const roundStep = (x: number, step: number, min: number) =>
  Number((Math.round((x - min) / step) * step + min).toFixed(4));
