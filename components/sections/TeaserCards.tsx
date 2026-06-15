'use client';
import {useRef} from 'react';
import {motion, useInView} from 'framer-motion';
import {useTranslations} from 'next-intl';

const ICONS = ['💧', '📍', '💬', '📸'];
const BG = ['var(--color-sky)', 'var(--color-mint)', 'var(--color-yolk)', 'var(--color-bubble)'];
const TILTS = ['sticker-tilt-l', 'sticker-tilt-r', 'sticker-tilt-l', 'sticker-tilt-r'];

export function TeaserCards() {
  const t = useTranslations('stats');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, {once: true, margin: '-80px'});

  const cards = ['glass', 'praha', 'fair', 'social'] as const;

  return (
    <section ref={ref} className="px-6 md:px-12 py-12 md:py-14">
      <p className="label-mono text-smudge mb-6 max-w-6xl mx-auto">{t('section_label')}</p>
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {cards.map((key, i) => (
          <motion.div
            key={key}
            className={`sticker-card-sm ${TILTS[i]} p-5 flex flex-col gap-3`}
            initial={{opacity: 0, y: 32}}
            animate={inView ? {opacity: 1, y: 0} : {opacity: 0, y: 32}}
            transition={{duration: 0.42, delay: i * 0.08, ease: [0.22, 1, 0.36, 1]}}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center border-2 border-ink text-lg"
              style={{backgroundColor: BG[i]}}
            >
              {ICONS[i]}
            </div>
            <span className="font-display text-xl md:text-2xl uppercase text-ink leading-none">
              {t(`${key}.label`)}
            </span>
            <span className="font-sans text-sm text-ink/65 leading-snug">{t(`${key}.desc`)}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
