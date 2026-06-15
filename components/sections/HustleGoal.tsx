'use client';
import {useRef} from 'react';
import {motion, useInView} from 'framer-motion';
import {useTranslations} from 'next-intl';

export function HustleGoal() {
  const t = useTranslations('hustle');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, {once: true, margin: '-80px'});

  return (
    <section ref={ref} className="section-night px-6 md:px-12 py-16 md:py-20">
      <div className="max-w-5xl mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-14 items-center">
        <motion.div
          initial={{opacity: 0, y: 24}}
          animate={inView ? {opacity: 1, y: 0} : {}}
          transition={{duration: 0.55, ease: [0.22, 1, 0.36, 1]}}
        >
          <span className="stamp-tag inline-block px-3 py-1 mb-5 bg-hustle text-glass rotate-0">
            <span className="label-mono text-glass">{t('badge')}</span>
          </span>
          <h2 className="font-display text-4xl md:text-6xl uppercase leading-[0.92] text-glass mb-4">
            {t('title')}
          </h2>
          <p className="font-sans text-glass/75 leading-relaxed max-w-md text-base md:text-lg">
            {t('body')}
          </p>
          <a
            href="https://instagram.com/oknacek"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-chunky btn-brand px-6 py-3 text-sm mt-8 inline-flex"
          >
            {t('cta')}
          </a>
        </motion.div>

        <motion.div
          className="sticker-card p-6 md:p-8 bg-glass text-ink rotate-1"
          initial={{opacity: 0, x: 30}}
          animate={inView ? {opacity: 1, x: 0} : {}}
          transition={{duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1]}}
        >
          <div className="flex items-end justify-between gap-4 mb-3">
            <span className="label-mono text-smudge">{t('meter_label')}</span>
            <span className="font-display text-3xl md:text-4xl text-hustle">{t('goal_amount')}</span>
          </div>

          <div className="h-4 rounded-md border-2 border-ink bg-paper overflow-hidden mb-4">
            <motion.div
              className="h-full bg-brand"
              initial={{width: '0%'}}
              animate={inView ? {width: '42%'} : {width: '0%'}}
              transition={{duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1]}}
              aria-hidden="true"
            />
          </div>

          <p className="font-sans text-sm text-ink/70 leading-relaxed">{t('meter_note')}</p>

          <div className="mt-6 pt-5 border-t border-ink/15 grid grid-cols-3 gap-3 text-center">
            <div>
              <span className="font-display text-2xl text-ink block">{t('stat_age')}</span>
              <span className="label-mono text-smudge">{t('stat_age_label')}</span>
            </div>
            <div>
              <span className="font-display text-2xl text-ink block">{t('stat_followers')}</span>
              <span className="label-mono text-smudge">{t('stat_followers_label')}</span>
            </div>
            <div>
              <span className="font-display text-2xl text-ink block">{t('stat_posts')}</span>
              <span className="label-mono text-smudge">{t('stat_posts_label')}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
