import React from 'react';
import { PlaygroundValue } from '../engine/types';
import { S } from './shared';

const APPLE = 'M150 78c-14-14-52-16-62 18-10 36 12 82 40 86 10 2 16-4 22-4s12 6 22 4c28-4 50-50 40-86-10-34-48-32-62-18z';

// ───────── IMG-01 apple ─────────
export function Apple({ opt }: { opt: string }) {
  if (opt === 'A') return (
    <S label="苹果：写实、有光影的画面">
      <defs>
        <radialGradient id="ap-a" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#F07A5A" /><stop offset=".45" stopColor="#C0262B" /><stop offset="1" stopColor="#5E0E14" /></radialGradient>
        <linearGradient id="ap-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9D3C7" /><stop offset=".72" stopColor="#C9C1B2" /><stop offset=".72" stopColor="#A89E8D" /><stop offset="1" stopColor="#8E8473" /></linearGradient>
      </defs>
      <rect width="300" height="225" fill="url(#ap-bg)" />
      <ellipse cx="160" cy="184" rx="66" ry="10" fill="#000" opacity=".35" filter="url(#f-blur6)" />
      <path d={APPLE} fill="url(#ap-a)" />
      <ellipse cx="122" cy="104" rx="10" ry="16" fill="#fff" opacity=".35" filter="url(#f-blur2)" />
      <path d="M150 80c0-10 2-18 8-26" stroke="#4A3220" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect width="300" height="225" fill="#fff" opacity=".04" filter="url(#f-grain)" />
    </S>
  );
  if (opt === 'B') return (
    <S label="苹果：细线条与淡彩的科学图谱风格">
      <rect width="300" height="225" fill="#F6F1E4" />
      <path d={APPLE} fill="#D46A55" opacity=".55" filter="url(#f-rough)" />
      <path d={APPLE} fill="none" stroke="#3A2A20" strokeWidth=".9" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${112 + i * 9} ${100 + (i % 3) * 4}q4 30 2 64`} stroke="#8C2E24" strokeWidth=".5" fill="none" opacity=".6" />)}
      <path d="M150 80c0-10 2-18 8-26" stroke="#3A2A20" strokeWidth="1.4" fill="none" />
      <path d="M158 56c18-18 44-14 52-6-16 12-38 14-52 6z" fill="#7F9B5A" opacity=".7" stroke="#3A2A20" strokeWidth=".8" />
      <path d="M160 56q22-6 46-5" stroke="#3A2A20" strokeWidth=".5" fill="none" />
      <text x="150" y="214" textAnchor="middle" fontFamily="Gelasio, serif" fontStyle="italic" fontSize="9" fill="#3A2A20">Malus domestica</text>
    </S>
  );
  if (opt === 'C') return (
    <S label="苹果：粗犷的蜡笔涂画">
      <rect width="300" height="225" fill="#FBFAF4" />
      <g filter="url(#f-crayon)">
        {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${96 + (i % 2) * 6} ${92 + i * 4}l${104 - Math.abs(11 - i) * 3} ${(i % 3) - 1}`} stroke="#D33A2C" strokeWidth="6" strokeLinecap="round" />)}
        <path d={APPLE} fill="none" stroke="#9E1E18" strokeWidth="5" />
        <path d="M150 80c0-10 2-18 8-26" stroke="#5A3A1E" strokeWidth="6" fill="none" />
        <path d="M160 58c14-12 30-12 40-6-10 10-28 12-40 6z" fill="#4E9A3A" stroke="#2F6A24" strokeWidth="4" />
      </g>
    </S>
  );
  return (
    <S label="苹果：由圆形与几何块面构成的扁平图形">
      <rect width="300" height="225" fill="#EFEDE6" />
      <circle cx="128" cy="128" r="54" fill="#D63A2F" />
      <circle cx="172" cy="128" r="54" fill="#E8553F" />
      <rect x="74" y="128" width="152" height="54" fill="#EFEDE6" opacity="0" />
      <path d="M150 70 L150 104" stroke="#1D1D1D" strokeWidth="6" />
      <path d="M152 76 L196 54 L196 76 Z" fill="#3E8E5C" />
      <path d="M150 104 L150 182" stroke="#EFEDE6" strokeWidth="2" />
    </S>
  );
}

// ───────── IMG-02 vase lighting ─────────
const VASE = 'M138 60h24v14c0 6 22 20 22 52 0 32-14 48-34 48s-34-16-34-48c0-32 22-46 22-52z';
export function Vase({ opt }: { opt: string }) {
  const lab = { A: '白色花瓶：强烈直射阳光，硬朗长影', B: '白色花瓶：柔和漫射光，阴影很淡', C: '白色花瓶：胶片颗粒与暖色偏移', D: '白色花瓶：纯净的影棚白背景' }[opt]!;
  const bg = { A: '#E7D7B8', B: '#E3E1DC', C: '#D9C6A8', D: '#F7F7F5' }[opt]!;
  return (
    <S label={lab}>
      <defs>
        <linearGradient id={`v-${opt}`} x1="0" x2="1">
          {opt === 'A' ? (<><stop offset="0" stopColor="#FFFDF6" /><stop offset=".55" stopColor="#F2EADB" /><stop offset=".56" stopColor="#B9A98E" /><stop offset="1" stopColor="#8C7C64" /></>)
            : opt === 'B' ? (<><stop offset="0" stopColor="#FAFAF8" /><stop offset="1" stopColor="#D6D4CF" /></>)
              : opt === 'C' ? (<><stop offset="0" stopColor="#F6EBD6" /><stop offset="1" stopColor="#B49C7C" /></>)
                : (<><stop offset="0" stopColor="#FFFFFF" /><stop offset=".7" stopColor="#ECECEA" /><stop offset="1" stopColor="#D2D2D0" /></>)}
        </linearGradient>
      </defs>
      <rect width="300" height="225" fill={bg} />
      {opt !== 'D' && <rect y="168" width="300" height="57" fill="#000" opacity={opt === 'A' ? 0.12 : 0.06} />}
      {opt === 'A' && <path d="M184 172 L292 136 L300 160 L190 182 Z" fill="#5C4528" opacity=".55" />}
      {opt === 'A' && <path d="M0 0 L120 0 L60 225 L0 225 Z" fill="#fff" opacity=".18" />}
      {opt === 'B' && <ellipse cx="150" cy="176" rx="50" ry="7" fill="#000" opacity=".12" filter="url(#f-blur6)" />}
      {opt === 'D' && <ellipse cx="150" cy="176" rx="38" ry="4" fill="#000" opacity=".22" filter="url(#f-blur2)" />}
      {opt === 'C' && <ellipse cx="156" cy="176" rx="48" ry="7" fill="#3A2A18" opacity=".25" filter="url(#f-blur6)" />}
      <path d={VASE} fill={`url(#v-${opt})`} />
      <path d="M150 60 Q146 30 128 18 M152 60 Q160 34 176 26" stroke="#5E6B4A" strokeWidth="1.6" fill="none" />
      {opt === 'C' && <><rect width="300" height="225" fill="#F2B36B" opacity=".14" /><rect width="300" height="225" fill="#fff" filter="url(#f-grain)" opacity=".55" /><rect width="300" height="225" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="40" filter="url(#f-blur6)" /></>}
    </S>
  );
}

// ───────── IMG-03 coffee cup ─────────
export function Cup({ opt }: { opt: string }) {
  if (opt === 'A') return (
    <S label="咖啡杯：一笔连续的墨线">
      <rect width="300" height="225" fill="#FBFAF6" />
      <path d="M96 92 C100 160 116 178 150 178 C184 178 200 160 204 92 C170 86 130 86 96 92 C120 98 180 98 204 92 C214 88 238 96 236 118 C234 140 212 146 200 140 M110 186 C140 194 170 194 196 186 M140 74 C132 60 152 52 142 36 M164 74 C156 60 176 52 166 36" fill="none" stroke="#141414" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </S>
  );
  if (opt === 'B') return (
    <S label="咖啡杯：彩色铅笔的柔和笔触">
      <rect width="300" height="225" fill="#F8F4EA" />
      <g filter="url(#f-crayon)" opacity=".9">
        {Array.from({ length: 30 }, (_, i) => <line key={i} x1={100 + i * 3.4} y1={96 + (i % 4)} x2={96 + i * 3.4 + 10} y2={172 - Math.abs(15 - i) * 0.6} stroke={i % 3 ? '#6FA4B8' : '#4F7F96'} strokeWidth="1.6" />)}
        {Array.from({ length: 14 }, (_, i) => <line key={`b${i}`} x1={110 + i * 6} y1="94" x2={118 + i * 6} y2="100" stroke="#8B5A3C" strokeWidth="2" />)}
      </g>
      <path d="M96 92 C100 160 116 178 150 178 C184 178 200 160 204 92 M204 100 C230 96 236 136 202 140" fill="none" stroke="#3E5966" strokeWidth="1.3" opacity=".8" filter="url(#f-rough)" />
      <ellipse cx="150" cy="92" rx="54" ry="8" fill="none" stroke="#3E5966" strokeWidth="1.2" opacity=".8" />
      <path d="M140 74 C132 60 152 52 142 36" stroke="#B9A08A" strokeWidth="1.5" fill="none" filter="url(#f-crayon)" />
    </S>
  );
  if (opt === 'C') return (
    <S label="咖啡杯：几何色块构成的扁平图形">
      <rect width="300" height="225" fill="#F1EEE6" />
      <rect x="196" y="104" width="34" height="40" rx="17" fill="none" stroke="#2D5E7A" strokeWidth="10" />
      <path d="M96 90 H204 V150 Q204 178 176 178 H124 Q96 178 96 150 Z" fill="#2D5E7A" />
      <rect x="96" y="90" width="108" height="14" fill="#6B3E26" />
      <rect x="84" y="182" width="132" height="8" rx="4" fill="#E2A33A" />
      <circle cx="150" cy="134" r="14" fill="#F1EEE6" />
    </S>
  );
  return (
    <S label="咖啡杯：密集排线描绘的明暗">
      <rect width="300" height="225" fill="#F7F4EC" />
      <path d="M96 92 C100 160 116 178 150 178 C184 178 200 160 204 92 Z" fill="url(#p-hatch)" />
      <path d="M160 92 C162 160 170 174 182 176 C198 166 202 140 204 92 Z" fill="url(#p-cross)" />
      <path d="M96 92 C100 160 116 178 150 178 C184 178 200 160 204 92 M204 100 C230 96 236 136 202 140" fill="none" stroke="#151515" strokeWidth="1.4" />
      <ellipse cx="150" cy="92" rx="54" ry="8" fill="#F7F4EC" stroke="#151515" strokeWidth="1.2" />
      <ellipse cx="150" cy="93" rx="46" ry="5" fill="url(#p-cross)" />
      <path d="M80 188 Q150 200 220 188" stroke="#151515" strokeWidth="1" fill="none" />
    </S>
  );
}

// ───────── IMG-04 image placement ─────────
export function Placement({ opt }: { opt: string }) {
  const lab = { A: '一张大图占据大部分版面', B: '许多小图整齐排列', C: '以文字为主，几乎没有图', D: '图片相互叠压的拼贴' }[opt]!;
  const ph = (x: number, y: number, w: number, h: number, c: string, r = 0) => (
    <g transform={r ? `rotate(${r} ${x + w / 2} ${y + h / 2})` : undefined}><rect x={x} y={y} width={w} height={h} fill={c} /><path d={`M${x} ${y + h}l${w * 0.4} ${-h * 0.45} ${w * 0.25} ${h * 0.2} ${w * 0.35} ${-h * 0.35}V${y + h}z`} fill="#000" opacity=".15" /></g>
  );
  return (
    <S label={lab}>
      <rect width="300" height="225" fill="#FAF9F5" />
      {opt === 'A' && <>{ph(0, 0, 300, 160, '#9FA99B')}<rect x="18" y="172" width="120" height="10" fill="#151515" /><rect x="18" y="192" width="200" height="4" fill="#151515" opacity=".35" /></>}
      {opt === 'B' && [0, 1, 2, 3, 4].flatMap((c) => [0, 1, 2].map((r) => <g key={`${c}${r}`}>{ph(14 + c * 56, 14 + r * 68, 48, 48, ['#C8BFB2', '#AEB8B4', '#D3C1A8', '#B5B9C4'][(c + r) % 4])}<rect x={14 + c * 56} y={66 + r * 68} width="34" height="3" fill="#151515" opacity=".4" /></g>))}
      {opt === 'C' && <><rect x="24" y="24" width="170" height="16" fill="#151515" />{Array.from({ length: 13 }, (_, i) => <rect key={i} x="24" y={56 + i * 11} width={i % 5 === 4 ? 120 : 252} height="4" fill="#151515" opacity=".35" />)}{ph(236, 24, 40, 24, '#B9B1A4')}</>}
      {opt === 'D' && <>{ph(20, 18, 140, 100, '#B7A894', -5)}{ph(130, 50, 130, 90, '#9DAAA3', 6)}{ph(60, 116, 110, 86, '#C9B49C', 3)}<g transform="rotate(-8 230 180)"><rect x="190" y="150" width="90" height="50" fill="#E9D9A8" /><rect x="200" y="164" width="60" height="4" fill="#151515" opacity=".5" /></g></>}
    </S>
  );
}

// ───────── IMG-05 orange ─────────
export function Orange({ opt }: { opt: string }) {
  if (opt === 'A') return (
    <S label="橙子：写实的光影与表皮质感">
      <defs><radialGradient id="or-a" cx="38%" cy="34%" r="72%"><stop offset="0" stopColor="#FFC472" /><stop offset=".5" stopColor="#F08A1C" /><stop offset="1" stopColor="#8A3F06" /></radialGradient></defs>
      <rect width="300" height="225" fill="#D8D2C6" /><rect y="160" width="300" height="65" fill="#BDB4A4" />
      <ellipse cx="160" cy="178" rx="58" ry="9" fill="#000" opacity=".35" filter="url(#f-blur6)" />
      <circle cx="150" cy="118" r="58" fill="url(#or-a)" />
      <circle cx="150" cy="118" r="58" fill="#fff" opacity=".18" filter="url(#f-grain)" />
      <ellipse cx="128" cy="96" rx="12" ry="8" fill="#fff" opacity=".4" filter="url(#f-blur2)" />
      <circle cx="152" cy="62" r="3" fill="#5E6B2E" />
    </S>
  );
  if (opt === 'B') return (
    <S label="橙子：厚涂的水粉笔触，形状略带变形">
      <rect width="300" height="225" fill="#F1E9DA" />
      <g filter="url(#f-paint)">
        <circle cx="150" cy="118" r="58" fill="#EE8A2A" />
        <path d="M110 92a50 50 0 0 1 60-24" stroke="#FFC46E" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M120 162a58 58 0 0 0 80-30" stroke="#C25A12" strokeWidth="16" fill="none" strokeLinecap="round" />
        <path d="M152 60c10-14 30-16 40-10-8 12-28 16-40 10z" fill="#4E7A3A" />
      </g>
    </S>
  );
  return (
    <S label="橙子：一个圆被切开，露出放射状的图形">
      <rect width="300" height="225" fill="#1F1F1F" />
      <circle cx="150" cy="112" r="64" fill="#F08A1C" />
      <circle cx="150" cy="112" r="52" fill="#FBD38D" />
      {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <line key={i} x1="150" y1="112" x2={150 + Math.cos(a) * 52} y2={112 + Math.sin(a) * 52} stroke="#F08A1C" strokeWidth="3" />; })}
      <rect x="150" y="40" width="80" height="150" fill="#1F1F1F" opacity=".0" />
      <circle cx="150" cy="112" r="8" fill="#F08A1C" />
    </S>
  );
}

// ───────── FORM ─────────
export function Shape({ opt }: { opt: string }) {
  const lab = { A: '直角方形', B: '圆角方形', C: '柔软的有机曲线形', D: '不规则的尖角星形' }[opt]!;
  const fill = '#2B2B2B';
  return (
    <S label={lab}>
      <rect width="300" height="225" fill="#F2F1EC" />
      {opt === 'A' && <rect x="90" y="52" width="120" height="120" fill={fill} />}
      {opt === 'B' && <rect x="90" y="52" width="120" height="120" rx="30" fill={fill} />}
      {opt === 'C' && <path d="M150 48c40-6 72 26 66 62-6 40-40 70-78 62-38-8-60-36-54-70 6-30 28-50 66-54z" fill={fill} />}
      {opt === 'D' && <path d="M150 40 L166 92 L226 70 L184 116 L230 168 L164 146 L140 192 L128 140 L72 160 L110 112 L70 66 L130 84 Z" fill={fill} />}
    </S>
  );
}

export function Material({ opt }: { opt: string }) {
  const lab = { A: '拉丝金属表面', B: '手工纸表面', C: '磨砂玻璃表面', D: '橡木木纹', E: '哑光塑料', F: '素烧陶土' }[opt]!;
  return (
    <S label={lab}>
      {opt === 'A' && <><rect width="300" height="225" filter="url(#f-brushed)" /><rect width="300" height="225" fill="url(#mt-sheen)" /><defs><linearGradient id="mt-sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".35" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".2" /></linearGradient></defs></>}
      {opt === 'B' && <><rect width="300" height="225" fill="#EDE6D6" /><rect width="300" height="225" filter="url(#f-paper)" /></>}
      {opt === 'C' && <><rect width="300" height="225" fill="#2E5D6E" /><circle cx="90" cy="80" r="50" fill="#E9B44C" /><rect x="150" y="110" width="120" height="80" fill="#D2553A" /><rect x="20" y="20" width="260" height="185" rx="12" fill="#E8EEF0" opacity=".55" /><rect x="20" y="20" width="260" height="185" rx="12" fill="#fff" opacity=".2" filter="url(#f-grain)" /><rect x="20" y="20" width="260" height="185" rx="12" fill="none" stroke="#fff" strokeOpacity=".6" /></>}
      {opt === 'D' && <rect width="300" height="225" filter="url(#f-wood)" />}
      {opt === 'E' && <><rect width="300" height="225" filter="url(#f-plastic)" /><rect width="300" height="225" fill="url(#mt-p)" /><defs><linearGradient id="mt-p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".12" /><stop offset="1" stopColor="#000" stopOpacity=".08" /></linearGradient></defs></>}
      {opt === 'F' && <rect width="300" height="225" filter="url(#f-clay)" />}
    </S>
  );
}

export function Texture({ v }: { v: PlaygroundValue }) {
  const t = Number(v['material.texture_intensity']);
  return (
    <S label={`表面肌理强度 ${t}/100`}>
      <rect width="300" height="225" fill="#D9D1C3" />
      <rect x="40" y="36" width="220" height="153" fill="#2F4A5C" />
      <circle cx="210" cy="84" r="28" fill="#E3B04B" />
      <rect width="300" height="225" filter="url(#f-noise)" opacity={(t / 100) * 0.9} />
    </S>
  );
}

export function Ornament({ opt }: { opt: string }) {
  const lab = { A: '标签：只有文字与细框', B: '标签：转角加了少量装饰', C: '标签：边框布满装饰纹样' }[opt]!;
  return (
    <S label={lab}>
      <rect width="300" height="225" fill="#F4F0E6" />
      <rect x="50" y="40" width="200" height="145" fill="none" stroke="#2A2A2A" strokeWidth={opt === 'A' ? 1 : 1.2} />
      {opt !== 'A' && [[50, 40, 1, 1], [250, 40, -1, 1], [50, 185, 1, -1], [250, 185, -1, -1]].map(([x, y, sx, sy], i) => (
        <path key={i} d={`M${x} ${y + sy * 22} q${sx * 2} ${-sy * 20} ${sx * 22} ${-sy * 22}`} fill="none" stroke="#2A2A2A" strokeWidth="1" transform="" />
      ))}
      {opt === 'B' && <><circle cx="150" cy="70" r="3" fill="#2A2A2A" /><line x1="120" y1="70" x2="142" y2="70" stroke="#2A2A2A" /><line x1="158" y1="70" x2="180" y2="70" stroke="#2A2A2A" /></>}
      {opt === 'C' && <>
        <rect x="58" y="48" width="184" height="129" fill="none" stroke="#2A2A2A" strokeWidth=".7" />
        {Array.from({ length: 18 }, (_, i) => <g key={i}><path d={`M${62 + i * 10.2} 48q5-8 10 0`} fill="none" stroke="#8A3B2A" /><path d={`M${62 + i * 10.2} 177q5 8 10 0`} fill="none" stroke="#8A3B2A" /></g>)}
        {Array.from({ length: 12 }, (_, i) => <g key={`s${i}`}><circle cx="54" cy={52 + i * 11} r="2" fill="#B08A3A" /><circle cx="246" cy={52 + i * 11} r="2" fill="#B08A3A" /></g>)}
        <path d="M110 70 q20-16 40 0 q20 16 40 0" fill="none" stroke="#8A3B2A" />
        <path d="M110 156 q20 16 40 0 q20-16 40 0" fill="none" stroke="#8A3B2A" />
      </>}
      <text x="150" y="118" textAnchor="middle" fontFamily="Gelasio, 'Noto Serif SC', serif" fontSize="20" fill="#1E1E1E">茶</text>
      <text x="150" y="138" textAnchor="middle" fontFamily="Gelasio, serif" fontSize="8" letterSpacing="2" fill="#1E1E1E">TEA · No. 7</text>
    </S>
  );
}
