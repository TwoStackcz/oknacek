'use client';
import {useRef} from 'react';
import {motion, useInView} from 'framer-motion';
import {useTranslations} from 'next-intl';

const REEL_IMAGES = [
  'https://images.pexels.com/photos/7641359/pexels-photo-7641359.jpeg?auto=compress&cs=tinysrgb&w=600&h=900&fit=crop',
  'https://images.pexels.com/photos/9462093/pexels-photo-9462093.jpeg?auto=compress&cs=tinysrgb&w=600&h=900&fit=crop',
  'https://images.pexels.com/photos/37440103/pexels-photo-37440103.jpeg?auto=compress&cs=tinysrgb&w=600&h=900&fit=crop',
  'https://images.pexels.com/photos/26935835/pexels-photo-26935835.jpeg?auto=compress&cs=tinysrgb&w=600&h=900&fit=crop',
];

export function ReelStrip() {
  const t = useTranslations('reels');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, {once: true, margin: '-60px'});

  const captions = ['caption1', 'caption2', 'caption3', 'caption4'] as const;

  return (
    <section ref={ref} className="px-6 md:px-12 py-16">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <span className="stamp-tag inline-block px-3 py-1 mb-4 bg-mint rotate-0">
            <span className="label-mono text-ink">{t('badge')}</span>
          </span>
          <h2 className="font-display text-4xl md:text-5xl uppercase text-ink leading-[0.95]">
            {t('title')}
          </h2>
        </div>
        <a
          href="https://instagram.com/oknacek"
          target="_blank"
          rel="noopener noreferrer"
          className="label-mono text-brand hover:text-hustle transition-colors"
        >
          @oknacek →
        </a>
      </div>

      <p className="font-sans text-ink/70 max-w-xl mb-8 leading-relaxed">{t('subtitle')}</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {captions.map((key, i) => (
          <motion.a
            key={key}
            href="https://instagram.com/oknacek"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-[9/14] rounded-2xl border-2 border-ink overflow-hidden shadow-sticker-sm focus:outline-none focus:ring-2 focus:ring-brand"
            initial={{opacity: 0, y: 24}}
            animate={inView ? {opacity: 1, y: 0} : {}}
            transition={{duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1]}}
            whileHover={{y: -3}}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={REEL_IMAGES[i]}
              alt=""
              className="absolute inset-0 w-full h-full object-cover scale-[1.02] group-hover:scale-[1.05] transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-3 md:p-4">
              <p className="reel-caption text-glass">{t(key)}</p>
            </div>
            <span className="absolute top-3 left-3 label-mono text-glass/90 bg-ink/40 px-2 py-0.5 rounded-md backdrop-blur-sm">
              REEL
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
