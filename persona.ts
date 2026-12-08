import { Answers } from './types';
import { defaultPlayground } from './validate';
import { QMAP } from './types';
const s = (v: string) => ({ value: v, skipped: false });
const m = (v: string[]) => ({ value: v, skipped: false });
/** Test persona: admires ornate art, chooses restrained interfaces. */
export const ORNATE_ADMIRER: Answers = {
  'ART-01': s('A'), 'ART-02': s('C'), 'ART-03': s('C'), 'ART-05': s('B'), 'ART-06': s('B'),
  'DES-01': s('A'), 'DES-02': s('A'), 'DES-03': s('B'), 'COLOR-02': m(['C']), 'COLOR-06': m(['A']),
  'COMP-01': s('B'),
  'TYPE-01': s('A'),
  'IMG-01': s('B'), 'IMG-02': s('B'),
  'FORM-01': s('B'), 'FORM-02': m(['B', 'D']), 'UI-05': s('A'), 'UI-06': s('B'),
  'CTX-01': s('A'), 'CTX-02': s('A'), 'CTX-03': s('B'),
  'PHIL-01': s('C'), 'PHIL-02': s('B'), 'PHIL-03': s('C'), 'PHIL-04': s('C'), 'PHIL-05': s('C'), 'PHIL-06': s('B'),
  'DES-06': m(['A', 'C']), 'ART-07': m(['A', 'H']), 'NEG-01': m(['A']), 'NEG-02': m(['A', 'D']),
  'ART-08': { value: { art: 'like', daily_objects: 'neutral', website: 'dislike' }, skipped: false },
  'NEG-03': { value: { gradients: 'never', large_radius: 'avoid' }, skipped: false },
  'COLOR-05': { value: { ...defaultPlayground(QMAP['COLOR-05']), 'color.accent_color': '#A94778', 'color.accent_ratio_percent': 10 }, skipped: false, touched: ['color.accent_color', 'color.accent_ratio_percent'] },
  'COMP-02': { value: { 'layout.whitespace_preference': 80 }, skipped: false, touched: ['layout.whitespace_preference'] },
  'TYPE-05': { value: { 'typography.body_font': 'Georgia', 'typography.font_size_px': 17, 'typography.line_height': 1.7 }, skipped: false, touched: ['typography.font_size_px', 'typography.line_height'] },
  'FORM-03': { value: { 'material.texture_intensity': 20 }, skipped: false, touched: ['material.texture_intensity'] },
  'UI-01': { value: { ...defaultPlayground(QMAP['UI-01']), 'components.button.variant': 'outline', 'components.button.radius_px': 0 }, skipped: false, touched: ['components.button.radius_px', 'components.button.variant'] },
  'UI-02': { value: defaultPlayground(QMAP['UI-02']), skipped: false, touched: [] },
  'CTX-04': { value: { 'contexts.personal_website.expression_intensity': 80, 'contexts.utility_app.expression_intensity': 20, 'contexts.presentation.expression_intensity': 50, 'contexts.social_poster.expression_intensity': 60 }, skipped: false, touched: ['contexts.personal_website.expression_intensity', 'contexts.utility_app.expression_intensity'] },
};
