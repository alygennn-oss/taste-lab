import React, { useEffect, useMemo, useRef, useState } from 'react';
import { deriveProfile, applyEdits } from '../engine/profile';
import { CORRECTIONS_TEMPLATE, exportZip, generateGuide, generatePreferencesJson, generatePreview, generatePrompt, generateTokens, generateSkill, generateReferenceNotes } from '../engine/outputs';
import { DOMAINS, FIELD_ZH, ARCHETYPE_ZH, OPT, MATRIX_CHOICES_ZH, CONTROL_ZH, VALUE_ZH, MATRIX_ROWS_ZH, ART08_REF } from '../engine/content';
import { Preference, Profile, QMAP, Status, prefKey, SEQ } from '../engine/types';
import { State } from './store';
import { ASSETS } from '../engine/assets';
import { generateReport } from '../engine/report';
import { deriveDirection } from '../engine/direction';
import { saveFile, copyText } from './io';
import { valueZh, labelZh, MODE_ZH } from './labels';
import { Gallery } from './Gallery';
import { Confirm } from './Confirm';

const STATUS_ZH: Record<Status, string> = { confirmed: '已确认', supported: '有依据', tentative: '初步', conflicting: '待澄清', unknown: '未确定' };
const STATUS_HELP: Record<Status, string> = {
  confirmed: '来自你的明确回答，或你在这里确认过',
  supported: '来自控制变量的对比题',
  tentative: '来自整体印象的选择，证据较弱',
  conflicting: '和你的其他回答可能矛盾',
  unknown: '跳过、没有偏好，或还没问到',
};

interface Props { state: State; setState: (s: State) => void; onUpgrade: () => void; onRestart: () => void; onHome: () => void }

export function Results({ state, setState, onUpgrade, onRestart, onHome }: Props) {
  const base = useMemo(() => deriveProfile(state.mode!, state.answers), [state.mode, state.answers]);
  const profile = useMemo(() => applyEdits(base, state.edits), [base, state.edits]);
  const [msg, setMsg] = useState('');
  const [askRestart, setAskRestart] = useState(false);
  const flash = (m: string) => { setMsg(m); setTimeout(() => setMsg(''), 2600); };
  const setEdit = (p: Preference, e: { status?: Status; removed?: boolean } | null) => {
    const edits = { ...state.edits };
    if (e) edits[prefKey(p)] = { ...edits[prefKey(p)], ...e }; else delete edits[prefKey(p)];
    setState({ ...state, edits });
  };
  const removed = base.preferences.filter((p) => state.edits[prefKey(p)]?.removed);

  return (
    <div className="results">
      <header className="quiz-bar">
        <button className="wordmark" onClick={onHome}>Taste Lab</button>
        <span className="bar-note">{MODE_ZH[state.mode!]} · 回答 {profile.coverage.answered}/{profile.coverage.total}{profile.coverage.skipped ? ` · 跳过 ${profile.coverage.skipped}` : ''}</span>
        <button className="link-btn" onClick={() => setAskRestart(true)}>重新开始</button>
      </header>
      {askRestart && (
        <Confirm message="清空所有答案和修改，重新开始？" confirmLabel="清空重来" onConfirm={onRestart} onCancel={() => setAskRestart(false)} />
      )}

      <Report profile={profile} answers={state.answers} />

      {state.mode === 'short' && (
        <section className="band upgrade">
          <div><h2>还想看得更清楚？</h2><p>接着慢慢逛，再答 {SEQ.upgrade.length} 题。已经答过的 {SEQ.short.length} 题不会重复，报告会更完整。</p></div>
          <button className="btn" onClick={onUpgrade}>接着慢慢逛 · {SEQ.upgrade.length} 题</button>
        </section>
      )}

      <Export profile={profile} flash={flash} />

      <footer className="band colophon">
        <p>Taste Lab 是一个审美探索小工具，不是经过验证的心理测验。原型标签只是描述，不代表你是谁。</p>
        <p>作品图片：大都会艺术博物馆开放获取（CC0）、维基共享资源（公共领域，含芝加哥艺术博物馆、汉堡美术馆、新画廊、旧金山现代艺术博物馆、克利夫兰艺术博物馆藏品图像）。其余插图均为 Taste Lab 原创。</p>
      </footer>
      <div className="toast" role="status" aria-live="polite">{msg}</div>
    </div>
  );
}

function Identity({ profile }: { profile: Profile }) {
  const a = profile.archetype;
  const top = a.label ? a.scores.find((s) => s.name === a.label)! : null;
  const near = [...a.scores].filter((s) => s.hits >= 2).sort((x, y) => y.hits / y.opportunities - x.hits / x.opportunities).slice(0, 3);
  return (
    <section className="band identity" aria-labelledby="h-id">
      <p className="kicker">你的审美档案</p>
      {a.label ? (<>
        <h1 id="h-id" className="id-name">{ARCHETYPE_ZH[a.label].zh}<span className="id-en">{a.label}</span></h1>
        <p className="id-blurb">{ARCHETYPE_ZH[a.label].blurb}依据：{top!.opportunities} 道相关题中有 {top!.hits} 道这样选（{top!.evidence.join('、')}）。</p>
      </>) : (<>
        <h1 id="h-id" className="id-name">{a.kind === 'mixed' ? '混合型' : '还在显影中'}</h1>
        <p className="id-blurb">{a.kind === 'mixed' ? '没有哪一种原型得到足够多的独立支持，你的偏好分布在多个方向。我们不会硬给你贴一个标签。' : '目前的回答还不足以描述一种整体倾向。可以接着慢慢逛，或者直接看下面的具体偏好。'}</p>
        {near.length > 0 && <p className="id-near">比较明显的方向：{near.map((s) => `${ARCHETYPE_ZH[s.name].zh}（${s.hits}/${s.opportunities}）`).join('、')}</p>}
      </>)}
      {profile.themes.length > 0 && (
        <div className="themes">
          <span className="soft">在不同题目里反复出现的特质（初步）：</span>
          {profile.themes.slice(0, 10).map((t) => <span key={t.tag} className="theme" title={t.evidence.join(', ')}>{t.tag.replace(/_/g, ' ')}<sup>{t.evidence.length}</sup></span>)}
        </div>
      )}
    </section>
  );
}

function Exhibits({ profile }: { profile: Profile }) {
  const liked = profile.references.filter((r) => r.reaction === 'like' && r.questionId !== 'ART-08');
  const morris = profile.references.find((r) => r.questionId === 'ART-08');
  if (!liked.length && !morris) return null;
  return (
    <section className="band exhibits" aria-labelledby="h-ex">
      <div className="sec-head"><h2 id="h-ex">展品揭晓</h2><p>风景和肖像题用的是真实作品，其余题是原创风格示意，这里给出每种风格的代表作品。这些都是较弱的证据：喜欢一件作品，不代表它的每个特征都是你的偏好。</p></div>
      <ol className="ex-list">
        {liked.map((r) => {
          const real = Object.entries(ASSETS).find(([, a]) => a.assetId === r.assetId);
          const [qid, opt] = real ? [real[0].slice(0, -2), real[0].slice(-1)] : [r.assetId.slice(0, -2), r.assetId.slice(-1)];
          return (
            <li key={r.assetId} className="ex">
              <span className="ex-q">{QMAP[qid].question}</span>
              {real ? <img className="ex-thumb" src={real[1].src} alt="" loading="lazy" /> : <span className="ex-desc">你选的：{OPT[qid]?.[opt]?.alt}</span>}
              <span className="ex-name"><small className="soft">{real ? '你选的作品' : '这种风格的代表作品'}</small>{OPT[qid]?.[opt]?.zh ?? r.title}</span>
              {real && <span className="ex-desc">{real[1].holder} · {real[1].date}</span>}
              {r.sourceUrl && <a className="ex-link" href={r.sourceUrl} target="_blank" rel="noopener noreferrer">{real ? '查看来源 ↗' : '看看原作 ↗'}</a>}
            </li>
          );
        })}
        {morris && (
          <li className="ex">
            <span className="ex-q">{QMAP['ART-08'].question}</span>
            <img className="ex-thumb" src="art/ART-08.jpg" alt="" loading="lazy" />
            <span className="ex-name"><small className="soft">作品</small>{ART08_REF.zh}</span>
            <span className="ex-desc">欣赏 / 日常物品 / 网站，你分别给了不同的回答，这三者在档案里保持区分。</span>
            {morris.sourceUrl && <a className="ex-link" href={morris.sourceUrl} target="_blank" rel="noopener noreferrer">查看来源 ↗</a>}
          </li>
        )}
      </ol>
    </section>
  );
}

function Report({ profile, answers }: { profile: Profile; answers: State['answers'] }) {
  const rep = useMemo(() => generateReport(profile), [profile]);
  return (
    <article className="band essay" aria-labelledby="h-essay">
      <p className="kicker">{rep.kicker}</p>
      <h1 id="h-essay" className="essay-lead">{rep.lead}</h1>
      {rep.sections.map((s) => (
        <section key={s.title} className="essay-sec">
          <h2>{s.title}</h2>
          {s.paras.map((p, i) => <p key={i}>{p}</p>)}
        </section>
      ))}
      <Gallery answers={answers} />
    </article>
  );
}

const DSTATUS_ZH: Record<string, string> = { ...STATUS_ZH, default: '系统默认' };

/** Renders the preview inside a shadow root so its CSS can't leak into the app. */
function Preview({ profile }: { profile: Profile }) {
  const host = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const html = useMemo(() => generatePreview(profile, { inlineTokens: true }), [profile]);
  const dir = useMemo(() => deriveDirection(profile), [profile]);
  const fromAnswers = dir.decisions.filter((d) => d.status !== 'default');
  const qCount = new Set(fromAnswers.flatMap((d) => d.evidence.map((e) => e.split(':')[0]))).size;
  useEffect(() => {
    const el = host.current; if (!el || !open) return;
    const root = el.shadowRoot ?? el.attachShadow({ mode: 'open' });
    const styles = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n').replace(/:root/g, ':host').replace(/\bbody\b/g, '.pv-body');
    const body = /<body>([\s\S]*)<\/body>/.exec(html)?.[1] ?? '';
    root.innerHTML = `<style>:host{display:block}${styles}</style><div class="pv-body">${body}</div>`;
  }, [html, open]);
  return (
    <section className="band preview" aria-labelledby="h-pv">
      <div className="sec-head">
        <h2 id="h-pv">如果让 AI 照你的审美做一个网站</h2>
        <p>把你所有的回答拼在一起，AI 会做出这样一个网站。没答到的部分用的是系统默认值。</p>
      </div>
      {!open ? (
        <button className="reveal-btn" onClick={() => setOpen(true)}>
          <span className="reveal-title">揭晓你的网站</span>
          <span className="reveal-sub">由你的 {qCount} 个回答拼成</span>
        </button>
      ) : (
        <div className="pv-wrap solo">
          <div className="pv-frame reveal-in"><div ref={host} /></div>
        </div>
      )}
    </section>
  );
}

function Export({ profile, flash }: { profile: Profile; flash: (m: string) => void }) {
  const [busy, setBusy] = useState(false);
  const files: [string, string, () => string][] = [
    ['aesthetic-guide.md', '审美指南（英文 Markdown）', () => generateGuide(profile)],
    ['preferences.json', '偏好数据 JSON', () => generatePreferencesJson(profile)],
    ['design-preview.html', '设计预览 HTML', () => generatePreview(profile, { inlineTokens: true })],
    ['SKILL.md', '告诉 AI 怎么使用这份审美', () => generateSkill()],
    ['corrections.md', '修正记录（起始为空）', () => CORRECTIONS_TEMPLATE],
    ['reference-notes.md', '参考作品注释', () => generateReferenceNotes(profile)],
  ];
  return (
    <section className="band export" aria-labelledby="h-exp">
      <div className="sec-head"><h2 id="h-exp">把审美交给 AI</h2><p>这份报告是给你看的。下面这些是给 AI 看的：它读完之后，帮你做网站、海报、PPT、小红书封面时，会按你的审美来，而不是给你一个"AI 味"的默认样式。</p></div>
      <div className="use-grid">
        <div className="use-card">
          <span className="use-tag">最简单 · 任何 AI 都行</span>
          <h3>复制一段话，贴给 AI</h3>
          <ol className="use-steps">
            <li>点下面的按钮，复制这段提示词。</li>
            <li>打开 Claude、ChatGPT 或任何 AI，贴进去。</li>
            <li>接着直接说你要做什么，比如"帮我做一个个人网站首页"。</li>
            <li>不喜欢就直接说"太花了""颜色太冷"。它会记住，越改越像你。</li>
          </ol>
          <button className="btn" onClick={async () => flash(await copyText(generatePrompt(profile)))}>复制提示词</button>
        </div>
        <div className="use-card">
          <span className="use-tag">长期用 · 不用每次贴</span>
          <h3>装进 Claude，一直生效</h3>
          <ol className="use-steps">
            <li>下载下面的文件包（ZIP）。</li>
            <li>在 Claude 的设置里找到 Skills，上传这个 ZIP。</li>
            <li>以后让 Claude 做任何视觉的东西，它会自己用上。</li>
          </ol>
          <p className="soft small">不用 Skills 的话，也可以把提示词放进一个 Project 的指令里，这个 Project 里的对话都会带上它。</p>
          <button className="btn ghost" disabled={busy} onClick={async () => { setBusy(true); try { flash(await saveFile('personal-aesthetic.zip', await exportZip(profile))); } finally { setBusy(false); } }}>下载 ZIP</button>
        </div>
      </div>
      <p className="use-note">如果是给别人的品牌做东西，跟 AI 说一句"这是给某某客户的，按他们的品牌来"，它就会把你的审美放在后面。</p>
      <details className="use-files">
        <summary>查看包里的每个文件（给想自己动手的人）</summary>
        <p className="soft small">内容是英文，方便 AI 读。没有 Skill 功能的 AI 也可以直接读审美指南。</p>
        <ul className="exp-files">
          {files.map(([name, zh, gen]) => (
            <li key={name}><span><b>{name}</b><span className="soft">{zh}</span></span><span><button className="mini" onClick={async () => flash(await saveFile(name, gen()))}>下载</button><button className="mini ghost" onClick={async () => flash(await copyText(gen()))}>复制</button></span></li>
          ))}
          <li><span><b>design-tokens.css</b><span className="soft">设计 token，给写代码的人</span></span><span><button className="mini ghost" onClick={async () => flash(await copyText(generateTokens(profile)))}>复制</button></span></li>
        </ul>
      </details>
    </section>
  );
}
