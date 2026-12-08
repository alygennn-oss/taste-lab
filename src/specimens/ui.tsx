import React from 'react';
import { PlaygroundValue } from '../engine/types';
import { S, Bars, Img } from './shared';
import { FONT } from './design';

// ───────── UI-01 / UI-02 playgrounds (real HTML components) ─────────
export function ButtonLab({ v }: { v: PlaygroundValue }) {
  const variant = String(v['components.button.variant']);
  const r = Number(v['components.button.radius_px']), h = Number(v['components.button.height_px']);
  const style: React.CSSProperties = {
    height: h, borderRadius: r, padding: variant === 'text' ? '0 2px' : `0 ${Math.round(h * 0.5)}px`, font: `500 15px ${FONT.sans}`,
    display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'default',
    background: variant === 'filled' ? '#1E1E1E' : 'transparent', color: variant === 'filled' ? '#fff' : '#1E1E1E',
    border: variant === 'outline' ? '1.5px solid #1E1E1E' : '1.5px solid transparent',
    textDecoration: variant === 'text' ? 'underline' : 'none', textUnderlineOffset: 4,
  };
  return (
    <div className="spec-html lab-stage" aria-label="按钮预览">
      <span style={style} aria-hidden="true">查看展览{v['components.button.arrow'] ? <span>→</span> : null}</span>
    </div>
  );
}

export function CardLab({ v }: { v: PlaygroundValue }) {
  const surface = String(v['components.card.surface']);
  const r = Number(v['components.card.radius_px']), p = Number(v['components.card.padding_px']);
  const style: React.CSSProperties = {
    width: 'min(260px, 80%)', borderRadius: r, padding: p, background: surface === 'flat' ? '#ECEAE4' : '#FFFFFF',
    border: surface === 'border' ? '1px solid #C9C6BE' : '1px solid transparent',
    boxShadow: surface === 'shadow' ? '0 10px 30px rgba(0,0,0,.14)' : 'none', fontFamily: FONT.sans, color: '#1E1E1E',
  };
  return (
    <div className="spec-html lab-stage" aria-label="卡片预览">
      <div style={style}>
        <div style={{ height: 70, borderRadius: Math.max(0, r - p / 2), background: '#B9C2BC', marginBottom: 10 }} />
        <div style={{ fontWeight: 700, fontSize: 15 }}>陶器 No. 12</div>
        <div style={{ fontSize: 12.5, opacity: 0.7, marginTop: 4 }}>素烧陶土，手工拉坯</div>
      </div>
    </div>
  );
}

// ───────── UI-03 icons ─────────
export function Icons({ opt }: { opt: string }) {
  const lab = { A: '一组细线描边图标', B: '一组实心图标', C: '一组手绘风格图标', D: '一组粗线描边图标' }[opt]!;
  const home = 'M8 26 L30 8 L52 26 V52 H8 Z', search = 'M24 24 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M34 34 L50 50', heart = 'M30 50 C10 36 6 24 14 16 C20 10 28 12 30 20 C32 12 40 10 46 16 C54 24 50 36 30 50 Z';
  const sw = { A: 1.6, B: 0, C: 2.4, D: 5 }[opt]!;
  const g = (d: string, x: number, fillable: boolean) => (
    <g transform={`translate(${x} 82)`}>
      <path d={d} fill={opt === 'B' && fillable ? '#1C1C1C' : 'none'} stroke="#1C1C1C" strokeWidth={opt === 'B' ? (fillable ? 0 : 7) : sw} strokeLinecap="round" strokeLinejoin="round" filter={opt === 'C' ? 'url(#f-rough)' : undefined} />
    </g>
  );
  return (
    <S label={lab}>
      <rect width="300" height="225" fill="#F6F5F1" />
      {g(home, 30, true)}{g(search, 120, false)}{g(heart, 210, true)}
    </S>
  );
}

// ───────── UI-04 navigation ─────────
export function Nav({ opt }: { opt: string }) {
  const lab = { A: '页面顶部一排横向导航', B: '页面左侧竖向侧边栏', C: '底部悬浮的胶囊形导航条', D: '只有一个紧凑的菜单按钮' }[opt]!;
  const ink = '#1C1C1C';
  return (
    <S label={lab}>
      <rect width="300" height="225" fill="#FAF9F6" />
      {opt === 'A' && <><rect width="300" height="30" fill="#fff" /><line x1="0" y1="30" x2="300" y2="30" stroke="#0002" /><rect x="14" y="12" width="40" height="6" fill={ink} />{[0, 1, 2, 3].map((i) => <rect key={i} x={150 + i * 36} y="13" width="26" height="4" fill={ink} opacity=".5" />)}<Img x={14} y={44} w={272} h={90} c="#BAC2BD" /><Bars x={14} y={148} w={220} n={4} /></>}
      {opt === 'B' && <><rect width="72" height="225" fill="#EEECE6" /><rect x="12" y="14" width="40" height="6" fill={ink} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x="12" y={40 + i * 18} width={30 + (i % 3) * 6} height="4" fill={ink} opacity={i === 1 ? 0.9 : 0.45} />)}<Img x={86} y={16} w={200} h={96} c="#BAC2BD" /><Bars x={86} y={126} w={180} n={5} /></>}
      {opt === 'C' && <><rect x="14" y="12" width="40" height="6" fill={ink} /><Img x={14} y={30} w={272} h={110} c="#BAC2BD" /><Bars x={14} y={152} w={220} n={3} /><rect x="80" y="186" width="140" height="26" rx="13" fill={ink} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={104 + i * 30} cy="199" r="4" fill="#fff" opacity={i ? 0.55 : 1} />)}</>}
      {opt === 'D' && <><rect x="14" y="14" width="40" height="6" fill={ink} /><g transform="translate(262 10)">{[0, 1, 2].map((i) => <rect key={i} x="0" y={i * 5} width="18" height="2.4" fill={ink} />)}</g><Img x={14} y={36} w={272} h={100} c="#BAC2BD" /><Bars x={14} y={150} w={220} n={4} /></>}
    </S>
  );
}

// ───────── UI-05 separation ─────────
export function Separation({ opt }: { opt: string }) {
  const lab = { A: '三个区块只靠留白隔开', B: '三个区块用细线隔开', C: '三个区块各自装在卡片里', D: '三个区块用不同底色区分' }[opt]!;
  return (
    <S label={lab}>
      <rect width="300" height="225" fill="#FAF9F6" />
      {[0, 1, 2].map((i) => {
        const y = 16 + i * 68;
        return (
          <g key={i}>
            {opt === 'C' && <rect x="16" y={y} width="268" height="56" rx="6" fill="#fff" stroke="#0001" />}
            {opt === 'D' && <rect x="0" y={y - 6} width="300" height="68" fill={['#EFEDE6', '#E4E8E6', '#EFEDE6'][i]} />}
            {opt === 'B' && i > 0 && <line x1="16" y1={y - 6} x2="284" y2={y - 6} stroke="#1C1C1C" strokeOpacity=".35" />}
            <rect x="28" y={y + 12} width="90" height="7" fill="#1C1C1C" />
            <Bars x={28} y={y + 28} w={220} n={2} />
          </g>
        );
      })}
    </S>
  );
}

// ───────── UI-06 motion (looping demo; static under reduced motion) ─────────
export function Motion({ opt }: { opt: string }) {
  const ms = { A: 0, B: 220, C: 600, D: 850 }[opt]!;
  return (
    <div className={`spec-html motion-stage m-${opt}`} style={{ ['--ms' as any]: `${ms}ms` }} role="img" aria-label={opt === 'A' ? '状态切换：瞬间完成，没有动画' : `状态切换：约 ${ms} 毫秒的过渡动画`}>
      <div className="motion-card"><div className="motion-dot" /><div className="motion-line" /><div className="motion-line short" /></div>
      <span className="motion-note">{opt === 'A' ? '瞬间切换' : `${ms}ms`}</span>
    </div>
  );
}

// ───────── NEG-01 disliked websites (original specimens) ─────────
/** NEG-01: the same café homepage (name, tagline, nav, one photo, one button) in six familiar web styles. */
export function Site({ opt }: { opt: string }) {
  const lab = { A: '渐变玻璃风的咖啡馆官网', B: '商务企业风的咖啡馆官网', C: '黑金奢华风的咖啡馆官网', D: '极简留白的咖啡馆官网', E: '大字叠排的实验风咖啡馆官网', F: '粉彩可爱风的咖啡馆官网' }[opt]!;
  const img = <img src="art/ART-09-B.jpg" alt="" />;
  const nav = ['菜单', '门店', '关于'];
  return (
    <div className={`spec-html ws ws-${opt.toLowerCase()}`} role="img" aria-label={lab}>
      <div className="ws-nav"><b>雨巷咖啡</b><span>{nav.map((n) => <i key={n}>{n}</i>)}</span></div>
      {opt === 'D' ? (
        <div className="ws-d-main"><p>雨巷咖啡</p><small>一杯慢慢喝的咖啡</small><span className="ws-d-link">菜单 →</span></div>
      ) : opt === 'E' ? (
        <div className="ws-e-main"><h3>雨巷咖啡</h3><div className="ws-e-img">{img}</div><div className="ws-e-foot"><p>(01) 一杯慢慢喝的咖啡</p><p>(02) 上海 · 08:00–18:00</p><span className="ws-btn">查看菜单 ↗</span></div></div>
      ) : (
        <div className="ws-hero">
          <div className="ws-copy"><h3>{opt === 'C' ? 'RAINY LANE' : '一杯慢慢喝的咖啡'}</h3><p>{opt === 'C' ? '雨巷咖啡 · 自 2019' : '在城市的雨天里，留一张桌子给自己。'}</p><span className="ws-btn">查看菜单</span></div>
          <div className="ws-img">{img}</div>
        </div>
      )}
    </div>
  );
}

// ───────── CTX ─────────
/** CTX-01: four personal homepages, built like real sites with real images (no wireframes). */
export function PersonalSite({ opt }: { opt: string }) {
  const lab = { A: '像一本个人杂志的网站首页', B: '像创意实验室的网站首页', C: '干净的作品档案网站首页', D: '一张满屏图像加一句话的网站首页' }[opt]!;
  if (opt === 'A') return (
    <div className="spec-html ps ps-a" role="img" aria-label={lab}>
      <div className="ps-a-top"><span>第 12 期 · 冬</span><b>林的杂志</b><span>订阅</span></div>
      <div className="ps-a-nav">散步　物件　阅读　关于</div>
      <div className="ps-a-lead">
        <img src="art/IMG-02-B.jpg" alt="" />
        <div><small>本期专题</small><h3>一只白瓷罐，和它的四种光</h3><p>我在博物馆待了一个下午，只看一件东西。</p></div>
      </div>
      <div className="ps-a-more">
        <div><img src="art/ART-01-D.jpg" alt="" /><span>去看塞尚的山</span></div>
        <div><img src="art/DES-01-C.jpg" alt="" /><span>椅子笔记 03</span></div>
        <div><img src="art/IMG-01-B.jpg" alt="" /><span>苹果图谱</span></div>
      </div>
    </div>
  );
  if (opt === 'B') return (
    <div className="spec-html ps ps-b" role="img" aria-label={lab}>
      <div className="ps-b-nav"><span>lin.lab</span><span>/work /play /log</span></div>
      <h3 className="ps-b-h">我做一些<br />奇怪的小东西</h3>
      <img className="ps-b-1" src="art/DES-02-D.jpg" alt="" />
      <img className="ps-b-2" src="art/ART-03-B.jpg" alt="" />
      <span className="ps-b-tag t1">实验 017 · 会动的字</span>
      <span className="ps-b-tag t2">新！</span>
      <span className="ps-b-dot" />
    </div>
  );
  if (opt === 'C') return (
    <div className="spec-html ps ps-c" role="img" aria-label={lab}>
      <div className="ps-c-nav"><b>林 Lin</b><span>作品　关于　联系</span></div>
      <div className="ps-c-grid">
        {[['DES-01-A', '椅子研究'], ['IMG-02-D', '白瓷'], ['DES-02-B', '海报'], ['IMG-01-A', '静物'], ['ART-03-A', '色彩练习'], ['DES-01-D', '家具']].map(([k, t], i) => (
          <figure key={k}><img src={`art/${k}.jpg`} alt="" /><figcaption><span>{t}</span><span>{2021 + (i % 4)}</span></figcaption></figure>
        ))}
      </div>
    </div>
  );
  return (
    <div className="spec-html ps ps-d" role="img" aria-label={lab}>
      <img src="art/ART-01-C.jpg" alt="" />
      <div className="ps-d-nav"><span>林</span><span>文字　影像　关于</span></div>
      <div className="ps-d-line"><em>在雾里散步的人</em><small>向下滚动</small></div>
    </div>
  );
}

export function UtilityApp({ opt }: { opt: string }) {
  const lab = { A: '极简任务列表：白底细字、只有勾选框', B: '温暖的编辑感列表：米色纸张、衬线标题', C: '柔和组件界面：圆角卡片、彩色标签', D: '深色专业界面：暗底、紧凑信息密度' }[opt]!;
  const rows = ['回复邮件', '买牛奶', '整理照片', '预约牙医'];
  const style = {
    A: { bg: '#FFFFFF', ink: '#1A1A1A', font: FONT.sans }, B: { bg: '#F4EEE1', ink: '#2A2219', font: FONT.serif },
    C: { bg: '#EEF0F6', ink: '#232634', font: FONT.sans }, D: { bg: '#17191C', ink: '#E7E8EA', font: FONT.sans },
  }[opt as 'A']!;
  return (
    <S label={lab}>
      <rect width="300" height="225" fill={style.bg} />
      <text x="20" y="38" fontFamily={style.font} fontWeight={opt === 'B' ? 400 : 700} fontSize={opt === 'B' ? 22 : 15} fill={style.ink}>今天</text>
      {rows.map((t, i) => {
        const y = 58 + i * (opt === 'D' ? 30 : 38);
        return (
          <g key={t}>
            {opt === 'C' && <rect x="16" y={y - 4} width="268" height="30" rx="12" fill="#fff" />}
            {opt === 'D' && i > 0 && <line x1="16" y1={y - 6} x2="284" y2={y - 6} stroke="#fff" strokeOpacity=".08" />}
            {opt === 'B' && <line x1="20" y1={y + 26} x2="280" y2={y + 26} stroke={style.ink} strokeOpacity=".2" />}
            <rect x="26" y={y + 4} width="13" height="13" rx={opt === 'C' ? 7 : 2} fill="none" stroke={style.ink} strokeOpacity=".6" />
            <text x="50" y={y + 15} fontFamily={style.font} fontSize={opt === 'D' ? 11 : 12.5} fill={style.ink}>{t}</text>
            {opt === 'C' && <rect x="226" y={y + 3} width="46" height="16" rx="8" fill={['#FFD8C2', '#D8E8FF', '#DDF3DC', '#F0DDFB'][i]} />}
            {opt === 'D' && <text x="270" y={y + 15} textAnchor="end" fontFamily="Cousine, monospace" fontSize="9" fill={style.ink} opacity=".5">{`0${i + 9}:00`}</text>}
          </g>
        );
      })}
    </S>
  );
}

/** CTX-03: the same slide (title, one number, one picture) in four presentation styles. */
const SL = { title: '城市里的慢生活', num: '3 小时', label: '受访者平均每周散步的时间', src: '2026 城市生活调查' };
export function Presentation({ opt }: { opt: string }) {
  const lab = { A: '网格信息型演示页', B: '杂志叙事型演示页', C: '明亮活泼型演示页', D: '电影感摄影型演示页' }[opt]!;
  const img = <img src="art/ART-11-B.jpg" alt="" />;
  if (opt === 'A') return (
    <div className="spec-html sl sl-a" role="img" aria-label={lab}>
      <div className="sl-a-top"><span>01</span><span>{SL.src}</span></div>
      <h3>{SL.title}</h3>
      <div className="sl-a-grid"><div><b>{SL.num}</b><p>{SL.label}</p></div><div className="sl-a-img">{img}</div></div>
    </div>
  );
  if (opt === 'B') return (
    <div className="spec-html sl sl-b" role="img" aria-label={lab}>
      <div className="sl-b-img">{img}</div>
      <div className="sl-b-txt"><h3>{SL.title}</h3><p className="sl-q">“{SL.label}，是 {SL.num}。”</p><small>{SL.src}</small></div>
    </div>
  );
  if (opt === 'C') return (
    <div className="spec-html sl sl-c" role="img" aria-label={lab}>
      <span className="sl-c-tag">{SL.src}</span>
      <h3>{SL.title}</h3>
      <div className="sl-c-row"><div className="sl-c-num"><b>{SL.num}</b><p>{SL.label}</p></div><div className="sl-c-img">{img}</div></div>
    </div>
  );
  return (
    <div className="spec-html sl sl-d" role="img" aria-label={lab}>
      {img}
      <div className="sl-d-txt"><h3>{SL.title}</h3><p>{SL.label} · {SL.num}</p></div>
    </div>
  );
}

/** TYPE-01: the same café menu, four typographic voices. */
const MENU = [['手冲咖啡', '28'], ['拿铁', '32'], ['肉桂卷', '18'], ['柠檬挞', '24']];
export function Menu({ opt }: { opt: string }) {
  const lab = { A: '衬线字体的咖啡馆菜单', B: '无衬线字体的咖啡馆菜单', C: '像收银小票的咖啡馆菜单', D: '手写黑板的咖啡馆菜单' }[opt]!;
  if (opt === 'C') return (
    <div className="spec-html mn mn-c" role="img" aria-label={lab}>
      <div className="mn-receipt">
        <div className="mn-c-h">雨巷咖啡<br /><small>RAINY LANE · NO.07</small></div>
        <div className="mn-dash" />
        {MENU.map(([n, p]) => <div key={n} className="mn-row"><span>{n}</span><span>{p}.00</span></div>)}
        <div className="mn-dash" />
        <div className="mn-row"><span>营业</span><span>08:00–18:00</span></div>
      </div>
    </div>
  );
  return (
    <div className={`spec-html mn mn-${opt.toLowerCase()}`} role="img" aria-label={lab}>
      <div className="mn-h">{opt === 'D' ? '今日菜单' : '雨巷咖啡'}</div>
      <div className="mn-sub">{opt === 'A' ? 'Café · Rainy Lane · Est. 2019' : opt === 'B' ? 'Rainy Lane Coffee' : '雨巷咖啡 ☕'}</div>
      <div className="mn-list">{MENU.map(([n, p]) => <div key={n} className="mn-row"><span>{n}</span>{opt === 'A' && <i />}<span>{p}</span></div>)}</div>
    </div>
  );
}

/** COMP-06: one article ("雨天的城市": headline, dek, body, one picture) set four believable ways. Only the layout changes. */
const SP_T = '雨天的城市';
const SP_DEK = '一个关于慢下来的下午';
const SP_P1 = '雨落下来的时候，城市会变慢。行人撑开伞，石板路泛着光，街角的面包店起了一层雾。我们在这样的下午出门，什么也不赶。';
const SP_P2 = '走过第三个路口，雨小了一点。有人站在屋檐下等，有人干脆把伞收起来，让雨落在肩上。城市在这时候最像它自己。';
const SP_CAP = '卡耶博特《巴黎街道，雨天》，1877';
export function Spread({ opt }: { opt: string }) {
  const lab = { A: '经典双栏杂志内页', B: '大图开篇的杂志内页', C: '单栏留白的杂志内页', D: '大标题不对称的杂志内页' }[opt]!;
  const img = <img src="art/ART-11-A.jpg" alt="" />;
  if (opt === 'A') return (
    <div className="spec-html sp sp-a" role="img" aria-label={lab}>
      <div className="sp-pg">
        <small>城市 · 第 12 期</small>
        <h3>{SP_T}</h3>
        <p className="sp-dek">{SP_DEK}</p>
        <div className="sp-cols"><p><b className="sp-drop">雨</b>{SP_P1.slice(1)}</p><p>{SP_P2}</p></div>
      </div>
      <div className="sp-pg">
        {img}<span className="sp-cap">{SP_CAP}</span>
        <div className="sp-cols"><p>{SP_P2}</p><p>{SP_P1}</p></div>
      </div>
    </div>
  );
  if (opt === 'B') return (
    <div className="spec-html sp sp-b" role="img" aria-label={lab}>
      <div className="sp-b-img">{img}</div>
      <div className="sp-b-body">
        <div className="sp-b-head"><h3>{SP_T}</h3><p className="sp-dek">{SP_DEK}</p></div>
        <div className="sp-cols three"><p>{SP_P1}</p><p>{SP_P2}</p><p>{SP_P1}</p></div>
      </div>
    </div>
  );
  if (opt === 'C') return (
    <div className="spec-html sp sp-c" role="img" aria-label={lab}>
      <div className="sp-c-col">
        <small>城市</small>
        <h3>{SP_T}</h3>
        <p className="sp-dek">{SP_DEK}</p>
        <p>{SP_P1}</p>
        <div className="sp-c-fig">{img}<span className="sp-cap">{SP_CAP}</span></div>
        <p>{SP_P2}</p>
      </div>
    </div>
  );
  return (
    <div className="spec-html sp sp-d" role="img" aria-label={lab}>
      <h3 className="sp-d-h">雨天<br />的<br />城市</h3>
      <div className="sp-d-img">{img}</div>
      <div className="sp-d-body"><p className="sp-dek">{SP_DEK}</p><p>{SP_P1}</p><p>{SP_P2}</p></div>
    </div>
  );
}
