import { Answers, Edits, Mode, SEQ } from '../engine/types';

export const SCHEMA = 2;
const KEY = 'tastelab:state';

/** Pseudo-steps placed in the quiz order. */
export const INTER = '__INTER__';
export const CORE = '__CORE__';

/** Part 2 ("写给 AI 的说明书"): explicit settings, principles, boundaries. Everything else is part 1 ("展厅"). */
export const PART2 = new Set(['UI-01', 'UI-02', 'COLOR-05', 'COMP-02', 'TYPE-05', 'FORM-03', 'CTX-04', 'PHIL-01', 'PHIL-02', 'PHIL-03', 'PHIL-04', 'PHIL-05', 'PHIL-06', 'DES-06', 'ART-07', 'NEG-01', 'NEG-02', 'NEG-03', 'ART-08']);
export const isPseudo = (id: string) => id === INTER || id === CORE;

/** Part 1 first, then an intermission and part 2. Original order kept within each part. */
export function buildOrder(ids: string[]): string[] {
  const p1 = ids.filter((i) => !PART2.has(i)), p2 = ids.filter((i) => PART2.has(i));
  return [...p1, ...(p2.length ? [INTER, ...p2] : [])];
}

export interface State {
  schema: number;
  phase: 'landing' | 'quiz' | 'results';
  mode: Mode | null;
  order: string[];
  index: number;
  answers: Answers;
  edits: Edits;
  upgraded: boolean;
  /** index in `order` where the upgrade questions start */
  upgradeStart?: number;
}

export const initialState = (): State => ({ schema: SCHEMA, phase: 'landing', mode: null, order: [], index: 0, answers: {}, edits: {}, upgraded: false });

export function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initialState();
    const s = JSON.parse(raw);
    if (!Array.isArray(s?.order)) return initialState();
    if (s.schema === 1) {
      // keep answers from the older layout; rebuild the order around them
      const ids = s.mode === 'long' ? SEQ.long : SEQ.short;
      const order = buildOrder(ids);
      const firstOpen = order.findIndex((id: string) => !isPseudo(id) && !s.answers?.[id]);
      return { ...initialState(), ...s, schema: SCHEMA, upgraded: false, upgradeStart: undefined, order, index: firstOpen < 0 ? order.length - 1 : firstOpen };
    }
    if (s.schema !== SCHEMA) return initialState();
    return { ...initialState(), ...s };
  } catch { return initialState(); }
}

export function save(s: State) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage unavailable: app still works for this session */ }
}

export function clear() { try { localStorage.removeItem(KEY); } catch { /* ignore */ } }

export function startMode(mode: Mode): State {
  return { ...initialState(), phase: 'quiz', mode, order: buildOrder(SEQ[mode]) };
}

/** Short → long without repeating the answered questions. */
export function upgrade(s: State): State {
  const shortOrder = buildOrder(SEQ.short);
  return { ...s, phase: 'quiz', mode: 'long', order: [...shortOrder, ...buildOrder(SEQ.upgrade)], index: shortOrder.length, upgraded: true, upgradeStart: shortOrder.length };
}
