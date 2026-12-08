import React from 'react';
import { OPT } from '../engine/content';
import { S } from './shared';

/** Approximate width/height ratio of each referenced work, so placeholders keep the work's proportions. */
const RATIO: Record<string, number> = {
  'ART-01:A': 1, 'ART-01:B': 1.47, 'ART-01:C': 0.79, 'ART-01:D': 1.27,
  'ART-02:A': 0.85, 'ART-02:B': 0.8, 'ART-02:C': 1, 'ART-02:D': 0.6,
  'ART-03:A': 1, 'ART-03:B': 1.43, 'ART-03:C': 0.78, 'ART-03:D': 2,
  'ART-04:A': 1.2, 'ART-04:B': 1.25, 'ART-04:C': 1.15, 'ART-04:D': 1.6,
  'ART-05:A': 1.55, 'ART-05:B': 0.8, 'ART-05:C': 1.2, 'ART-05:D': 0.95,
  'ART-06:A': 1.25, 'ART-06:B': 0.6, 'ART-06:C': 0.8, 'ART-06:D': 1,
  'DES-01:A': 0.8, 'DES-01:B': 1, 'DES-01:C': 0.9, 'DES-01:D': 1,
  'DES-02:A': 0.7, 'DES-02:B': 0.7, 'DES-02:C': 0.66, 'DES-02:D': 0.7,
  'DES-03:A': 1.4, 'DES-03:B': 0.8, 'DES-03:C': 0.8, 'DES-03:D': 1.5,
  'DES-05:A': 1.2, 'DES-05:B': 1, 'DES-05:C': 1.1, 'DES-05:D': 1.4,
};

/** Clearly labelled temporary placeholder — never presented as the real artwork. */
export function ArtPlaceholder({ qid, opt }: { qid: string; opt: string }) {
  const r = RATIO[`${qid}:${opt}`] ?? 1;
  const alt = OPT[qid][opt].alt!;
  const A = 4 / 3; // cell aspect
  const w = r >= A ? 92 : (92 * r) / A, h = r >= A ? (92 * A) / r : 92;
  return (
    <div className="ph-cell" role="img" aria-label={`占位图：${alt}`}>
      <div className="ph-frame" style={{ width: `${w}%`, height: `${h}%` }}>
        <span className="ph-tag">占位</span>
      </div>
    </div>
  );
}

export const ArtMatrixPlaceholder = ({ alt }: { alt: string }) => (
  <div className="ph-cell ph-wide" role="img" aria-label={`占位图：${alt}`}>
    <div className="ph-frame" style={{ width: '92%', height: '86%' }}>
      <p className="ph-desc">{alt}</p>
      <span className="ph-tag">占位 · 原作图片待接入</span>
    </div>
  </div>
);

/** DES-04: original book covers — same title, four treatments */
export function BookCover({ opt }: { opt: string }) {
  const label = { A: '花卉边框封面', B: '经典文字封面', C: '几何封面', D: '解构字体封面' }[opt]!;
  const vb = '0 0 160 225';
  if (opt === 'A') return (
    <S label={label} vb={vb}>
      <rect width="160" height="225" fill="#EFE7D6" />
      <rect x="10" y="10" width="140" height="205" fill="none" stroke="#5B6B3A" strokeWidth="1.2" />
      {Array.from({ length: 14 }, (_, i) => {
        const t = i / 14; const pts = [[12 + t * 136, 13], [147, 13 + t * 199], [148 - t * 136, 212], [13, 212 - t * 199]];
        return pts.map(([x, y], k) => <g key={`${i}${k}`}><circle cx={x} cy={y} r="3" fill={k % 2 ? '#B5533C' : '#C9A24A'} /><path d={`M${x} ${y}q4 -5 8 0`} stroke="#5B6B3A" fill="none" strokeWidth=".8" /></g>);
      })}
      <text x="80" y="98" textAnchor="middle" fontFamily="Gelasio, 'Noto Serif SC', serif" fontSize="17" fill="#2E2A22">园中一年</text>
      <text x="80" y="118" textAnchor="middle" fontFamily="Gelasio, serif" fontSize="8.5" fill="#2E2A22" letterSpacing="1">A YEAR IN THE GARDEN</text>
      <text x="80" y="185" textAnchor="middle" fontFamily="Gelasio, serif" fontSize="7" fill="#5B6B3A">林 · 著</text>
    </S>
  );
  if (opt === 'B') return (
    <S label={label} vb={vb}>
      <rect width="160" height="225" fill="#F5F3EE" />
      <text x="80" y="70" textAnchor="middle" fontFamily="Gelasio, serif" fontSize="7" letterSpacing="2" fill="#333">林 · 著</text>
      <line x1="60" y1="84" x2="100" y2="84" stroke="#222" strokeWidth=".7" />
      <text x="80" y="118" textAnchor="middle" fontFamily="Gelasio, 'Noto Serif SC', serif" fontSize="22" fill="#151515">园中一年</text>
      <text x="80" y="138" textAnchor="middle" fontFamily="Gelasio, serif" fontStyle="italic" fontSize="9" fill="#151515">A Year in the Garden</text>
      <line x1="60" y1="152" x2="100" y2="152" stroke="#222" strokeWidth=".7" />
      <text x="80" y="200" textAnchor="middle" fontFamily="Gelasio, serif" fontSize="6.5" letterSpacing="1.5" fill="#333">TASTE LAB PRESS</text>
    </S>
  );
  if (opt === 'C') return (
    <S label={label} vb={vb}>
      <rect width="160" height="225" fill="#E9E6DE" />
      <circle cx="104" cy="70" r="40" fill="#D2542C" />
      <rect x="18" y="58" width="66" height="66" fill="#1F3E8C" />
      <path d="M18 124 L84 124 L51 160 Z" fill="#E4B43A" />
      <rect x="84" y="110" width="58" height="4" fill="#151515" />
      <text x="18" y="190" fontFamily="Arimo, 'Noto Sans SC', sans-serif" fontWeight="700" fontSize="15" fill="#151515">园中一年</text>
      <text x="18" y="204" fontFamily="Arimo, sans-serif" fontSize="7" fill="#151515">A YEAR IN THE GARDEN — 林</text>
    </S>
  );
  return (
    <S label={label} vb={vb}>
      <rect width="160" height="225" fill="#F2F2F0" />
      <g fontFamily="Arimo, 'Noto Sans SC', sans-serif" fill="#111">
        <text x="-6" y="70" fontSize="64" fontWeight="700">园</text>
        <text x="58" y="122" fontSize="52" fontWeight="700" transform="rotate(8 80 110)">中</text>
        <text x="8" y="176" fontSize="58" fontWeight="300" opacity=".85">一</text>
        <text x="84" y="214" fontSize="70" fontWeight="700" fill="#E0412B">年</text>
        <text x="100" y="40" fontSize="6.5" transform="rotate(90 100 40)" letterSpacing="2">A YEAR IN THE GARDEN</text>
      </g>
      <line x1="0" y1="140" x2="160" y2="128" stroke="#111" strokeWidth=".7" />
    </S>
  );
}
