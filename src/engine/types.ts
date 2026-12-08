import bank from '../data/question-bank.json';
import sequences from '../data/quiz-sequences.json';

export type QType = 'single' | 'multi' | 'matrix' | 'playground';
export interface Option { id: string; label: string; tags: string[]; visual: string }
export interface Control {
  key: string;
  type: 'select' | 'slider';
  values?: (string | boolean)[];
  min?: number; max?: number; step?: number;
  default: string | number | boolean;
}
export interface Question {
  id: string; question: string; field: string; type: QType; context: string; weight: 1 | 2 | 3;
  options: Option[]; allowSkip: boolean; assetPolicy: string; prompt_en: string | null;
  maxSelections?: number | null; rows?: string[]; choices?: string[]; visual?: string | null;
  controls?: Control[];
}

export const QUESTIONS = bank as unknown as Question[];
export const QMAP: Record<string, Question> = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
export const SEQ = sequences as { short: string[]; long: string[]; upgrade: string[] };

export type Mode = 'short' | 'long';
export type PlaygroundValue = Record<string, string | number | boolean>;
export type AnswerValue = string | string[] | Record<string, string> | PlaygroundValue;

/** Raw user answer. Kept separate from derived profile. */
export interface Answer {
  value: AnswerValue | null;
  skipped: boolean;
  /** playground only: control keys the user actually moved */
  touched?: string[];
  at?: number;
}
export type Answers = Record<string, Answer>;

export type Status = 'confirmed' | 'supported' | 'tentative' | 'conflicting' | 'unknown';

export interface Preference {
  field: string;
  value: unknown;
  context: string;
  status: Status;
  evidence: string[];
  instruction: string | null;
  weight: number;
  /** playground default left unchanged but confirmed */
  acceptedDefault?: boolean;
  note?: string;
  source?: 'quiz' | 'user_edit';
  /** set by the core check: 'depends' = only in some projects */
  scope?: 'depends';
}

export interface Reference {
  questionId: string; assetId: string; title: string; sourceUrl: string | null; rights: string | null;
  reaction: 'like' | 'dislike'; notes: string | null;
}

export interface ArchetypeResult {
  label: string | null; // null = mixed / insufficient
  kind: 'single' | 'mixed' | 'insufficient';
  scores: { name: string; hits: number; opportunities: number; evidence: string[] }[];
}

export interface Conflict { a: string; b: string; message: string }

export interface Profile {
  version: '0.1';
  mode: Mode;
  answers: Answers;
  preferences: Preference[];
  references: Reference[];
  archetype: ArchetypeResult;
  themes: { tag: string; evidence: string[] }[];
  conflicts: Conflict[];
  coverage: { answered: number; skipped: number; total: number };
}

/** Edits the user makes on the results page. Keyed by preference key (field|context). */
export interface Edit { status?: Status; removed?: boolean; note?: string }
export type Edits = Record<string, Edit>;

export const prefKey = (p: { field: string; context: string }) => `${p.field}|${p.context}`;

/** Answer key for the final core-check step. value: { [field]: 'everywhere' | 'depends' | 'wrong' } */
export const CORE_KEY = '__CORE__';
export type CoreVerdict = 'everywhere' | 'depends' | 'wrong';
