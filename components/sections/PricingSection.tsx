'use client';
import {useRef} from 'react';
import {motion, useInView} from 'framer-motion';
import {useTranslations} from 'next-intl';
import Image from 'next/image';

const LEVEL_COLORS = ['#7CFFCB', '#FFE45E', '#38BDF8', '#FF8FD8', '#FF6B00'];

export function PricingSection() {
  const t = useTranslations('pricing');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, {once: true, margin: '-80px'});

  const levels = [1, 2, 3, 4, 5].map((n) => t(`level${n}`));

  return (
    <section ref={ref} className="px-6 md:px-12 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left — explanation */}
        <motion.div
          initial={{opacity: 0, x: -30}}
          animate={inView ? {opacity: 1, x: 0} : {}}
          transition={{duration: 0.6, ease: [0.22, 1, 0.36, 1]}}
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl uppercase text-ink mb-3 leading-[0.95]">
            {t('title')}
          </h2>
          <p className="font-display text-hustle uppercase text-lg mb-5">{t('subtitle')}</p>
          <p className="font-sans text-ink/75 leading-relaxed mb-7 max-w-md">{t('body')}</p>

          <div className="flex flex-wrap gap-3">
            <span className="sticker-label inline-block px-4 py-2 sticker-tilt-l" style={{backgroundColor: 'var(--color-mint)'}}>
              <span className="label-mono text-ink">{t('sticker_before')}</span>
            </span>
            <span className="sticker-label inline-block px-4 py-2 sticker-tilt-r" style={{backgroundColor: 'var(--color-yolk)'}}>
              <span className="label-mono text-ink">{t('sticker_no_surprise')}</span>
            </span>
          </div>

          <a
            href="https://wa.me/420XXXXXXXXX?text=Ahoj+Jirko%2C+chci+nacenit+okna."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-chunky btn-primary px-7 py-3.5 text-sm mt-8 inline-flex"
          >
            {t('cta')}
          </a>
        </motion.div>

        {/* Right — Bordel Level Meter */}
        <motion.div
          className="sticker-card sticker-tilt-r p-7 relative"
          initial={{opacity: 0, x: 30}}
          animate={inView ? {opacity: 1, x: 0} : {}}
          transition={{duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1]}}
        >
          <Image
            src="/illustrations/pigeon-villain.png"
            alt=""
            width={64}
            height={64}
            className="absolute -top-9 right-12 w-14 h-14 rotate-6 drop-shadow-[2px_3px_0_rgba(17,17,17,0.18)]"
            aria-hidden="true"
          />

          <p className="label-mono text-ink/60 mb-6">{t('meter_title')}</p>

          <div className="flex flex-col gap-3">
            {levels.map((label, i) => (
              <motion.div
                key={label}
                className="flex items-center gap-4"
                initial={{opacity: 0, x: 20}}
                animate={inView ? {opacity: 1, x: 0} : {}}
                transition={{duration: 0.4, delay: 0.25 + i * 0.1, ease: [0.22, 1, 0.36, 1]}}
              >
                <span className="font-display font-bold text-xs text-ink w-6">{i + 1}</span>
                <div className="flex-1 h-5 rounded-full border-2 border-ink overflow-hidden bg-glass">
                  <motion.div
                    className="h-full rounded-full"
                    style={{backgroundColor: LEVEL_COLORS[i]}}
                    initial={{width: 0}}
                    animate={inView ? {width: `${(i + 1) * 20}%`} : {width: 0}}
                    transition={{duration: 0.6, delay: 0.35 + i * 0.1, ease: [0.22, 1, 0.36, 1]}}
                  />
                </div>
                <span className="font-sans text-sm text-ink/80 w-36 sm:w-40 flex-shrink-0">{label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
