import React from 'react';
import { PlaygroundValue } from '../engine/types';
import { BookCover } from './art';
import { PAINTINGS } from './paintings';
import { assetFor, REAL_IMAGE_QUESTIONS } from '../engine/assets';
import { OPT } from '../engine/content';
import { Chroma, Palette, Contrast, Harmony, Surface, AccentPoster, Composition, WhitespacePage, InfoStyle, Hierarchy, Grid, DisplayType, Pairing, Weight, Expressive, Reading } from './design';
import { Apple, Vase, Cup, Placement, Orange, Shape, Material, Texture, Ornament } from './imagery';
import { ButtonLab, CardLab, Icons, Nav, Separation, Motion, Site, PersonalSite, UtilityApp, Presentation, Spread, Menu } from './ui';
import { REFERENCE_QUESTIONS } from '../engine/profile';

type OptR = (p: { opt: string }) => React.ReactElement;
const OPTION_RENDERERS: Record<string, OptR> = {
  'DES-04': BookCover, 'COLOR-01': Chroma, 'COLOR-02': Palette, 'COLOR-03': Contrast, 'COLOR-04': Harmony, 'COLOR-06': Surface,
  'COMP-01': Composition, 'COMP-03': InfoStyle, 'COMP-04': Hierarchy, 'COMP-05': Grid,
  'TYPE-01': Menu, 'TYPE-02': Pairing, 'TYPE-03': Weight, 'TYPE-04': Expressive,
  'IMG-01': Apple, 'IMG-02': Vase, 'IMG-03': Cup, 'IMG-04': Placement, 'IMG-05': Orange,
  'FORM-01': Shape, 'FORM-02': Material, 'FORM-04': Ornament,
  'UI-03': Icons, 'UI-04': Nav, 'UI-05': Separation, 'UI-06': Motion,
  'NEG-01': Site, 'CTX-01': PersonalSite, 'COMP-06': Spread, 'CTX-02': UtilityApp, 'CTX-03': Presentation,
};

export function hasVisualOptions(qid: string) {
  return qid in OPTION_RENDERERS || REFERENCE_QUESTIONS.includes(qid) || REAL_IMAGE_QUESTIONS.includes(qid);
}
export function isStyleSpecimenQuestion(qid: string) { return REFERENCE_QUESTIONS.includes(qid); }

export function OptionSpecimen({ qid, opt }: { qid: string; opt: string }) {
  if (REAL_IMAGE_QUESTIONS.includes(qid)) { const a = assetFor(qid, opt); if (a) return <ArtImage src={a.src} alt={OPT[qid][opt].alt ?? ''} />; }
  const P = PAINTINGS[qid]?.[opt];
  if (P) return <P />;
  const R = OPTION_RENDERERS[qid];
  return R ? <R opt={opt} /> : null;
}

const PLAYGROUND_RENDERERS: Record<string, (p: { v: PlaygroundValue }) => React.ReactElement> = {
  'COLOR-05': AccentPoster, 'COMP-02': WhitespacePage, 'TYPE-05': Reading, 'FORM-03': Texture, 'UI-01': ButtonLab, 'UI-02': CardLab,
};
export function PlaygroundSpecimen({ qid, v }: { qid: string; v: PlaygroundValue }) {
  const R = PLAYGROUND_RENDERERS[qid];
  return R ? <R v={v} /> : null;
}

/** Slider endpoint hints (neutral, non-interpretive). */
export const SLIDER_ENDS: Record<string, [string, string]> = {
  'color.accent_ratio_percent': ['0%', '40%'],
  'layout.whitespace_preference': ['紧凑', '宽松'],
  'material.texture_intensity': ['完全平滑', '肌理明显'],
  'typography.font_size_px': ['12px', '20px'],
  'typography.line_height': ['1.2', '2.0'],
  'components.button.radius_px': ['0', '28px'],
  'components.button.height_px': ['32px', '64px'],
  'components.card.radius_px': ['0', '32px'],
  'components.card.padding_px': ['8px', '32px'],
};
export const INTENSITY_ENDS: [string, string] = ['克制', '张扬'];

export const ArtImage = ({ src, alt }: { src: string; alt: string }) => (
  <span className="art-mat"><img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} /></span>
);
export const isRealImageQuestion = (qid: string) => REAL_IMAGE_QUESTIONS.includes(qid);
