'use client';
import {useRef} from 'react';
import {motion, useInView} from 'framer-motion';
import {useTranslations} from 'next-intl';
import {SparkleIcon} from '@/components/ui/icons';

export function GuaranteeBlock() {
  const t = useTranslations('guarantee');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, {once: true, margin: '-100px'});

  return (
    <section ref={ref} className="px-6 md:px-12 py-16">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{opacity: 0, x: -40}}
          animate={inView ? {opacity: 1, x: 0} : {opacity: 0, x: -40}}
          transition={{duration: 0.6, ease: [0.22, 1, 0.36, 1]}}
        >
          <span className="sticker-label inline-block px-4 py-1.5 mb-5 sticker-tilt-l">
            <span className="label-mono text-ink">{t('badge')}</span>
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl uppercase text-ink mb-5 leading-[0.95]">
            {t('title')}
          </h2>
          <p className="font-sans text-ink/75 leading-relaxed max-w-prose">{t('body')}</p>
        </motion.div>

        <motion.div
          className="sticker-card sticker-tilt-r p-8 flex items-start gap-5 relative"
          initial={{opacity: 0, x: 40, rotate: 0}}
          animate={inView ? {opacity: 1, x: 0, rotate: 3} : {opacity: 0, x: 40}}
          transition={{duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1]}}
        >
          <p className="font-sans text-ink leading-relaxed text-sm md:text-base">{t('quote')}</p>
          <motion.div
            className="absolute -top-4 -right-4"
            animate={{rotate: [0, 14, 0]}}
            transition={{duration: 3, repeat: Infinity, ease: 'easeInOut'}}
          >
            <SparkleIcon className="w-9 h-9" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
