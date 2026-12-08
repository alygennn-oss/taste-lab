import React from 'react';
import { QMAP, PlaygroundValue } from '../engine/types';
import { S, Bars, Img } from './shared';

const hexes = (qid: string, opt: string) => QMAP[qid].options.find((o) => o.id === opt)!.visual.split(' ');

// ───────── COLOR ─────────
/** COLOR-01: identical composition; only OKLCH chroma changes (lightness & hue fixed). */
export function Chroma({ opt }: { opt: string }) {
  const c = { A: 0.035, B: 0.09, C: 0.17 }[opt]!;
  const col = (l: number, h: number) => `oklch(${l} ${c} ${h})`;
  return (
    <S label={`同一组形状，彩度 ${c}`}>
      <rect width="300" height="225" fill="oklch(0.96 0.01 90)" />
      <rect x="28" y="30" width="110" height="165" fill={col(0.62, 255)} />
      <circle cx="200" cy="80" r="48" fill={col(0.72, 45)} />
      <rect x="150" y="140" width="122" height="55" fill={col(0.68, 150)} />
      <circle cx="83" cy="112" r="26" fill={col(0.85, 95)} />
    </S>
  );
}

/** COLOR-02: the same small shop page, coloured four ways (lightest → background, darkest → text). */
export function Palette({ opt }: { opt: string }) {
  const lum = (h: string) => { const n = parseInt(h.slice(1), 16); return (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255; };
  const sorted = [...hexes('COLOR-02', opt)].sort((x, y) => lum(y) - lum(x));
  const deepen = (h: string, k: number) => '#' + [16, 8, 0].map((sh) => Math.round(((parseInt(h.slice(1), 16) >> sh) & 255) * k).toString(16).padStart(2, '0')).join('');
  if (lum(sorted[3]) > 0.35) sorted[3] = deepen(sorted[3], 0.45 / lum(sorted[3]));
  return (
    <div className="spec-html pal-page" role="img" aria-label="同一个家具店页面的一种配色" style={{ background: sorted[0], color: sorted[3] }}>
      <div className="pal-nav"><b>木与椅</b><span>新品　家具　关于</span></div>
      <div className="pal-hero" style={{ background: sorted[1] }}>
        <img src="art/DES-01-C.jpg" alt="" style={{ mixBlendMode: 'multiply' }} />
      </div>
      <div className="pal-row">
        <div>
          <div className="pal-title">Y 椅 · 橡木</div>
          <div className="pal-sub" style={{ color: sorted[2] }}>手工编织纸绳座面</div>
        </div>
        <span className="pal-btn" style={{ background: sorted[3], color: sorted[0] }}>加入</span>
      </div>
    </div>
  );
}

export function Contrast({ opt }: { opt: string }) {
  const [bg, fg] = hexes('COLOR-03', opt);
  return (
    <S label={`浅底 ${bg} 上的装饰色 ${fg}`}>
      <rect width="300" height="225" fill={bg} />
      <path d="M0 225 A160 160 0 0 1 160 65 L160 225 Z" fill={fg} />
      <circle cx="226" cy="74" r="30" fill="none" stroke={fg} strokeWidth="8" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x="188" y={130 + i * 16} width={88 - i * 14} height="7" fill={fg} />)}
    </S>
  );
}

export function Harmony({ opt }: { opt: string }) {
  const h = hexes('COLOR-04', opt);
  return (
    <S label={`配色：${h.join(' ')}`}>
      <rect width="300" height="225" fill={h[0]} />
      <rect x="24" y="24" width="120" height="177" fill={h[1]} />
      <circle cx="210" cy="82" r="50" fill={h[2]} />
      <rect x="160" y="150" width="116" height="51" fill={h[3]} />
      <rect x="44" y="160" width="80" height="22" fill={h[3]} />
    </S>
  );
}

export function Surface({ opt }: { opt: string }) {
  const bg = hexes('COLOR-06', opt)[0];
  const dark = opt === 'C';
  const ink = dark ? '#ECECEC' : '#1C1C1C';
  return (
    <S label={`界面底色 ${bg}`}>
      <rect width="300" height="225" fill={bg} />
      <rect x="0" y="0" width="300" height="30" fill={ink} opacity=".06" />
      <circle cx="18" cy="15" r="4" fill={ink} opacity=".3" />
      <rect x="24" y="52" width="140" height="12" rx="2" fill={ink} opacity=".85" />
      <Bars x={24} y={78} w={200} n={3} c={ink} o={0.4} />
      {[0, 1, 2].map((i) => <g key={i}><rect x={24 + i * 88} y="122" width="76" height="72" rx="3" fill="none" stroke={ink} strokeOpacity=".25" /><Bars x={32 + i * 88} y={164} w={58} n={2} c={ink} o={0.35} /></g>)}
    </S>
  );
}

/** COLOR-05 playground: accent area tied to slider value (share of total area). */
export function AccentPoster({ v }: { v: PlaygroundValue }) {
  const color = String(v['color.accent_color']);
  const pct = Number(v['color.accent_ratio_percent']);
  const area = 300 * 225 * (pct / 100);
  const w = area / 225;
  return (
    <S label={`强调色 ${color} 占画面约 ${pct}%`}>
      <rect width="300" height="225" fill="#F3F2EE" />
      <rect x={300 - w} y="0" width={w} height="225" fill={color} />
      <text x="22" y="62" fontFamily="Gelasio, 'Noto Serif SC', serif" fontSize="30" fill="#151515">夏日</text>
      <text x="22" y="92" fontFamily="Gelasio, 'Noto Serif SC', serif" fontSize="30" fill="#151515">展览</text>
      <Bars x={22} y={130} w={120} n={4} />
      <rect x="22" y="186" width="70" height="4" fill="#151515" />
    </S>
  );
}

// ───────── LAYOUT ─────────
export function Composition({ opt }: { opt: string }) {
  const off = opt === 'B';
  return (
    <S label={off ? '构图：元素偏移、不对称平衡' : '构图：元素居中、对称'}>
      <rect width="300" height="225" fill="#F4F3EF" />
      {off ? (<>
        <circle cx="205" cy="92" r="52" fill="#2B3A55" />
        <rect x="28" y="150" width="120" height="10" fill="#151515" />
        <Bars x={28} y={170} w={110} n={2} />
      </>) : (<>
        <circle cx="150" cy="88" r="52" fill="#2B3A55" />
        <rect x="90" y="156" width="120" height="10" fill="#151515" />
        <Bars x={100} y={176} w={100} n={2} last={1} />
      </>)}
    </S>
  );
}

export function WhitespacePage({ v }: { v: PlaygroundValue }) {
  const ws = Number(v['layout.whitespace_preference']);
  const pad = 6 + (ws / 100) * 44;
  const gap = 3 + (ws / 100) * 16;
  const innerW = 300 - pad * 2;
  const colW = (innerW - gap * 2) / 3;
  const headH = 12;
  return (
    <S label={`留白程度 ${ws}/100`}>
      <rect width="300" height="225" fill="#FBFAF7" />
      <rect x={pad} y={pad} width={innerW * 0.6} height={headH} fill="#151515" />
      <Bars x={pad} y={pad + headH + gap} w={innerW * 0.8} n={2} gap={7} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Img x={pad + i * (colW + gap)} y={pad + headH + gap * 2 + 16} w={colW} h={Math.max(20, 225 - pad * 2 - headH - gap * 3 - 40)} c={['#B9C2BC', '#C9B8A6', '#A8B3C4'][i]} />
          <Bars x={pad + i * (colW + gap)} y={225 - pad - 10} w={colW} n={2} gap={6} h={3} />
        </g>
      ))}
    </S>
  );
}

export function InfoStyle({ opt }: { opt: string }) {
  const lab = { A: '方格网格：大小一致的格子整齐排列', B: '杂志式：大图配多栏文字', C: '拼贴式：图片与纸片错落叠放', D: '单栏：一列文字自上而下' }[opt]!;
  return (
    <S label={lab}>
      <rect width="300" height="225" fill="#FAF9F6" />
      {opt === 'A' && [0, 1, 2, 3].flatMap((c) => [0, 1].map((r) => <g key={`${c}${r}`}><rect x={18 + c * 68} y={20 + r * 98} width="60" height="60" fill={['#CFC8BA', '#B8C4C1', '#D9C9B4', '#C2C6CF'][(c + r) % 4]} /><Bars x={18 + c * 68} y={86 + r * 98} w={50} n={2} gap={6} h={3} /></g>))}
      {opt === 'B' && (<><Img x={18} y={20} w={160} h={120} c="#B7AFA3" /><rect x={192} y={22} width={90} height={14} fill="#151515" /><Bars x={192} y={48} w={90} n={9} gap={9} h={3} /><Bars x={18} y={156} w={75} n={6} gap={8} h={3} /><Bars x={103} y={156} w={75} n={6} gap={8} h={3} /></>)}
      {opt === 'C' && (<><g transform="rotate(-6 80 80)"><Img x={30} y={30} w={100} h={80} c="#C6B39E" /></g><g transform="rotate(5 200 70)"><rect x={160} y={28} width={110} height={70} fill="#F0E2B6" /><Bars x={170} y={44} w={86} n={4} gap={10} h={3} /></g><g transform="rotate(3 120 160)"><Img x={70} y={120} w={90} h={80} c="#A9B7B0" /></g><g transform="rotate(-8 230 170)"><rect x={185} y={130} width={80} height={60} fill="#D8603E" /></g></>)}
      {opt === 'D' && (<><rect x={90} y={20} width={120} height={14} fill="#151515" /><Bars x={90} y={48} w={120} n={16} gap={10} h={3} last={0.5} /></>)}
    </S>
  );
}

export function Hierarchy({ opt }: { opt: string }) {
  const strong = opt === 'A';
  return (
    <S label={strong ? '层级：特大标题配小副标题' : '层级：标题与副标题大小差距适中'}>
      <rect width="300" height="225" fill="#F7F6F2" />
      <text x="24" y={strong ? 92 : 70} fontFamily="Gelasio, 'Noto Serif SC', serif" fontSize={strong ? 62 : 32} fill="#151515">日常</text>
      <text x="24" y={strong ? 122 : 102} fontFamily="Arimo, 'Noto Sans SC', sans-serif" fontSize={strong ? 11 : 20} fill="#151515" opacity=".75">普通事物的再思考</text>
      <Bars x={24} y={strong ? 150 : 132} w={220} n={4} />
    </S>
  );
}

export function Grid({ opt }: { opt: string }) {
  const lab = { A: '所有元素严格对齐网格', B: '大体对齐网格，偶尔打破', C: '元素自由散布' }[opt]!;
  const blocks = {
    A: [[18, 18, 128, 90], [154, 18, 128, 42], [154, 66, 128, 42], [18, 116, 60, 90], [86, 116, 60, 90], [154, 116, 128, 90]],
    B: [[18, 18, 150, 100], [176, 30, 106, 60], [176, 98, 106, 30], [18, 126, 90, 80], [118, 140, 164, 66]],
    C: [[30, 14, 120, 80], [180, 40, 90, 50], [110, 104, 100, 70], [20, 140, 70, 60], [220, 130, 66, 84]],
  }[opt]!;
  const rot = opt === 'C' ? [-4, 6, -2, 8, -7] : [];
  return (
    <S label={lab}>
      <rect width="300" height="225" fill="#F7F6F2" />
      {opt !== 'C' && [0, 1, 2, 3].map((i) => <line key={i} x1={18 + i * 88} y1="0" x2={18 + i * 88} y2="225" stroke="#E0412B" strokeOpacity=".18" />)}
      {blocks.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill={i % 2 ? '#1D1D1D' : '#B9B3A7'} opacity={i % 2 ? 0.85 : 1} transform={rot[i] ? `rotate(${rot[i]} ${x + w / 2} ${y + h / 2})` : undefined} />)}
    </S>
  );
}

// ───────── TYPE (HTML specimens, open metric-compatible fonts) ─────────
export const FONT = {
  serif: "Gelasio, 'Noto Serif SC', serif",
  sans: "Arimo, 'Noto Sans SC', sans-serif",
  mono: "Cousine, 'Noto Sans SC', monospace",
  hand: "Caveat, 'Ma Shan Zheng', cursive",
};

export function DisplayType({ opt }: { opt: string }) {
  const f = { A: FONT.serif, B: FONT.sans, C: FONT.mono, D: FONT.hand }[opt]!;
  return (
    <div className="spec-html type-spec" role="img" aria-label="标题字体样本">
      <div style={{ fontFamily: f, fontSize: 'clamp(22px,3.4vw,38px)', lineHeight: 1.05 }}>The Garden</div>
      <div style={{ fontFamily: f, fontSize: 'clamp(16px,2.4vw,26px)', lineHeight: 1.25, marginTop: 8 }}>花园里的一年</div>
    </div>
  );
}

/** TYPE-02: the same magazine page set four ways. The CJK serif is bundled (subset), so serif vs sans reads the same on every device. */
const PAIR_SERIF = "Georgia, 'TL Serif SC', serif";
const PAIR_SANS = "'Helvetica Neue', Arial, 'PingFang SC', 'Noto Sans SC', sans-serif";
const PAIR_MONO = "'SF Mono', Menlo, Consolas, 'Courier New', 'PingFang SC', monospace";
export function Pairing({ opt }: { opt: string }) {
  const [h, b] = ({ A: [PAIR_SERIF, PAIR_SANS], B: [PAIR_SANS, PAIR_SANS], C: [PAIR_SERIF, PAIR_SERIF], D: [PAIR_SANS, PAIR_MONO] } as Record<string, string[]>)[opt]!;
  const mono = b === PAIR_MONO;
  return (
    <div className="spec-html pair-page" role="img" aria-label="同一页杂志内容的一种字体搭配">
      <div className="pair-kicker" style={{ fontFamily: b }}>第三期 · 城市散步</div>
      <div className="pair-head" style={{ fontFamily: h, fontWeight: 700, letterSpacing: h === PAIR_SANS ? '-0.01em' : '0.02em' }}>慢下来的城市</div>
      <p className="pair-body" style={{ fontFamily: b, fontSize: mono ? 12 : 13, letterSpacing: mono ? '0.02em' : 0 }}>清晨六点，街道还没醒来，面包店的灯先亮了。我们沿着河走了一个上午，记下这座城市最安静的样子。</p>
      <div className="pair-by" style={{ fontFamily: b }}>文／林青　摄影／编辑部</div>
    </div>
  );
}

export function Weight({ opt }: { opt: string }) {
  const w = { A: 300, B: 500, C: 900 }[opt]!;
  return (
    <div className="spec-html type-spec" role="img" aria-label="标题字重样本">
      <div style={{ fontFamily: "'Noto Sans SC', sans-serif", fontWeight: w, fontSize: 'clamp(28px,6vw,46px)', lineHeight: 1.1 }}>安静的力量</div>
      <div style={{ fontFamily: "'Noto Sans SC', sans-serif", fontWeight: w, fontSize: 'clamp(18px,3vw,24px)', marginTop: 6 }}>Quiet Power</div>
    </div>
  );
}

export function Expressive({ opt }: { opt: string }) {
  if (opt === 'A') return (
    <div className="spec-html type-spec" role="img" aria-label="规整对齐的标题与正文">
      <div style={{ fontFamily: FONT.sans, fontWeight: 700, fontSize: 24 }}>声音与城市</div>
      <p style={{ fontFamily: FONT.sans, fontSize: 13, lineHeight: 1.6, margin: '8px 0 0' }}>一场关于街头声音的展览，记录城市一天的节奏。</p>
    </div>
  );
  return (
    <div className="spec-html type-spec expressive" role="img" aria-label="超大、混排、相互叠压的文字">
      <span style={{ fontFamily: FONT.serif, fontSize: 64, lineHeight: 0.8 }}>声</span>
      <span style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 40, lineHeight: 0.8, marginLeft: -10, color: '#E0412B' }}>音</span>
      <span style={{ fontFamily: FONT.mono, fontSize: 12, display: 'block', marginTop: 2, letterSpacing: 3 }}>SOUND / CITY / 城市</span>
      <span style={{ fontFamily: FONT.serif, fontStyle: 'italic', fontSize: 44, lineHeight: 0.9, display: 'block', textAlign: 'right' }}>&amp;城市</span>
    </div>
  );
}

export function Reading({ v }: { v: PlaygroundValue }) {
  const f = v['typography.body_font'] === 'Georgia' ? FONT.serif : FONT.sans;
  return (
    <div className="spec-html reading" role="img" aria-label="阅读样本段落">
      <p style={{ fontFamily: f, fontSize: Number(v['typography.font_size_px']), lineHeight: Number(v['typography.line_height']), margin: 0 }}>
        搬进新家的第一个周末，我什么也没做，只是看光怎样在一天里慢慢移动。早上它落在书架上，午后爬到沙发的扶手，傍晚时缩成墙角一小块橘色。我忽然明白，一个房间真正的样子，是由光决定的。
        <br /><br />
        The first weekend in the new flat, I did nothing but watch the light move. By evening it had shrunk to a small orange square in the corner.
      </p>
    </div>
  );
}
