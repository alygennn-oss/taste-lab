import React from 'react';
import { Answers } from '../engine/types';
import { ASSETS } from '../engine/assets';
import { WORKS } from '../engine/works';

const ORDER = ['ART-01', 'ART-11', 'ART-02', 'ART-05', 'ART-09', 'ART-10', 'ART-03', 'ART-06', 'ART-12', 'DES-03', 'DES-02', 'COMP-01', 'COMP-07', 'DES-01', 'DES-07', 'FORM-01'];

export function Gallery({ answers }: { answers: Answers }) {
  const picks = ORDER.flatMap((qid) => {
    const v = answers[qid]?.value;
    const key = typeof v === 'string' ? `${qid}-${v}` : '';
    return WORKS[key] && ASSETS[key] ? [{ key, src: ASSETS[key].src, w: WORKS[key] }] : [];
  });
  if (!picks.length) return null;
  return (
    <section className="essay-sec gallery" aria-labelledby="h-gallery">
      <h2 id="h-gallery">你在展厅里挑中的作品</h2>
      <p>这些是你凭第一眼选下的真实作品。答题时没有告诉你它们是谁的，现在揭晓。</p>
      <div className="gal-grid">
        {picks.map(({ key, src, w: [who, title, year] }) => (
          <figure key={key}>
            <div className="gal-img"><img src={src} alt={`${who}《${title}》`} loading="lazy" /></div>
            <figcaption><b>《{title}》</b><span>{who}　{year}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
