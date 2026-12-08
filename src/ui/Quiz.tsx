import React, { useEffect, useMemo, useRef, useState } from 'react';
import { QMAP, Question, Answer, PlaygroundValue, Control } from '../engine/types';
import { NO_PREF, defaultPlayground, roundStep, validateAnswer } from '../engine/validate';
import { MATRIX_ROWS_ZH, MATRIX_CHOICES_ZH, CONTROL_ZH, VALUE_ZH, ART08_ALT, OPT, qText } from '../engine/content';
import { deriveProfile, coreCandidates } from '../engine/profile';
import { CORE_KEY, CoreVerdict } from '../engine/types';
import { labelZh, valueZh } from './labels';
import { Confirm } from './Confirm';
import { OptionSpecimen, PlaygroundSpecimen, hasVisualOptions, isStyleSpecimenQuestion, isRealImageQuestion, ArtImage, SLIDER_ENDS, INTENSITY_ENDS } from '../specimens';
import { TextileSpecimen } from '../specimens/paintings';
import { State, INTER, CORE, PART2, isPseudo } from './store';
import { CAPTIONED_QUESTIONS } from '../engine/assets';

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const HINT: Record<string, (q: Question) => string> = {
  single: () => '选一项，会自动进入下一题',
  multi: (q) => (q.maxSelections ? `最多选 ${q.maxSelections} 项，选好后点"确认"` : '可多选，选好后点"确认"；一项都不选也可以确认'),
  matrix: () => '每行选一项，拿不准的行可以留空，然后点"确认"',
  playground: () => '调整到你最喜欢的样子，满意后点"确认"',
};

interface Props { state: State; setState: (s: State) => void; onExit: () => void; onRestart: () => void }

export function Quiz({ state, setState, onExit, onRestart }: Props) {
  const qid = state.order[state.index];
  const pseudo = isPseudo(qid);
  const q = QMAP[qid];
  const prev = state.answers[qid];
  const [askRestart, setAskRestart] = useState(false);
  const headRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => { headRef.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' }); }, [qid, state.index]);

  const advance = (answers = state.answers) => {
    const next = state.index + 1;
    if (next >= state.order.length) setState({ ...state, answers, phase: 'results', index: state.order.length - 1 });
    else setState({ ...state, answers, index: next });
  };
  const commit = (a: Answer) => {
    if (validateAnswer(q, a) !== null) return;
    advance({ ...state.answers, [qid]: { ...a, at: Date.now() } });
  };
  const commitCore = (v: Record<string, CoreVerdict>) => advance({ ...state.answers, [CORE_KEY]: { value: v as unknown as Answer['value'], skipped: false, at: Date.now() } });
  const startIdx = state.upgraded ? state.upgradeStart ?? 0 : 0;
  const back = () => {
    if (state.upgraded && state.index <= startIdx) return setState({ ...state, phase: 'results', mode: 'short', upgraded: false, upgradeStart: undefined, order: state.order.slice(0, startIdx), index: startIdx - 1 });
    if (state.index > 0) setState({ ...state, index: state.index - 1 });
  };
  const skip = () => commit({ value: null, skipped: true });

  // progress counts real questions only
  const real = state.order.slice(startIdx).filter((id) => !isPseudo(id));
  const total = real.length;
  const pos = Math.max(1, state.order.slice(startIdx, state.index + 1).filter((id) => !isPseudo(id)).length);
  const inPart2 = pseudo ? qid === CORE : PART2.has(qid);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowLeft' && !e.altKey && !e.metaKey) { e.preventDefault(); back(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="quiz">
      <header className="quiz-bar">
        <button className="wordmark" onClick={onExit} aria-label="回到首页（进度已保存）">Taste Lab</button>
        <div className="progress" aria-label={`第 ${pos} 题，共 ${total} 题`}>
          <span className="progress-num"><b>{pos}</b> / {total}</span>
          <span className="progress-track"><span className="progress-fill" style={{ width: `${(pos / total) * 100}%` }} /></span>
        </div>
        <button className="link-btn" onClick={() => setAskRestart(true)}>重新开始</button>
      </header>
      {askRestart && (
        <Confirm message="清空所有答案，回到首页重新开始？" confirmLabel="清空重来" onConfirm={onRestart} onCancel={() => setAskRestart(false)} />
      )}

      {qid === INTER && <Intermission headRef={headRef} onNext={() => advance()} />}
      {qid === CORE && <CoreCheck headRef={headRef} state={state} onConfirm={commitCore} />}

      {!pseudo && (
        <main className={`q-wrap q-${qid} ${inPart2 ? 'part2' : 'part1'}`} key={qid}>
          <div className="q-head">
            <p className="q-meta">{inPart2 ? '说明书' : '展品'} No.{String(pos).padStart(2, '0')} <span aria-hidden="true">·</span> {qid === 'NEG-02' ? '每组选一边；真的都还好就选"都能忍"' : HINT[q.type](q)}</p>
            <h1 className="q-title" tabIndex={-1} ref={headRef}>{qid === 'NEG-02' ? '下面每一组，哪一边更让你难受？' : inPart2 ? q.question : qText(qid, q.question)}</h1>
            {['ART-01', 'ART-02', 'ART-03', 'DES-01', 'DES-02', 'COMP-01', 'ART-08'].includes(qid)
              ? <p className="q-note">图片来自博物馆开放获取和维基共享资源。凭第一感觉选，报告里会写明每一件是什么。</p>
              : qid === 'IMG-02' ? <p className="q-note">四张是同一件博物馆藏品的照片，只是拍法不同。</p>
              : !isRealImageQuestion(qid) && isStyleSpecimenQuestion(qid) && <p className="q-note">图为原创风格示意画，不是原作。凭第一感觉选就好，报告里会揭晓每种风格的代表作品。</p>}
          </div>
          {q.type === 'single' && <SingleQ q={q} prev={prev} onPick={(v) => commit({ value: v, skipped: false })} />}
          {q.type === 'multi' && (q.id === 'NEG-02' ? <NegTradeoff prev={prev} onConfirm={(v) => commit({ value: v, skipped: false })} /> : <MultiQ q={q} prev={prev} onConfirm={(v) => commit({ value: v, skipped: false })} />)}
          {q.type === 'matrix' && <MatrixQ q={q} prev={prev} onConfirm={(v) => commit({ value: v, skipped: false })} />}
          {q.type === 'playground' && <PlaygroundQ q={q} prev={prev} onConfirm={(v, touched) => commit({ value: v, skipped: false, touched })} />}
        </main>
      )}

      <footer className="q-foot">
        <button className="link-btn" onClick={back} disabled={state.index === 0}>← 上一题</button>
        {!pseudo && (
          <span className="q-foot-right">
            {q.type === 'single' && <button className={`link-btn ${prev?.value === NO_PREF ? 'is-on' : ''}`} onClick={() => commit({ value: NO_PREF, skipped: false })}>都可以 / 没有偏好</button>}
            <button className={`link-btn ${prev?.skipped ? 'is-on' : ''}`} onClick={skip}>跳过</button>
          </span>
        )}
      </footer>
    </div>
  );
}

// ───────── intermission ─────────
function Intermission({ headRef, onNext }: { headRef: React.RefObject<HTMLHeadingElement>; onNext: () => void }) {
  return (
    <main className="q-wrap interlude">
      <p className="q-meta">第一部分 · 展厅 · 看完了</p>
      <h1 className="q-title" tabIndex={-1} ref={headRef}>接下来，写一份给 AI 的说明书</h1>
      <div className="interlude-body">
        <p>刚才的展厅里，你只是在挑自己更想多看一眼的东西。我们不告诉你在看什么，这样你的选择更接近直觉。</p>
        <p>这一部分反过来：会直接问你按钮、留白、阅读节奏、做取舍的原则，以及你不想看到的东西。这些答案会原样写进导出的 AI 技能里，所以请按你真正想要的来调。</p>
        <p>不用追求完美。导出后发给 AI，用的过程中随时说「再专业一点」「这个颜色不对」，它会记下来，越用越准。</p>
      </div>
      <div className="confirm-row"><span /><button className="btn" onClick={onNext}>开始写说明书</button></div>
    </main>
  );
}

// ───────── core check ─────────
const VERDICTS: [CoreVerdict, string][] = [['everywhere', '哪里都要'], ['depends', '看场合'], ['wrong', '其实不对']];

function CoreCheck({ headRef, state, onConfirm }: { headRef: React.RefObject<HTMLHeadingElement>; state: State; onConfirm: (v: Record<string, CoreVerdict>) => void }) {
  const items = useMemo(() => {
    const { [CORE_KEY]: _omit, ...rest } = state.answers;
    return coreCandidates(deriveProfile(state.mode ?? 'short', rest).preferences);
  }, [state.answers, state.mode]);
  const prevV = state.answers[CORE_KEY]?.value;
  const [v, setV] = useState<Record<string, CoreVerdict>>(prevV && typeof prevV === 'object' && !Array.isArray(prevV) ? (prevV as Record<string, CoreVerdict>) : {});
  const n = items.filter((p) => v[p.field]).length;
  return (
    <main className="q-wrap core-check">
      <p className="q-meta">说明书 · 最后一步</p>
      <h1 className="q-title" tabIndex={-1} ref={headRef}>这些是你的底子吗？</h1>
      <p className="q-note">下面是从你的选择里读出来的设计倾向。每一条告诉我们：是不管做什么都要，还是看场合，还是其实不对。拿不准的可以不选，会按原来的把握程度记录。</p>
      {items.length === 0
        ? <p className="core-empty">这次答的题还不够读出稳定的倾向，可以直接完成。</p>
        : (
          <div className="core-list">
            {items.map((p) => (
              <fieldset key={p.field} className="core-row">
                <legend className="core-label"><b>{labelZh(p)}</b><span>{valueZh(p)}</span></legend>
                <div className="seg">
                  {VERDICTS.map(([k, zh]) => (
                    <label key={k} className={`seg-item ${v[p.field] === k ? 'is-on' : ''} v-${k}`}>
                      <input type="radio" name={`core-${p.field}`} checked={v[p.field] === k} onChange={() => setV({ ...v, [p.field]: k })} />
                      <span>{zh}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
        )}
      <div className="confirm-row">
        <span className="count">{items.length ? `已确认 ${n} / ${items.length} 条` : ''}</span>
        <button className="btn" onClick={() => onConfirm(v)}>完成，生成报告</button>
      </div>
    </main>
  );
}

// ───────── single ─────────
function SingleQ({ q, prev, onPick }: { q: Question; prev?: Answer; onPick: (v: string) => void }) {
  const [picked, setPicked] = useState<string | null>(typeof prev?.value === 'string' ? prev.value : null);
  const visual = hasVisualOptions(q.id);
  const pick = (id: string) => {
    setPicked(id);
    setTimeout(() => onPick(id), reduceMotion() ? 0 : 260);
  };
  return (
    <div className={visual ? `opt-grid n${q.options.length}` : 'opt-list'} role="radiogroup" aria-label={q.question}>
      {q.options.map((o, i) => (
        <button key={o.id} role="radio" aria-checked={picked === o.id} className={`opt ${visual ? 'opt-visual' : 'opt-text'} ${picked === o.id ? 'is-picked' : ''}`} onClick={() => pick(o.id)}>
          {visual && <span className="opt-media"><OptionSpecimen qid={q.id} opt={o.id} /></span>}
          <span className="opt-label"><span className="opt-key">{String.fromCharCode(65 + i)}</span>{(!visual || CAPTIONED_QUESTIONS.includes(q.id)) && <span className="opt-text-body">{visual ? OPT[q.id]?.[o.id]?.zh : o.label}</span>}</span>
        </button>
      ))}
    </div>
  );
}

// ───────── multi ─────────
function MultiQ({ q, prev, onConfirm }: { q: Question; prev?: Answer; onConfirm: (v: string[]) => void }) {
  const [sel, setSel] = useState<string[]>(Array.isArray(prev?.value) ? (prev!.value as string[]) : []);
  const max = q.maxSelections || Infinity;
  const visual = hasVisualOptions(q.id);
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length >= max ? s : [...s, id]));
  const ordered = q.options.map((o) => o.id).filter((id) => sel.includes(id));
  return (
    <>
      <div className={visual ? `opt-grid n${q.options.length}` : `opt-list ${q.options.length > 8 ? 'dense' : ''}`} role="group" aria-label={q.question}>
        {q.options.map((o, i) => {
          const on = sel.includes(o.id), disabled = !on && sel.length >= max;
          return (
            <button key={o.id} role="checkbox" aria-checked={on} aria-disabled={disabled} className={`opt ${visual ? 'opt-visual' : 'opt-text'} ${on ? 'is-picked' : ''} ${disabled ? 'is-dim' : ''}`} onClick={() => toggle(o.id)}>
              {visual && <span className="opt-media"><OptionSpecimen qid={q.id} opt={o.id} /></span>}
              <span className="opt-label"><span className="opt-key check">{on ? '✓' : String.fromCharCode(65 + i)}</span>{(!visual || CAPTIONED_QUESTIONS.includes(q.id)) && <span className="opt-text-body">{visual ? OPT[q.id]?.[o.id]?.zh : o.label}</span>}</span>
            </button>
          );
        })}
      </div>
      <div className="confirm-row">
        <span className="count">{sel.length ? `已选 ${sel.length}${max !== Infinity ? ` / ${max}` : ''} 项` : '一项都没选'}</span>
        <button className="btn" onClick={() => onConfirm(ordered)}>{sel.length ? '确认' : '确认：都不选'}</button>
      </div>
    </>
  );
}

// ───────── NEG-02 as trade-offs: "too much X" lists get ticked wholesale, so ask which side is worse ─────────
const NEG_PAIRS: [string, string][] = [['F', 'G'], ['H', 'I'], ['K', 'J'], ['N', 'O']];
const NEG_PAIR_ZH: Record<string, string> = { F: '太鲜艳', G: '太灰暗', H: '装饰太多', I: '细节太少', K: '太乱', J: '太模板化', N: '太复古', O: '太科技感' };
const NEG_TELLS = ['A', 'B', 'C', 'D', 'E', 'L', 'M'];

function NegTradeoff({ prev, onConfirm }: { prev?: Answer; onConfirm: (v: string[]) => void }) {
  const init = Array.isArray(prev?.value) ? (prev!.value as string[]) : [];
  const answered = Array.isArray(prev?.value);
  const [pairs, setPairs] = useState<Record<number, string | null>>(() => Object.fromEntries(NEG_PAIRS.map(([a, b], i) => [i, init.includes(a) ? a : init.includes(b) ? b : answered ? '' : null])));
  const [tells, setTells] = useState<string[]>(init.filter((o) => NEG_TELLS.includes(o)).slice(0, 2));
  const toggle = (o: string) => setTells((t) => (t.includes(o) ? t.filter((x) => x !== o) : t.length >= 2 ? [t[1], o] : [...t, o]));
  const value = [...NEG_PAIRS.map((_, i) => pairs[i]).filter((x): x is string => !!x), ...tells];
  const open = NEG_PAIRS.filter((_, i) => pairs[i] === null).length;
  return (
    <>
      <div className="neg-pairs">
        {NEG_PAIRS.map(([a, b], i) => (
          <div key={i} className="seg neg-pair" role="radiogroup" aria-label={`${NEG_PAIR_ZH[a]}还是${NEG_PAIR_ZH[b]}`}>
            {[a, '', b].map((o) => (
              <label key={o || 'none'} className={`seg-item ${pairs[i] === o ? 'is-on' : ''} ${o ? '' : 'neg-mid'}`}>
                <input type="radio" name={`neg-${i}`} checked={pairs[i] === o} onChange={() => setPairs({ ...pairs, [i]: o })} />
                <span>{o ? NEG_PAIR_ZH[o] : '都能忍'}</span>
              </label>
            ))}
          </div>
        ))}
      </div>
      <h2 className="neg-sub">AI 做的设计常有这些毛病，最受不了的是哪两个？</h2>
      <div className="opt-list dense" role="group" aria-label="最受不了的两个">
        {NEG_TELLS.map((o) => (
          <button key={o} role="checkbox" aria-checked={tells.includes(o)} className={`opt opt-text ${tells.includes(o) ? 'is-picked' : ''}`} onClick={() => toggle(o)}>
            <span className="opt-label"><span className="opt-key check">{tells.includes(o) ? '✓' : '·'}</span><span className="opt-text-body">{OPT['NEG-02'][o]?.zh ?? o}</span></span>
          </button>
        ))}
      </div>
      <div className="confirm-row">
        <span className="count">{open ? `还有 ${open} 组没选（没选的会当作"都能忍"）` : `已选 ${tells.length} / 2`}</span>
        <button className="btn" onClick={() => onConfirm(value)}>确认</button>
      </div>
    </>
  );
}

// ───────── matrix ─────────
function MatrixQ({ q, prev, onConfirm }: { q: Question; prev?: Answer; onConfirm: (v: Record<string, string>) => void }) {
  const [m, setM] = useState<Record<string, string>>(prev?.value && typeof prev.value === 'object' && !Array.isArray(prev.value) ? (prev.value as Record<string, string>) : {});
  const n = Object.keys(m).length;
  return (
    <>
      {q.id === 'ART-08' && <div className="matrix-ref real"><ArtImage src="art/ART-08.jpg" alt={ART08_ALT} /></div>}
      <div className="matrix" role="group" aria-label={q.question}>
        {q.rows!.map((r) => (
          <fieldset key={r} className="m-row">
            <legend className="m-label">{MATRIX_ROWS_ZH[r] ?? r}</legend>
            <div className="seg">
              {q.choices!.map((c) => (
                <label key={c} className={`seg-item ${m[r] === c ? 'is-on' : ''}`}>
                  <input type="radio" name={`${q.id}-${r}`} checked={m[r] === c} onChange={() => setM({ ...m, [r]: c })} />
                  <span>{MATRIX_CHOICES_ZH[c] ?? c}</span>
                </label>
              ))}
              {m[r] && <button className="seg-clear" onClick={() => { const x = { ...m }; delete x[r]; setM(x); }} aria-label={`清除 ${MATRIX_ROWS_ZH[r]}`}>×</button>}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="confirm-row">
        <span className="count">已填 {n} / {q.rows!.length} 行</span>
        <button className="btn" onClick={() => onConfirm(m)}>确认</button>
      </div>
    </>
  );
}

// ───────── playground ─────────
function PlaygroundQ({ q, prev, onConfirm }: { q: Question; prev?: Answer; onConfirm: (v: PlaygroundValue, touched: string[]) => void }) {
  const init = useMemo(() => (prev?.value && !prev.skipped ? (prev.value as PlaygroundValue) : defaultPlayground(q)), [q.id]);
  const [v, setV] = useState<PlaygroundValue>(init);
  const [touched, setTouched] = useState<string[]>(prev?.touched ?? []);
  const set = (c: Control, x: string | number | boolean) => { setV({ ...v, [c.key]: x }); if (!touched.includes(c.key)) setTouched([...touched, c.key]); };
  const isIntensity = q.id === 'CTX-04';
  return (
    <div className={`pg ${isIntensity ? 'pg-intensity' : ''}`}>
      {!isIntensity && <div className="pg-stage"><PlaygroundSpecimen qid={q.id} v={v} /></div>}
      <div className="pg-controls">
        {q.controls!.map((c) => (
          <div key={c.key} className="ctl">
            <span className="ctl-label" id={`l-${c.key}`}>{CONTROL_ZH[c.key] ?? c.key}{c.type === 'slider' && <output className="ctl-val">{String(v[c.key])}{c.key.endsWith('_px') ? 'px' : c.key.endsWith('percent') ? '%' : ''}</output>}</span>
            {c.type === 'select' ? (
              <div className="seg" role="radiogroup" aria-labelledby={`l-${c.key}`}>
                {c.values!.map((x) => (
                  <label key={String(x)} className={`seg-item ${v[c.key] === x ? 'is-on' : ''}`}>
                    <input type="radio" name={c.key} checked={v[c.key] === x} onChange={() => set(c, x)} />
                    {typeof x === 'string' && /^#[0-9A-F]{6}$/i.test(x) ? <span className="swatch" style={{ background: x }} aria-label={`颜色 ${x}`} /> : <span>{VALUE_ZH[String(x)] ?? String(x)}</span>}
                  </label>
                ))}
              </div>
            ) : (
              <div className="slider">
                <input type="range" min={c.min} max={c.max} step={c.step} value={Number(v[c.key])} aria-labelledby={`l-${c.key}`}
                  onChange={(e) => set(c, roundStep(Number(e.target.value), c.step!, c.min!))} />
                <span className="ends"><span>{(SLIDER_ENDS[c.key] ?? INTENSITY_ENDS)[0]}</span><span>{(SLIDER_ENDS[c.key] ?? INTENSITY_ENDS)[1]}</span></span>
              </div>
            )}
          </div>
        ))}
        <div className="confirm-row">
          <span className="count">{touched.length ? '已调整' : '还没有调整（确认将记录为"接受默认值"）'}</span>
          <button className="btn" onClick={() => onConfirm(v, [...touched].sort())}>确认</button>
        </div>
      </div>
    </div>
  );
}
