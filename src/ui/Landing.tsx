import React from 'react';
import { Mode } from '../engine/types';
import { State } from './store';
import { SEQ } from '../engine/types';
import { MODE_ZH } from './labels';

interface Props { state: State; onStart: (m: Mode) => void; onResume: () => void; onResults: () => void }

export function Landing({ state, onStart, onResume, onResults }: Props) {
  const answered = Object.keys(state.answers).filter((k) => !k.startsWith('__')).length;
  const canResume = state.phase === 'quiz' && state.mode && answered > 0;
  const hasResults = state.mode && answered > 0 && !canResume;
  return (
    <div className="landing">
      <header className="mast">
        <span className="wordmark static">Taste Lab</span>
        <span className="mast-sub">品味实验室 · 一本关于你审美的小刊</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <h1 className="hero-title">你喜欢的，<br />比你以为的<br /><em>更具体。</em></h1>
          <p className="hero-lede">在名画、海报、配色、按钮和几个关于美的小问题之间做选择。最后你会拿到一份审美报告，还有一份可以直接交给 AI 的个人审美 Skill。</p>
        </div>
        <div className="wall" aria-hidden="true">
          {['ART-01-B', 'ART-02-A', 'IMG-02-D', 'DES-01-C', 'DES-02-A', 'ART-09-B', 'ART-11-C'].map((k, i) => (
            <figure key={k} className={`w w${i + 1}`}><img src={`art/${k}.jpg`} alt="" /></figure>
          ))}
        </div>
      </section>

      <section className="modes" aria-label="选择模式">
        {canResume && (
          <button className="resume" onClick={onResume}>
            <span>继续上次的进度</span>
            <span className="resume-meta">{MODE_ZH[state.mode!]} · 第 {state.index + 1} / {state.order.length} 题 →</span>
          </button>
        )}
        {hasResults && (
          <button className="resume" onClick={onResults}>
            <span>查看上次的审美报告</span><span className="resume-meta">→</span>
          </button>
        )}
        <button className="mode" onClick={() => onStart('short')}>
          <span className="mode-name">{MODE_ZH.short}</span>
          <span className="mode-facts">{SEQ.short.length} 题 · 五分钟左右</span>
          <span className="mode-desc">先看看你大概喜欢什么。之后想接着逛，答过的题不用重答。</span>
          <span className="mode-go">开始 →</span>
        </button>
        <button className="mode deep" onClick={() => onStart('long')}>
          <span className="mode-name">{MODE_ZH.long}</span>
          <span className="mode-facts">{SEQ.long.length} 题 · 十五分钟左右</span>
          <span className="mode-desc">画、杂志、器物、书法、界面都看一遍，报告会写得更完整。</span>
          <span className="mode-go">开始 →</span>
        </button>
      </section>

      <footer className="land-foot">
        <p>无需注册。答案只保存在这台设备的浏览器里，随时可以清空。这是一个审美探索工具，不是经过验证的心理测验；用时为预估值。</p>
      </footer>
    </div>
  );
}
