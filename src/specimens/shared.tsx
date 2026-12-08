import React from 'react';

export const VB = '0 0 300 225';
export const S = ({ children, label, vb = VB }: { children: React.ReactNode; label: string; vb?: string }) => (
  <svg viewBox={vb} role="img" aria-label={label} className="spec-svg" preserveAspectRatio="xMidYMid meet">{children}</svg>
);

/** Text-bars used as "copy" placeholders in layout specimens */
export const Bars = ({ x, y, w, n = 3, h = 4, gap = 8, c = '#1a1a1a', o = 0.35, last = 0.6 }: { x: number; y: number; w: number; n?: number; h?: number; gap?: number; c?: string; o?: number; last?: number }) => (
  <g fill={c} opacity={o}>
    {Array.from({ length: n }, (_, i) => <rect key={i} x={x} y={y + i * gap} width={i === n - 1 ? w * last : w} height={h} rx={h / 2} />)}
  </g>
);

export const Img = ({ x, y, w, h, c = '#9aa3a0', id }: { x: number; y: number; w: number; h: number; c?: string; id?: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={c} />
    <path d={`M${x} ${y + h} L${x + w * 0.35} ${y + h * 0.5} L${x + w * 0.55} ${y + h * 0.72} L${x + w * 0.75} ${y + h * 0.42} L${x + w} ${y + h} Z`} fill="#000" opacity=".18" />
    <circle cx={x + w * 0.72} cy={y + h * 0.28} r={Math.min(w, h) * 0.09} fill="#fff" opacity=".55" />
  </g>
);

/** Reusable filters (grain, paper, crayon, pencil, brushed). Rendered once per page. */
export const Defs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
    <defs>
      <filter id="f-grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0" result="g" />
        <feComposite in="g" in2="SourceGraphic" operator="in" result="gi" />
        <feBlend in="SourceGraphic" in2="gi" mode="multiply" />
      </filter>
      <filter id="f-rough"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="7" /><feDisplacementMap in="SourceGraphic" scale="6" /></filter>
      <filter id="f-crayon"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="2" result="t" /><feDisplacementMap in="SourceGraphic" in2="t" scale="5" result="d" /><feComposite in="d" in2="t" operator="in" /></filter>
      <filter id="f-paint"><feTurbulence type="fractalNoise" baseFrequency=".02 .05" numOctaves="3" seed="11" /><feDisplacementMap in="SourceGraphic" scale="14" /></filter>
      <filter id="f-blur6"><feGaussianBlur stdDeviation="6" /></filter>
      <filter id="f-blur2"><feGaussianBlur stdDeviation="2" /></filter>
      <filter id="f-brushed"><feTurbulence type="fractalNoise" baseFrequency=".004 .9" numOctaves="2" seed="4" /><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .57  0 0 0 0 .6  0 0 0 0 1" /></filter>
      <filter id="f-paper"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="4" seed="9" /><feColorMatrix values="0 0 0 0 .93  0 0 0 0 .9  0 0 0 0 .84  0 0 0 -.9 1.25" /></filter>
      <filter id="f-wood"><feTurbulence type="fractalNoise" baseFrequency=".008 .25" numOctaves="3" seed="5" /><feColorMatrix values="0 0 0 .35 .62  0 0 0 .28 .45  0 0 0 .2 .28  0 0 0 0 1" /></filter>
      <filter id="f-clay"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="3" seed="6" /><feColorMatrix values="0 0 0 .18 .66  0 0 0 .14 .43  0 0 0 .1 .32  0 0 0 0 1" /></filter>
      <filter id="f-plastic"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="8" /><feColorMatrix values="0 0 0 .05 .36  0 0 0 .05 .52  0 0 0 .05 .5  0 0 0 0 1" /></filter>
      <filter id="f-noise"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="12" /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.4 -.35" /></filter>
      <pattern id="p-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#1d1d1d" strokeWidth=".8" /></pattern>
      <pattern id="p-cross" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><path d="M0 0V5M0 0H5" stroke="#1d1d1d" strokeWidth=".6" /></pattern>
      <pattern id="p-ph" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#00000014" strokeWidth="3" /></pattern>
    </defs>
  </svg>
);
