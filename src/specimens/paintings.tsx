/**
 * Original style specimens for the art / design-reference questions.
 * Each is an original composition that carries the stylistic qualities tagged in the question bank.
 * None reproduces a specific artwork or product; results name representative works separately.
 */
import React from 'react';
import { S } from './shared';

/** deterministic pseudo-random */
function rng(seed: number) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const pick = <T,>(r: () => number, a: T[]) => a[Math.floor(r() * a.length)];

// ═════════ ART-01 landscape ═════════
function L_atmos() {
  const r = rng(11);
  return (
    <S label="风景：水面与睡莲，柔和的笔触与模糊边界">
      <rect width="300" height="225" fill="#7F9BB5" />
      <g filter="url(#f-blur2)">
        {Array.from({ length: 260 }, (_, i) => <ellipse key={i} cx={r() * 300} cy={r() * 225} rx={6 + r() * 14} ry={2 + r() * 4} fill={pick(r, ['#5E7FA3', '#8FB0C4', '#9C8FB8', '#6E9A8A', '#B9C9D6', '#4F6B8F'])} opacity={0.55} />)}
      </g>
      <g filter="url(#f-blur2)">
        {Array.from({ length: 22 }, (_, i) => { const x = r() * 300, y = 60 + r() * 160; return <g key={i}><ellipse cx={x} cy={y} rx={16 + r() * 10} ry={5 + r() * 3} fill={pick(r, ['#4E7A55', '#6A9466', '#3F6649'])} opacity=".85" />{r() > 0.5 && <ellipse cx={x + 3} cy={y - 3} rx="4" ry="3" fill={pick(r, ['#F2B8C6', '#F7E4EA', '#E98FA6'])} />}</g>; })}
      </g>
    </S>
  );
}
function L_flat() {
  return (
    <S label="风景：一座红褐色的山，平涂色块和清晰轮廓，天上成排的白云">
      <defs><linearGradient id="lf-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1F3F7A" /><stop offset=".55" stopColor="#5F8FC2" /><stop offset="1" stopColor="#CFE0EA" /></linearGradient></defs>
      <rect width="300" height="225" fill="url(#lf-sky)" />
      {[0, 1, 2].map((row) => Array.from({ length: 6 }, (_, i) => <path key={`${row}${i}`} d={`M${10 + i * 52 + row * 18} ${30 + row * 18} q8 -8 16 0 q8 -8 16 0 q6 6 -2 8 h-28 q-8 -2 -2 -8z`} fill="#F4F1E6" stroke="#2A2A2A" strokeWidth=".8" />))}
      <path d="M20 225 L140 70 Q150 62 160 70 L280 225 Z" fill="#A8432C" stroke="#2A1A12" strokeWidth="1.6" />
      <path d="M132 82 L140 70 Q150 62 160 70 L168 82 L158 88 L150 80 L142 90 Z" fill="#F4F1E6" stroke="#2A1A12" strokeWidth="1" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${108 + i * 9} ${118 + (i % 3) * 6} l4 14`} stroke="#6E2A1C" strokeWidth="1.4" />)}
      <path d="M0 225 L0 196 Q60 182 110 200 Q160 186 210 202 Q260 188 300 198 L300 225 Z" fill="#2F5B3A" stroke="#14281A" strokeWidth="1.4" />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={4 + i * 7.5} cy={208 + (i % 2) * 6} r="2" fill="#173822" />)}
    </S>
  );
}
function L_sublime() {
  return (
    <S label="风景：一个小小的背影站在岩石顶端，俯瞰翻涌的雾海和远山，光线戏剧化">
      <defs>
        <linearGradient id="ls-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3C4A5E" /><stop offset=".5" stopColor="#B9B4A8" /><stop offset="1" stopColor="#E6DCC8" /></linearGradient>
      </defs>
      <rect width="300" height="225" fill="url(#ls-sky)" />
      <path d="M0 120 L40 96 L70 110 L110 80 L150 104 L190 86 L240 108 L300 92 L300 140 L0 140Z" fill="#6E7480" opacity=".7" />
      <g filter="url(#f-blur6)">
        {[118, 134, 150, 168].map((y, i) => <path key={i} d={`M-20 ${y} Q40 ${y - 14} 90 ${y} T200 ${y} T320 ${y} V${y + 30} H-20Z`} fill="#F2EEE6" opacity={0.75 - i * 0.08} />)}
      </g>
      <path d="M120 225 L150 168 L170 172 L190 156 L206 162 L230 150 L260 175 L300 170 L300 225Z" fill="#1E1C1A" />
      <path d="M196 157 l2 -18 q2 -6 6 -6 q4 0 5 6 l2 18 z" fill="#141210" />
      <circle cx="204" cy="128" r="5" fill="#141210" />
      <path d="M200 140 l-8 10 M208 140 l8 8" stroke="#141210" strokeWidth="2" />
    </S>
  );
}
function L_geom() {
  const facets = [
    ['M60 140 L110 70 L130 110Z', '#8A7FA6'], ['M110 70 L150 50 L170 100 L130 110Z', '#A79BC0'], ['M150 50 L210 80 L170 100Z', '#7B88B0'],
    ['M210 80 L260 140 L170 100Z', '#9AA6C8'], ['M60 140 L130 110 L170 100 L260 140Z', '#6E7FA0'],
  ];
  const fields = [
    ['M0 140 H90 L70 180 H0Z', '#C9A24A'], ['M90 140 H190 L180 176 L70 180Z', '#7F9A55'], ['M190 140 H300 V170 L180 176Z', '#D08A4A'],
    ['M0 180 H70 L60 225 H0Z', '#5E7E48'], ['M70 180 L180 176 L190 225 H60Z', '#D9B56A'], ['M180 176 L300 170 V225 H190Z', '#8FA368'],
  ];
  return (
    <S label="风景：山与田野被分解成块面，色块像拼起来的几何面">
      <rect width="300" height="225" fill="#BFD0DB" />
      {[[0, 0, 300, 40, '#AFC4D3'], [0, 40, 300, 30, '#C9D7DE']].map(([x, y, w, h, c], i) => <rect key={i} x={x as number} y={y as number} width={w as number} height={h as number} fill={c as string} />)}
      {[...facets, ...fields].map(([d, c], i) => <path key={i} d={d} fill={c} stroke="#3F3A33" strokeWidth=".6" strokeOpacity=".4" />)}
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${20 + i * 60} 200 l8 -26 l8 26z`} fill="#3F5E3A" />)}
    </S>
  );
}

// ═════════ ART-02 portrait ═════════
function P_quiet() {
  return (
    <S label="肖像：深色背景前一位女子侧身回望，柔和的光落在脸上">
      <defs><radialGradient id="pq-face" cx="40%" cy="40%" r="70%"><stop offset="0" stopColor="#F3D9BE" /><stop offset=".7" stopColor="#C99A78" /><stop offset="1" stopColor="#6B4A36" /></radialGradient></defs>
      <rect width="300" height="225" fill="#161412" />
      <path d="M100 225 Q110 170 150 160 Q200 168 214 225Z" fill="#6E5A3E" />
      <path d="M150 160 Q165 165 172 182" stroke="#E3C38A" strokeWidth="4" fill="none" opacity=".5" />
      <ellipse cx="152" cy="112" rx="34" ry="42" fill="url(#pq-face)" />
      <path d="M116 100 Q124 60 156 62 Q190 66 190 104 Q176 84 150 84 Q128 86 116 100Z" fill="#5A3A2A" />
      <ellipse cx="140" cy="110" rx="3" ry="2" fill="#2A1A10" /><ellipse cx="164" cy="110" rx="3" ry="2" fill="#2A1A10" />
    </S>
  );
}
function P_fauve() {
  return (
    <S label="肖像：脸和背景用了大胆、不写实的绿、橙、紫色块，笔触粗放">
      <rect width="300" height="225" fill="#E07A3A" />
      <g filter="url(#f-paint)">
        <rect x="0" y="0" width="120" height="225" fill="#6FAE7A" />
        <rect x="200" y="0" width="100" height="120" fill="#B05AA8" />
        <path d="M70 225 Q90 160 150 150 Q214 160 230 225Z" fill="#2F57A8" />
        <ellipse cx="150" cy="112" rx="38" ry="46" fill="#F0B27A" />
        <path d="M150 70 Q132 110 150 156" stroke="#5FB38A" strokeWidth="12" fill="none" />
        <ellipse cx="170" cy="112" rx="14" ry="18" fill="#E8D35A" opacity=".8" />
        <path d="M86 72 Q150 20 222 70 Q200 56 150 60 Q100 56 86 72Z" fill="#C2373A" />
        <path d="M76 70 Q150 44 228 68 L222 80 Q150 60 82 82Z" fill="#7A3FA0" />
      </g>
      <path d="M132 108 h12 M158 108 h12" stroke="#1F1F1F" strokeWidth="3" />
      <path d="M140 136 q10 5 20 0" stroke="#B23A2A" strokeWidth="4" fill="none" />
    </S>
  );
}
function P_gilded() {
  const r = rng(5);
  return (
    <S label="肖像：人物几乎被金色装饰图案包围，满是螺旋形与眼睛形纹样">
      <rect width="300" height="225" fill="#B8913A" />
      {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={r() * 300} cy={r() * 225} r={4 + r() * 6} fill="none" stroke="#6E5320" strokeWidth="1.4" />)}
      {Array.from({ length: 28 }, (_, i) => { const x = r() * 300, y = r() * 225; return <g key={`e${i}`}><path d={`M${x - 8} ${y} q8 -7 16 0 q-8 7 -16 0z`} fill="#F1E3B0" stroke="#4A3714" strokeWidth=".8" /><circle cx={x} cy={y} r="2.4" fill="#2C2210" /></g>; })}
      <path d="M100 225 Q104 150 150 140 Q196 150 200 225Z" fill="#D9B54E" stroke="#5A4418" strokeWidth="1.5" />
      {Array.from({ length: 16 }, (_, i) => <rect key={`s${i}`} x={110 + (i % 4) * 20} y={160 + Math.floor(i / 4) * 16} width="10" height="10" fill={['#E9D88F', '#8A6A24', '#F3EBCB', '#3E5C4A'][i % 4]} transform={`rotate(45 ${115 + (i % 4) * 20} ${165 + Math.floor(i / 4) * 16})`} />)}
      <ellipse cx="150" cy="104" rx="26" ry="32" fill="#EFD9C2" />
      <path d="M122 96 Q130 64 150 66 Q172 64 178 96 Q170 80 150 80 Q130 80 122 96Z" fill="#1C1712" />
      <ellipse cx="141" cy="104" rx="3" ry="2" fill="#2A1A10" /><ellipse cx="159" cy="104" rx="3" ry="2" fill="#2A1A10" />
      <path d="M144 120 q6 3 12 0" stroke="#A2443A" strokeWidth="2" fill="none" />
    </S>
  );
}
function P_elong() {
  return (
    <S label="肖像：脸和脖子被拉长，形体简化，线条优雅，色调温暖低沉">
      <rect width="300" height="225" fill="#7A5A48" />
      <rect x="0" y="0" width="140" height="225" fill="#8E6C58" />
      <path d="M110 225 Q118 180 150 176 Q182 180 192 225Z" fill="#2E3A44" />
      <path d="M140 178 L142 120 L160 120 L162 178Z" fill="#D9A27E" />
      <ellipse cx="151" cy="86" rx="20" ry="40" fill="#E2AE8A" />
      <path d="M128 70 Q132 38 152 40 Q176 40 176 72 Q180 100 172 120 Q170 80 152 70 Q136 76 132 110 Q124 90 128 70Z" fill="#3A2A20" />
      <path d="M140 82 q5 -3 9 0 M154 82 q5 -3 9 0" stroke="#3B4E5E" strokeWidth="3" strokeLinecap="round" />
      <path d="M151 84 L148 104 L153 104" stroke="#9A6A50" strokeWidth="1.4" fill="none" />
      <path d="M145 114 q6 2 12 0" stroke="#A2443A" strokeWidth="2" fill="none" />
    </S>
  );
}

// ═════════ ART-03 abstract ═════════
function A_grid() {
  const blocks: [number, number, number, number, string][] = [[0, 0, 150, 120, '#F3F1EA'], [150, 0, 150, 70, '#C8302A'], [150, 70, 90, 50, '#F3F1EA'], [240, 70, 60, 50, '#F3F1EA'], [0, 120, 60, 105, '#1F3E9A'], [60, 120, 90, 105, '#F3F1EA'], [150, 120, 150, 70, '#F3F1EA'], [150, 190, 100, 35, '#F2C230'], [250, 190, 50, 35, '#F3F1EA']];
  return (
    <S label="抽象：粗黑线分割出矩形格子，其中几块填了红、黄、蓝纯色">
      {blocks.map(([x, y, w, h, c], i) => <rect key={i} x={x} y={y} width={w} height={h} fill={c} stroke="#111" strokeWidth="7" />)}
    </S>
  );
}
function A_dyn() {
  return (
    <S label="抽象：浅色背景上散布着圆、三角、直线和弧线，多彩而有节奏感">
      <rect width="300" height="225" fill="#EDE6D3" />
      <circle cx="80" cy="70" r="40" fill="#1E2E5C" /><circle cx="80" cy="70" r="24" fill="#D9573A" /><circle cx="80" cy="70" r="40" fill="none" stroke="#C9A74A" strokeWidth="5" />
      <path d="M150 180 L210 70 L240 190Z" fill="#E9C33E" opacity=".9" />
      <path d="M20 200 L280 30" stroke="#111" strokeWidth="2" /><path d="M40 30 L260 210" stroke="#111" strokeWidth="1" />
      <path d="M180 40 Q240 20 270 70" stroke="#2C6A8A" strokeWidth="4" fill="none" />
      <circle cx="240" cy="150" r="14" fill="#8A3FA0" /><circle cx="130" cy="120" r="8" fill="#111" />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={30 + i * 10} y1="150" x2={40 + i * 10} y2="190" stroke="#111" strokeWidth="1.4" />)}
      <rect x="200" y="190" width="60" height="10" fill="#3F8A5A" transform="rotate(-20 230 195)" />
    </S>
  );
}
function A_field() {
  return (
    <S label="抽象：两大块边缘柔和、发光般的色块上下叠放">
      <rect width="300" height="225" fill="#5A1E2A" />
      <g filter="url(#f-blur2)">
        <rect x="34" y="22" width="232" height="96" rx="6" fill="#B23A3A" />
        <rect x="34" y="132" width="232" height="72" rx="6" fill="#3E1E3A" />
      </g>
      <rect x="34" y="22" width="232" height="96" fill="#fff" opacity=".06" filter="url(#f-grain)" />
    </S>
  );
}
function A_gest() {
  const r = rng(3);
  const strokes = Array.from({ length: 70 }, () => {
    let x = r() * 300, y = r() * 225; let d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
    for (let k = 0; k < 5; k++) { const cx = x + (r() - 0.5) * 120, cy = y + (r() - 0.5) * 90; x += (r() - 0.5) * 140; y += (r() - 0.5) * 100; d += ` Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`; }
    return { d, c: pick(r, ['#111', '#111', '#F2EFE6', '#8A6A44', '#C9B9A0']), w: 0.6 + r() * 2.6 };
  });
  return (
    <S label="抽象：画面上布满交错的黑、白、棕色滴洒线条，没有中心">
      <rect width="300" height="225" fill="#BBA987" />
      {strokes.map((s, i) => <path key={i} d={s.d} stroke={s.c} strokeWidth={s.w} fill="none" strokeLinecap="round" />)}
      {Array.from({ length: 60 }, (_, i) => <circle key={`d${i}`} cx={r() * 300} cy={r() * 225} r={r() * 2.4} fill={pick(r, ['#111', '#F2EFE6'])} />)}
    </S>
  );
}

// ═════════ ART-04 everyday ═════════
function E_real() {
  return (
    <S label="静物：暗色背景前，桌面上放着几件朴素的厨房器物，写实安静">
      <defs>
        <linearGradient id="er-jug" x1="0" x2="1"><stop offset="0" stopColor="#E9DFC8" /><stop offset=".6" stopColor="#A89878" /><stop offset="1" stopColor="#4A4030" /></linearGradient>
        <radialGradient id="er-ap" cx="35%" cy="35%"><stop offset="0" stopColor="#D9A04A" /><stop offset="1" stopColor="#6A3A12" /></radialGradient>
      </defs>
      <rect width="300" height="225" fill="#2A241C" />
      <rect y="150" width="300" height="75" fill="#5A4A36" /><rect y="150" width="300" height="4" fill="#7A6648" />
      <path d="M110 150 Q96 110 118 90 L118 70 L150 70 L150 90 Q172 110 158 150Z" fill="url(#er-jug)" />
      <path d="M150 82 Q172 86 164 110" stroke="#8A7A5A" strokeWidth="5" fill="none" />
      <ellipse cx="200" cy="146" rx="34" ry="8" fill="#C8BBA0" /><path d="M166 146 Q170 128 200 126 Q230 128 234 146" fill="#9C8E72" />
      <circle cx="80" cy="140" r="12" fill="url(#er-ap)" /><circle cx="62" cy="144" r="9" fill="url(#er-ap)" />
      <path d="M220 168 L270 172" stroke="#BDB4A0" strokeWidth="3" />
    </S>
  );
}
function E_pattern() {
  return (
    <S label="静物：桌布上满是蓝色花纹，器物与图案交织，色彩浓烈、装饰感强">
      <defs><pattern id="ep-cloth" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#2D5DB0" /><path d="M12 2 q6 10 0 20 q-6 -10 0 -20z M2 12 q10 6 20 0 q-10 -6 -20 0z" fill="#9EC3EA" /><circle cx="12" cy="12" r="3" fill="#F2E3A2" /></pattern></defs>
      <rect width="300" height="225" fill="#E9A23E" />
      <path d="M0 110 L300 90 L300 225 L0 225Z" fill="url(#ep-cloth)" />
      <path d="M130 120 Q120 90 140 76 L160 76 Q180 90 170 120Z" fill="#E4573A" />
      {[[120, 60, '#F2D24A'], [150, 46, '#F4F1E6'], [176, 62, '#D9437A'], [138, 40, '#E9573A']].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r="10" fill={c as string} />)}
      <ellipse cx="220" cy="140" rx="30" ry="12" fill="#F4F1E6" />{[[208, 132], [222, 128], [234, 134]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="8" fill={['#E4573A', '#7FB04A', '#F2C230'][i]} />)}
      <path d="M40 150 Q50 120 70 130 Q80 150 60 164Z" fill="#7FB04A" />
    </S>
  );
}
function E_muted() {
  const items: [number, number, number, number, string][] = [[70, 90, 34, 90, '#C9BBAE'], [104, 110, 42, 70, '#A8A39A'], [146, 70, 26, 110, '#D9CFC2'], [172, 100, 44, 80, '#B8A49A'], [216, 120, 30, 60, '#9E9A8E']];
  return (
    <S label="静物：几只瓶罐紧挨着排列，灰粉、灰褐等低饱和色，构图极简">
      <rect width="300" height="225" fill="#E3DDD2" />
      <rect y="180" width="300" height="45" fill="#CFC6B8" />
      {items.map(([x, y, w, h, c], i) => <g key={i} filter="url(#f-rough)"><rect x={x} y={y} width={w} height={h} rx={i % 2 ? 4 : 8} fill={c} />{i % 2 === 0 && <rect x={x + w * 0.3} y={y - 16} width={w * 0.4} height="18" fill={c} />}</g>)}
    </S>
  );
}
function E_pop() {
  return (
    <S label="静物：同一个罐头图形整齐重复排列，像商品货架，平面印刷感">
      <rect width="300" height="225" fill="#F4F2EC" />
      {Array.from({ length: 5 }, (_, c) => Array.from({ length: 3 }, (_, rr) => {
        const x = 22 + c * 54, y = 14 + rr * 70;
        return <g key={`${c}${rr}`}><rect x={x} y={y} width="40" height="58" rx="3" fill="#F4F2EC" stroke="#1A1A1A" strokeWidth="1.4" /><rect x={x} y={y + 6} width="40" height="22" fill="#D7312B" /><rect x={x} y={y + 28} width="40" height="22" fill="#F4F2EC" /><circle cx={x + 20} cy={y + 39} r="6" fill="#E8C33A" /><text x={x + 20} y={y + 21} textAnchor="middle" fontFamily="Gelasio, serif" fontStyle="italic" fontSize="8" fill="#fff">Soup</text></g>;
      }))}
    </S>
  );
}

// ═════════ ART-05 art world ═════════
function W_classical() {
  return (
    <S label="艺术世界：橘园中几位人物与花草，衣裙飘逸，充满古典叙事感">
      <rect width="300" height="225" fill="#2B3A2A" />
      {Array.from({ length: 7 }, (_, i) => <g key={i}><rect x={10 + i * 44} y="20" width="8" height="160" fill="#3A2A1C" /><ellipse cx={14 + i * 44} cy="40" rx="26" ry="30" fill="#1E3020" />{[0, 1, 2, 3].map((k) => <circle key={k} cx={4 + i * 44 + k * 7} cy={30 + (k % 2) * 14} r="3.4" fill="#E9A23E" />)}</g>)}
      <rect y="180" width="300" height="45" fill="#3E5A34" />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 37) % 300} cy={186 + (i % 4) * 9} r="2" fill={['#F4F1E6', '#E98FA6', '#9EC3EA'][i % 3]} />)}
      {[[70, '#F1E8DA'], [150, '#C9D7E6'], [226, '#E7C8C0']].map(([x, c], i) => <g key={i}><path d={`M${x as number - 22} 190 Q${x as number - 14} 120 ${x} 110 Q${x as number + 18} 122 ${x as number + 26} 190Z`} fill={c as string} opacity=".92" /><path d={`M${x as number - 10} 140 Q${x as number + 30} 150 ${x as number + 40} 130`} stroke={c as string} strokeWidth="5" fill="none" opacity=".7" /><circle cx={x as number} cy="100" r="10" fill="#E9CBB0" /><path d={`M${x as number - 10} 98 q10 -16 20 0`} fill="#B8873A" /></g>)}
    </S>
  );
}
function W_rococo() {
  return (
    <S label="艺术世界：繁茂花园里一位女子荡秋千，粉色裙摆飞扬，轻快华丽">
      <rect width="300" height="225" fill="#B9C7A8" />
      <g filter="url(#f-blur2)">
        {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 53) % 300} cy={(i * 29) % 140} r={18 + (i % 4) * 6} fill={['#6E8A5A', '#8FA87A', '#A9BB8E', '#5A7448'][i % 4]} />)}
      </g>
      <path d="M220 0 Q230 60 200 225" stroke="#4A3A24" strokeWidth="10" fill="none" />
      <path d="M210 30 L150 120 M230 30 L182 126" stroke="#6A5A3A" strokeWidth="1.2" />
      <path d="M140 118 L190 128" stroke="#6A5A3A" strokeWidth="3" />
      <path d="M150 118 Q130 136 120 160 Q160 170 196 140 Q186 124 170 120Z" fill="#F2A8B8" />
      <path d="M126 158 Q118 170 110 168" stroke="#F2A8B8" strokeWidth="6" fill="none" />
      <circle cx="164" cy="106" r="8" fill="#F3D9C6" /><path d="M156 104 q8 -12 16 0" fill="#E3C38A" />
      <path d="M100 150 l-14 -8 l4 10z" fill="#F2A8B8" />
      <rect y="190" width="300" height="35" fill="#7E9466" />
      {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={8 + i * 15} cy={196 + (i % 3) * 8} r="3" fill={['#F7D4DC', '#FFF3C4', '#F2A8B8'][i % 3]} />)}
    </S>
  );
}
function W_meta() {
  return (
    <S label="艺术世界：空旷的广场和拱廊，长长的阴影，一个小小的身影在奔跑，气氛神秘">
      <rect width="300" height="225" fill="#3E6A58" />
      <rect y="0" width="300" height="70" fill="#2A4A44" />
      <path d="M0 110 L300 110 L300 225 L0 225Z" fill="#D9A050" />
      <path d="M0 70 L120 90 L120 225 L0 225Z" fill="#E4D2A4" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${10 + i * 28} ${206 - i * 18} v-${46 - i * 6} q${10 - i} -${14 - i * 2} ${20 - i * 2} 0 v${46 - i * 6}z`} fill="#3A2A1C" />)}
      <path d="M120 90 L300 140 L300 225 L120 225Z" fill="#000" opacity=".28" />
      <path d="M200 70 h30 v40 h-30z" fill="#E4D2A4" /><path d="M210 70 l5 -12 l5 12z" fill="#E4D2A4" />
      <circle cx="240" cy="168" r="3" fill="#1A1410" /><path d="M240 171 l-3 8 m3 -8 l4 7" stroke="#1A1410" strokeWidth="1.6" /><path d="M237 179 L180 200" stroke="#000" strokeOpacity=".35" strokeWidth="2" />
      <circle cx="188" cy="92" r="4" fill="#2A1A10" opacity=".7" />
    </S>
  );
}
function W_interior() {
  return (
    <S label="艺术世界：一间灰色调的空房间，光从窗外照进来，几乎没有陈设">
      <rect width="300" height="225" fill="#9C9A92" />
      <rect y="160" width="300" height="65" fill="#7E7A70" />
      <rect x="40" y="30" width="70" height="120" fill="#C9C6BC" /><path d="M75 30 v120 M40 90 h70" stroke="#8A877E" strokeWidth="3" />
      <path d="M40 160 L110 160 L190 225 L80 225Z" fill="#D8D4C8" opacity=".6" />
      <rect x="190" y="50" width="56" height="110" fill="#8A877E" /><rect x="194" y="54" width="48" height="102" fill="#7A776E" />
      <circle cx="236" cy="108" r="2" fill="#3A3A36" />
      <rect x="130" y="138" width="34" height="22" fill="#4A4844" /><rect x="132" y="160" width="3" height="16" fill="#4A4844" /><rect x="160" y="160" width="3" height="16" fill="#4A4844" />
      <rect width="300" height="225" fill="#fff" opacity=".05" filter="url(#f-grain)" />
    </S>
  );
}

// ═════════ ART-06 line ═════════
function Li_engrave() {
  return (
    <S label="线条：一条鱼的版画，身体覆盖着细密的排线，像披着铠甲">
      <rect width="300" height="225" fill="#F1EADB" />
      <path d="M50 112 Q120 50 210 100 L260 70 L250 112 L260 154 L210 124 Q120 174 50 112Z" fill="url(#p-cross)" stroke="#1D1D1D" strokeWidth="1.4" />
      {Array.from({ length: 9 }, (_, i) => Array.from({ length: 4 }, (_, k) => <path key={`${i}${k}`} d={`M${86 + i * 14} ${86 + k * 13 + (i % 2) * 6} q7 6 0 12`} fill="#F1EADB" stroke="#1D1D1D" strokeWidth=".8" />))}
      <circle cx="74" cy="106" r="6" fill="#F1EADB" stroke="#1D1D1D" /><circle cx="74" cy="106" r="2.4" fill="#1D1D1D" />
      <path d="M120 70 Q150 40 180 76 M130 154 Q150 176 170 150" stroke="#1D1D1D" strokeWidth="1" fill="url(#p-hatch)" />
    </S>
  );
}
function Li_nouveau() {
  return (
    <S label="线条：一位女性被流动的发丝、花卉和圆形装饰框包围，线条曲折优美">
      <rect width="300" height="225" fill="#EFE3C8" />
      <circle cx="150" cy="96" r="72" fill="#D9C08A" stroke="#5A4A2A" strokeWidth="1.4" />
      <circle cx="150" cy="96" r="64" fill="none" stroke="#5A4A2A" strokeWidth=".8" />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M150 70 C${100 - i * 8} ${60 + i * 10} ${80 + i * 4} ${130 + i * 8} ${60 + i * 14} ${200 + (i % 2) * 10}`} stroke="#8A4A2A" strokeWidth={2.2 - i * 0.2} fill="none" />)}
      {Array.from({ length: 7 }, (_, i) => <path key={`r${i}`} d={`M156 70 C${200 + i * 8} ${60 + i * 10} ${220 - i * 4} ${130 + i * 8} ${240 - i * 14} ${200 + (i % 2) * 10}`} stroke="#8A4A2A" strokeWidth={2.2 - i * 0.2} fill="none" />)}
      <ellipse cx="152" cy="98" rx="20" ry="26" fill="#F4E6D2" stroke="#3A2A1A" strokeWidth="1.2" />
      <path d="M144 96 q4 -2 8 0 M156 96 q4 -2 8 0 M148 112 q5 3 10 0" stroke="#3A2A1A" strokeWidth="1.2" fill="none" />
      {[[110, 58], [190, 58], [96, 120], [204, 120]].map(([x, y], i) => <g key={i}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={x} cy={y - 6} rx="3.5" ry="7" fill="#C25A4A" transform={`rotate(${a} ${x} ${y})`} />)}<circle cx={x} cy={y} r="3" fill="#E9C34A" /></g>)}
    </S>
  );
}
function Li_ink() {
  return (
    <S label="线条：寥寥几笔连续的黑色墨线勾出一张人脸，留白很多">
      <rect width="300" height="225" fill="#FBFAF5" />
      <path d="M120 50 C90 70 92 150 130 176 C150 190 178 180 186 150 C192 126 184 80 160 62 C150 56 140 60 148 72 C160 90 140 100 150 112 C156 120 146 126 140 124 M132 96 C138 92 144 94 146 98 M162 96 C166 92 172 94 174 98 M140 144 C150 150 160 148 166 142 M120 50 C140 30 190 40 200 80" stroke="#141414" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </S>
  );
}
function Li_play() {
  return (
    <S label="线条：一根线像在散步，组成奇怪又有趣的小图形，轻松随性">
      <rect width="300" height="225" fill="#F2E9D6" />
      <path d="M20 180 L60 180 L60 120 L100 120 L100 160 Q120 100 140 160 L140 90 L180 90 L170 60 L200 60 L190 90 L220 90 L220 170 L260 170 L250 150 M220 130 L240 110 L260 130" stroke="#2A2A2A" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
      <circle cx="80" cy="100" r="8" fill="none" stroke="#2A2A2A" strokeWidth="1.6" /><circle cx="80" cy="100" r="2" fill="#C2373A" />
      <path d="M150 40 l12 0 l-6 -10z" fill="#3A6EA8" /><path d="M30 60 q10 -20 20 0 q10 20 20 0" stroke="#2A2A2A" strokeWidth="1.4" fill="none" />
      <circle cx="196" cy="74" r="2.5" fill="#2A2A2A" /><path d="M270 60 l-14 10 m14 -10 l-4 14" stroke="#C2373A" strokeWidth="1.6" />
      <rect x="110" y="190" width="40" height="10" fill="#E9B23E" opacity=".7" />
    </S>
  );
}

// ═════════ DES-01 chair ═════════
function C_ornate() {
  return (
    <S label="椅子：雕花木框，弯曲的椅腿，软包坐垫，装饰繁复">
      <rect width="300" height="225" fill="#EDE7DA" />
      <ellipse cx="150" cy="208" rx="70" ry="6" fill="#0002" />
      <path d="M110 120 Q104 60 150 44 Q196 60 190 120Z" fill="#8A3A3A" stroke="#C9A04A" strokeWidth="5" />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={118 + i * 7} cy={i % 2 ? 50 : 54} r="2" fill="#C9A04A" opacity=".8" />)}
      <path d="M150 52 q-6 -12 0 -16 q6 4 0 16" fill="#C9A04A" />
      <path d="M100 124 Q150 112 200 124 L204 142 Q150 152 96 142Z" fill="#9A4444" stroke="#C9A04A" strokeWidth="4" />
      <path d="M104 144 Q92 170 108 204 M196 144 Q208 170 192 204 M128 148 Q122 176 132 200 M172 148 Q178 176 168 200" stroke="#B8893A" strokeWidth="5" fill="none" strokeLinecap="round" />
    </S>
  );
}
function C_tube() {
  return (
    <S label="椅子：弯曲的镀铬钢管框架，黑色皮革条带构成座面和靠背">
      <rect width="300" height="225" fill="#EEEEEB" />
      <ellipse cx="150" cy="200" rx="80" ry="6" fill="#0002" />
      <path d="M90 196 L100 120 L190 120 L210 196 M100 120 L96 60 M190 120 L200 64 M96 60 L200 64" stroke="#B9BEC4" strokeWidth="6" fill="none" strokeLinejoin="round" />
      <path d="M90 196 L100 120 L190 120 L210 196" stroke="#fff" strokeWidth="1.4" fill="none" opacity=".8" />
      <rect x="98" y="66" width="100" height="28" fill="#1C1C1C" transform="skewY(1)" />
      <rect x="100" y="112" width="92" height="16" fill="#1C1C1C" />
      <rect x="90" y="132" width="12" height="40" fill="#1C1C1C" /><rect x="190" y="132" width="12" height="40" fill="#1C1C1C" />
    </S>
  );
}
function C_wood() {
  return (
    <S label="椅子：浅色实木框架，弯曲的靠背，编织座面，线条柔和">
      <rect width="300" height="225" fill="#F1EEE7" />
      <ellipse cx="150" cy="204" rx="64" ry="5" fill="#0002" />
      <path d="M104 92 Q150 72 196 92" stroke="#D9B98A" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M110 96 L112 200 M190 96 L188 200 M124 140 L120 200 M176 140 L180 200" stroke="#D2B07E" strokeWidth="7" strokeLinecap="round" />
      <path d="M150 82 L150 130" stroke="#D2B07E" strokeWidth="5" />
      <path d="M106 130 L194 130 L186 150 L114 150Z" fill="#E7D7B4" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${112 + i * 9} 132 l4 16`} stroke="#B89A6A" strokeWidth="1" />)}
      {Array.from({ length: 4 }, (_, i) => <path key={`h${i}`} d={`M108 ${135 + i * 4} H192`} stroke="#B89A6A" strokeWidth=".6" />)}
    </S>
  );
}
function C_memphis() {
  return (
    <S label="椅子：像雕塑一样，由几块鲜艳的色块与几何形拼成，俏皮夸张">
      <rect width="300" height="225" fill="#F6F2EA" />
      <ellipse cx="150" cy="204" rx="74" ry="6" fill="#0002" />
      <path d="M110 200 L130 140 L150 200Z" fill="#2C3BFF" />
      <rect x="170" y="140" width="20" height="60" fill="#F2C230" />
      <rect x="100" y="126" width="110" height="18" fill="#E8456B" />
      <circle cx="120" cy="80" r="40" fill="#18B6A0" />
      <path d="M150 60 L210 60 L210 126 L150 126Z" fill="#111" />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={158 + (i % 5) * 12} cy={74 + Math.floor(i / 5) * 18} r="3" fill="#fff" />)}
      <path d="M210 60 l20 -20" stroke="#E8456B" strokeWidth="6" strokeLinecap="round" />
    </S>
  );
}

// ═════════ DES-02 poster (portrait frame) ═════════
const PV = '0 0 160 225';
function Po_nouveau() {
  return (
    <S vb={PV} label="海报：一位女子的发丝卷曲成装饰图案，环绕着字母和花纹边框">
      <rect width="160" height="225" fill="#E9DCC0" />
      <rect x="6" y="6" width="148" height="213" fill="none" stroke="#6A4A2A" strokeWidth="1.4" />
      <circle cx="80" cy="96" r="52" fill="#D2B57A" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M80 70 C${40 - i * 4} ${70 + i * 8} ${30} ${130 + i * 6} ${20 + i * 8} ${170 + i * 4}`} stroke="#8A3A26" strokeWidth={2 - i * 0.2} fill="none" />)}
      {Array.from({ length: 6 }, (_, i) => <path key={`r${i}`} d={`M84 70 C${120 + i * 4} ${70 + i * 8} ${130} ${130 + i * 6} ${140 - i * 8} ${170 + i * 4}`} stroke="#8A3A26" strokeWidth={2 - i * 0.2} fill="none" />)}
      <ellipse cx="82" cy="96" rx="14" ry="18" fill="#F3E3CE" />
      <rect x="20" y="176" width="120" height="30" fill="#6A4A2A" />
      <text x="80" y="197" textAnchor="middle" fontFamily="Gelasio, 'Noto Serif SC', serif" fontSize="15" fill="#E9DCC0" letterSpacing="3">春 · 茶</text>
      {Array.from({ length: 9 }, (_, i) => <circle key={`f${i}`} cx={16 + i * 16} cy="16" r="3" fill="#B8573A" />)}
    </S>
  );
}
function Po_swiss() {
  return (
    <S vb={PV} label="海报：黑底上一组不同粗细的白色弧形条带向一侧展开，文字严格左对齐">
      <rect width="160" height="225" fill="#111" />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M150 ${30 + i * 4} A${110 - i * 13} ${110 - i * 13} 0 0 0 ${40 + i * 13} ${140}`} stroke="#F3F1EA" strokeWidth={8 - i} fill="none" />)}
      <circle cx="150" cy="30" r="5" fill="#E0412B" />
      <text x="14" y="178" fontFamily="Arimo, 'Noto Sans SC', sans-serif" fontWeight="700" fontSize="16" fill="#F3F1EA">音乐会</text>
      <text x="14" y="194" fontFamily="Arimo, sans-serif" fontSize="7" fill="#F3F1EA">Konzert — Tonhalle</text>
      <text x="14" y="206" fontFamily="Arimo, sans-serif" fontSize="7" fill="#F3F1EA">2026.03.14 · 20:00</text>
    </S>
  );
}
function Po_psych() {
  return (
    <S vb={PV} label="海报：扭曲流动的手绘字母填满画面，配色强烈对撞，几乎难以阅读">
      <rect width="160" height="225" fill="#FF5A1F" />
      <g filter="url(#f-paint)">
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M0 ${30 + i * 34} Q40 ${10 + i * 34} 80 ${30 + i * 34} T160 ${30 + i * 34} V${54 + i * 34} Q120 ${34 + i * 34} 80 ${54 + i * 34} T0 ${54 + i * 34}Z`} fill={['#7A1FD0', '#18B6A0', '#F2E21E', '#E0247A', '#2A6AF0', '#7A1FD0'][i]} />)}
        <text x="80" y="110" textAnchor="middle" fontFamily="Caveat, 'Ma Shan Zheng', cursive" fontSize="50" fill="#111" transform="rotate(-6 80 110)">夜之声</text>
        <text x="80" y="160" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="30" fill="#F2E21E" transform="rotate(5 80 160)">LIVE!!</text>
      </g>
    </S>
  );
}
function Po_illusion() {
  return (
    <S vb={PV} label="海报：简洁的黑白图形，正负形互相嵌套，形成视觉错觉">
      <rect width="160" height="225" fill="#F3F1EA" />
      <rect x="80" y="0" width="80" height="225" fill="#111" />
      <path d="M80 30 Q56 40 60 62 Q64 76 54 84 Q62 92 58 102 Q66 110 60 124 Q72 150 80 170Z" fill="#111" />
      <path d="M80 30 Q104 40 100 62 Q96 76 106 84 Q98 92 102 102 Q94 110 100 124 Q88 150 80 170Z" fill="#F3F1EA" />
      <text x="20" y="206" fontFamily="Arimo, 'Noto Sans SC', sans-serif" fontWeight="700" fontSize="11" fill="#111">对话</text>
      <text x="96" y="206" fontFamily="Arimo, sans-serif" fontSize="8" fill="#F3F1EA">DIALOGUE</text>
    </S>
  );
}

// ═════════ DES-03 architecture ═════════
function Ar_modern() {
  return (
    <S label="建筑：白色方盒子架在细柱上，长条横窗，周围是草坪">
      <rect width="300" height="225" fill="#BFD3E0" />
      <rect y="160" width="300" height="65" fill="#7FA05A" />
      <rect x="60" y="70" width="190" height="56" fill="#F6F5F0" />
      <rect x="70" y="88" width="170" height="14" fill="#2E3A40" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={68 + i * 24} y="126" width="3" height="38" fill="#E6E4DC" />)}
      <rect x="120" y="134" width="70" height="30" fill="#4E6A58" />
      <path d="M120 70 Q150 50 180 70" fill="#EDEBE4" />
      <ellipse cx="160" cy="166" rx="100" ry="4" fill="#0002" />
    </S>
  );
}
function Ar_organic() {
  const r = rng(9);
  return (
    <S label="建筑：外墙起伏如波浪，彩色碎瓷片拼贴，阳台像骨骼或面具">
      <rect width="300" height="225" fill="#CFDDE6" />
      <path d="M70 225 L70 60 Q110 30 150 50 Q190 20 230 56 L230 225Z" fill="#D9CDB4" />
      {Array.from({ length: 160 }, (_, i) => <circle key={i} cx={74 + r() * 152} cy={56 + r() * 165} r={1.4 + r() * 2.2} fill={pick(r, ['#3A8AA8', '#7FB0A0', '#D9A050', '#9AA8C8', '#E9E2CC', '#5A7AA8'])} />)}
      {[[100, 90], [160, 84], [116, 140], [176, 136]].map(([x, y], i) => <g key={i}><path d={`M${x - 16} ${y} Q${x} ${y - 14} ${x + 16} ${y} Q${x + 14} ${y + 16} ${x} ${y + 14} Q${x - 14} ${y + 16} ${x - 16} ${y}Z`} fill="#EDE6D2" stroke="#8A7A5A" /><ellipse cx={x - 5} cy={y + 2} rx="3" ry="4" fill="#3A3A3A" /><ellipse cx={x + 5} cy={y + 2} rx="3" ry="4" fill="#3A3A3A" /></g>)}
      <path d="M70 60 Q110 30 150 50 Q190 20 230 56" stroke="#4A7A8A" strokeWidth="8" fill="none" />
      {Array.from({ length: 6 }, (_, i) => <path key={`b${i}`} d={`M${84 + i * 26} 225 Q${88 + i * 26} 190 ${96 + i * 26} 180 Q${104 + i * 26} 190 ${108 + i * 26} 225`} fill="#E9E2CC" stroke="#8A7A5A" />)}
    </S>
  );
}
function Ar_light() {
  return (
    <S label="建筑：昏暗的清水混凝土空间，墙上一道竖直的光缝">
      <rect width="300" height="225" fill="#2A2928" />
      <path d="M0 0 L80 40 L80 185 L0 225Z" fill="#3A3836" />
      <path d="M300 0 L220 40 L220 185 L300 225Z" fill="#363432" />
      <rect x="80" y="40" width="140" height="145" fill="#4A4744" />
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 3 }, (_, c) => <circle key={`${r}${c}`} cx={100 + c * 50} cy={60 + r * 48} r="1.6" fill="#2E2C2A" />))}
      <rect x="146" y="40" width="8" height="145" fill="#FFF4DA" />
      <path d="M146 185 L154 185 L190 225 L110 225Z" fill="#FFF4DA" opacity=".25" />
      <rect x="140" y="40" width="20" height="145" fill="#FFF4DA" opacity=".18" filter="url(#f-blur6)" />
      {Array.from({ length: 4 }, (_, i) => <rect key={i} x={40 + i * 60} y={196 + (i % 2) * 6} width="40" height="5" fill="#1C1B1A" />)}
    </S>
  );
}
function Ar_sculpt() {
  return (
    <S label="建筑：弯曲翻卷的金属表面，雕塑般的建筑体量，反射着天光">
      <defs><linearGradient id="as-m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F2F4F6" /><stop offset=".5" stopColor="#A9B2BC" /><stop offset="1" stopColor="#6E7884" /></linearGradient></defs>
      <rect width="300" height="225" fill="#9FC0DA" />
      <rect y="180" width="300" height="45" fill="#5A7A90" />
      <path d="M40 180 Q30 120 80 100 Q70 60 120 50 Q150 80 140 120 Q180 90 210 110 Q260 90 270 140 Q250 170 260 180Z" fill="url(#as-m)" />
      <path d="M80 100 Q110 120 140 120 M120 50 Q130 90 110 130 M210 110 Q200 150 230 176" stroke="#5A6470" strokeWidth="1.4" fill="none" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${60 + i * 20} 180 q8 -${20 + (i % 3) * 14} ${16} -${30 + (i % 2) * 20}`} stroke="#fff" strokeOpacity=".35" fill="none" />)}
      <path d="M40 182 Q150 196 260 182" stroke="#fff" strokeOpacity=".4" />
    </S>
  );
}

// ═════════ DES-05 objects ═════════
function O_radio() {
  return (
    <S label="日常物品：小巧的白色方形收音机，圆形旋钮，规整的圆孔格栅">
      <rect width="300" height="225" fill="#E9E8E3" />
      <ellipse cx="150" cy="170" rx="70" ry="5" fill="#0002" />
      <rect x="86" y="70" width="128" height="98" rx="6" fill="#FAFAF7" stroke="#D6D4CC" />
      {Array.from({ length: 6 }, (_, r) => Array.from({ length: 8 }, (_, c) => <circle key={`${r}${c}`} cx={100 + c * 8} cy={86 + r * 12} r="2.2" fill="#9A9890" />))}
      <circle cx="184" cy="104" r="14" fill="#E6E4DC" stroke="#BDBAB0" />
      <rect x="182" y="92" width="4" height="10" fill="#7A786F" />
      <rect x="170" y="138" width="30" height="6" rx="3" fill="#D46A3A" />
    </S>
  );
}
function O_kettle() {
  return (
    <S label="日常物品：圆润的金属水壶，壶嘴上有一个红色小哨子，把手是蓝色的，俏皮">
      <defs><radialGradient id="ok-m" cx="35%" cy="35%"><stop offset="0" stopColor="#FAFBFC" /><stop offset=".6" stopColor="#B9C0C8" /><stop offset="1" stopColor="#6E7784" /></radialGradient></defs>
      <rect width="300" height="225" fill="#F2EEE6" />
      <ellipse cx="150" cy="186" rx="70" ry="6" fill="#0002" />
      <path d="M96 180 Q90 110 150 100 Q210 110 204 180Z" fill="url(#ok-m)" />
      <path d="M110 108 Q150 60 190 108" stroke="#3A6AD8" strokeWidth="8" fill="none" strokeLinecap="round" />
      <circle cx="150" cy="98" r="7" fill="#1E1E1E" />
      <path d="M200 140 L240 112 L246 120 L206 156Z" fill="#B9C0C8" />
      <path d="M240 112 l14 -8 l2 12 l-10 2z" fill="#E0412B" />
      <circle cx="252" cy="104" r="3" fill="#E0412B" />
    </S>
  );
}
function O_teapot() {
  return (
    <S label="日常物品：粗糙质朴的陶土茶壶，表面有手工痕迹，形状不完全对称">
      <rect width="300" height="225" fill="#EDE6D8" />
      <ellipse cx="150" cy="186" rx="64" ry="6" fill="#0002" />
      <g filter="url(#f-rough)">
        <path d="M98 180 Q86 120 146 108 Q206 112 200 180Z" fill="#8A5A3E" />
        <path d="M196 140 Q230 126 238 102" stroke="#8A5A3E" strokeWidth="12" fill="none" strokeLinecap="round" />
        <path d="M100 130 Q70 136 80 160 Q88 170 100 162" stroke="#7A4E34" strokeWidth="8" fill="none" />
        <ellipse cx="148" cy="108" rx="28" ry="7" fill="#6E4630" />
        <circle cx="148" cy="98" r="6" fill="#7A4E34" />
      </g>
      <rect x="98" y="108" width="104" height="72" fill="#fff" opacity=".12" filter="url(#f-clay)" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${108 + i * 14} 132 q4 20 0 40`} stroke="#5A3A26" strokeWidth=".8" fill="none" opacity=".5" />)}
    </S>
  );
}
function O_silver() {
  return (
    <S label="日常物品：一套银色茶具，把手和壶身有流动的花叶装饰">
      <defs><linearGradient id="os-m" x1="0" x2="1"><stop offset="0" stopColor="#F4F5F6" /><stop offset=".5" stopColor="#B4BAC0" /><stop offset="1" stopColor="#6A7078" /></linearGradient></defs>
      <rect width="300" height="225" fill="#3A2E2A" />
      <ellipse cx="150" cy="190" rx="120" ry="10" fill="#B4BAC0" opacity=".5" />
      <path d="M110 186 Q96 120 130 96 Q140 82 150 96 Q184 120 170 186Z" fill="url(#os-m)" />
      <path d="M170 140 Q200 120 214 90 Q218 82 224 86" stroke="#B4BAC0" strokeWidth="6" fill="none" />
      <path d="M110 120 C80 110 80 160 108 160 C90 150 94 126 112 132" stroke="#C9CDD2" strokeWidth="4" fill="none" />
      {[[130, 140], [150, 160], [140, 118]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q10 -10 20 0 q-10 6 -20 0z M${x + 10} ${y} q4 10 -2 18`} fill="none" stroke="#6A7078" strokeWidth="1.2" />)}
      <path d="M200 186 Q196 160 220 156 Q244 160 240 186Z" fill="url(#os-m)" /><path d="M240 168 q14 0 12 12" stroke="#B4BAC0" strokeWidth="3" fill="none" />
      <path d="M60 186 Q58 166 76 164 Q94 166 92 186Z" fill="url(#os-m)" />
    </S>
  );
}

/** ART-08: original symmetric botanical repeat with birds and berries */
export function TextileSpecimen() {
  const tile = (x: number, y: number, flip: boolean) => (
    <g transform={`translate(${x} ${y}) ${flip ? 'scale(-1 1) translate(-100 0)' : ''}`}>
      <path d="M50 0 C20 30 80 50 50 100" stroke="#C9A04A" strokeWidth="2" fill="none" />
      {[[30, 20], [70, 44], [34, 70]].map(([lx, ly], i) => <path key={i} d={`M50 ${ly} Q${lx} ${ly - 14} ${lx - 10} ${ly + 4} Q${lx} ${ly + 12} 50 ${ly}Z`} fill="#5E7A4A" />)}
      {[[62, 18], [24, 50], [66, 78]].map(([bx, by], i) => <g key={`b${i}`}><circle cx={bx} cy={by} r="4" fill="#C8302A" />{Array.from({ length: 4 }, (_, k) => <circle key={k} cx={bx - 1 + (k % 2) * 2} cy={by - 1 + Math.floor(k / 2) * 2} r=".6" fill="#F2E3A2" />)}</g>)}
      <g transform="translate(14 30)">
        <path d="M0 10 Q10 -4 26 4 L36 0 L30 10 Q22 22 6 18Z" fill="#E9DCC0" />
        <path d="M6 10 Q16 4 26 8" stroke="#3A5A8A" strokeWidth="3" fill="none" />
        <circle cx="26" cy="5" r="1.4" fill="#111" /><path d="M34 2 l6 0" stroke="#C9A04A" strokeWidth="2" />
      </g>
    </g>
  );
  return (
    <S vb="0 0 400 175" label="原创纺织图案：深蓝底上对称的藤蔓、红色浆果与小鸟">
      <rect width="400" height="175" fill="#1E2C4A" />
      {[0, 1, 2, 3].map((i) => tile(i * 100, -10, i % 2 === 1))}
      {[0, 1, 2, 3].map((i) => tile(i * 100 - 50, 80, i % 2 === 0))}
    </S>
  );
}

export const PAINTINGS: Record<string, Record<string, () => React.ReactElement>> = {
  'ART-01': { A: L_atmos, B: L_flat, C: L_sublime, D: L_geom },
  'ART-02': { A: P_quiet, B: P_fauve, C: P_gilded, D: P_elong },
  'ART-03': { A: A_grid, B: A_dyn, C: A_field, D: A_gest },
  'ART-04': { A: E_real, B: E_pattern, C: E_muted, D: E_pop },
  'ART-05': { A: W_classical, B: W_rococo, C: W_meta, D: W_interior },
  'ART-06': { A: Li_engrave, B: Li_nouveau, C: Li_ink, D: Li_play },
  'DES-01': { A: C_ornate, B: C_tube, C: C_wood, D: C_memphis },
  'DES-02': { A: Po_nouveau, B: Po_swiss, C: Po_psych, D: Po_illusion },
  'DES-03': { A: Ar_modern, B: Ar_organic, C: Ar_light, D: Ar_sculpt },
  'DES-05': { A: O_radio, B: O_kettle, C: O_teapot, D: O_silver },
};
