import { OPT, MATRIX_CHOICES_ZH, CONTROL_ZH, VALUE_ZH, MATRIX_ROWS_ZH, FIELD_ZH } from '../engine/content';
import { Preference, QMAP } from '../engine/types';

export function qidOf(p: Preference) { return p.evidence[0]?.split(':')[0] ?? ''; }

export function valueZh(p: Preference): string {
  const qid = qidOf(p); const v = p.value;
  if (v === null || v === undefined) return p.note?.includes('no preference') ? '都可以 / 没有偏好' : '—';
  const q = QMAP[qid];
  if (!q) return String(v);
  if (q.type === 'single') return OPT[qid]?.[v as string]?.zh ?? String(v);
  if (q.type === 'multi') return (v as string[]).length ? (v as string[]).map((o) => OPT[qid]?.[o]?.zh ?? o).join('、') : '（确认：一项都不选）';
  if (q.type === 'matrix') return MATRIX_CHOICES_ZH[String(v)] ?? String(v);
  const unit = p.field.endsWith('_px') ? 'px' : p.field.endsWith('percent') ? '%' : p.field.includes('expression_intensity') || p.field.includes('whitespace') || p.field.includes('texture') ? ' / 100' : '';
  if (typeof v === 'string' && /^#[0-9A-F]{6}$/i.test(v)) return v;
  return (VALUE_ZH[String(v)] ?? String(v)) + unit;
}

export function labelZh(p: Preference): string {
  if (FIELD_ZH[p.field]) return FIELD_ZH[p.field];
  if (CONTROL_ZH[p.field]) {
    const pre = p.field.startsWith('components.button') ? '按钮 · ' : p.field.startsWith('components.card') ? '卡片 · ' : p.field.startsWith('contexts.') ? '个性强度 · ' : '';
    return pre + CONTROL_ZH[p.field];
  }
  const parts = p.field.split('.'); const row = parts[parts.length - 1];
  const base = FIELD_ZH[parts.slice(0, -1).join('.')];
  return base ? `${base} · ${MATRIX_ROWS_ZH[row] ?? row}` : p.field;
}


/** Display names of the two modes. */
export const MODE_ZH: Record<'short' | 'long', string> = { short: '逛一圈', long: '慢慢逛' };
