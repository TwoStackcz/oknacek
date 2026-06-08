'use client';
import {useRef} from 'react';
import {motion, useInView} from 'framer-motion';
import {useTranslations} from 'next-intl';
import {BucketIcon, SqueegeeIcon, SparkleIcon, HappyWindowIcon} from '@/components/ui/icons';

const ICONS = [BucketIcon, SqueegeeIcon, SparkleIcon, HappyWindowIcon];
const TILTS = ['sticker-tilt-l', 'sticker-tilt-r', 'sticker-tilt-l', 'sticker-tilt-r'];
const BG = ['var(--color-mint)', 'var(--color-yolk)', 'var(--color-bubble)', 'var(--color-sky)'];

export function TeaserCards() {
  const t = useTranslations('stats');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, {once: true, margin: '-80px'});

  const cards = ['praha', 'rychle', 'fair', 'real'] as const;

  return (
    <section ref={ref} className="px-6 md:px-12 py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {cards.map((key, i) => {
          const Icon = ICONS[i];
          return (
            <motion.div
              key={key}
              className={`sticker-card-sm ${TILTS[i]} p-5 flex flex-col gap-3`}
              initial={{opacity: 0, y: 40, scale: 0.92}}
              animate={inView ? {opacity: 1, y: 0, scale: 1} : {opacity: 0, y: 40, scale: 0.92}}
              transition={{duration: 0.45, delay: i * 0.1, ease: [0.34, 1.56, 0.64, 1]}}
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center border-2.5 border-ink"
                style={{backgroundColor: BG[i], borderColor: '#111'}}
              >
                <Icon className="w-7 h-7" />
              </div>
              <span className="font-display font-bold uppercase text-lg text-ink leading-tight">
                {t(`${key}.label`)}
              </span>
              <span className="label-mono text-ink/60">{t(`${key}.desc`)}</span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
