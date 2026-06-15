'use client';
import {useRef} from 'react';
import {motion, useInView} from 'framer-motion';
import {useTranslations} from 'next-intl';

export function GuaranteeBlock() {
  const t = useTranslations('guarantee');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, {once: true, margin: '-100px'});

  return (
    <section ref={ref} className="px-6 md:px-12 py-16 bg-glass/70 border-y border-ink/10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{opacity: 0, x: -32}}
          animate={inView ? {opacity: 1, x: 0} : {opacity: 0, x: -32}}
          transition={{duration: 0.55, ease: [0.22, 1, 0.36, 1]}}
        >
          <span className="stamp-tag inline-block px-3 py-1 mb-5 rotate-0">
            <span className="label-mono text-ink">{t('badge')}</span>
          </span>
          <h2 className="font-display text-4xl md:text-5xl uppercase text-ink mb-5 leading-[0.92]">
            {t('title')}
          </h2>
          <p className="font-sans text-ink/75 leading-relaxed max-w-prose">{t('body')}</p>
        </motion.div>

        <motion.blockquote
          className="sticker-card sticker-tilt-r p-8 relative border-brand/30"
          initial={{opacity: 0, x: 32}}
          animate={inView ? {opacity: 1, x: 0} : {opacity: 0, x: 32}}
          transition={{duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1]}}
        >
          <span className="font-display text-5xl text-brand leading-none absolute top-4 left-5" aria-hidden="true">
            "
          </span>
          <p className="font-sans text-ink leading-relaxed text-sm md:text-base pl-6 pt-4">{t('quote')}</p>
        </motion.blockquote>
      </div>
    </section>
  );
}
