'use client';
import {useRef} from 'react';
import {motion, useInView} from 'framer-motion';
import {useTranslations} from 'next-intl';
import {SqueegeeIcon, SparkleIcon, DoodleArrowIcon} from '@/components/ui/icons';

export function AboutContent() {
  const t = useTranslations('about');
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {once: true, margin: '-80px'});

  const points = [
    {num: t('point1_num'), title: t('point1_title'), desc: t('point1_desc'), bg: 'var(--color-mint)', tilt: 'sticker-tilt-l'},
    {num: t('point2_num'), title: t('point2_title'), desc: t('point2_desc'), bg: 'var(--color-yolk)', tilt: 'sticker-tilt-r'},
    {num: t('point3_num'), title: t('point3_title'), desc: t('point3_desc'), bg: 'var(--color-sky)', tilt: 'sticker-tilt-l'},
    {num: t('point4_num'), title: t('point4_title'), desc: t('point4_desc'), bg: 'var(--color-bubble)', tilt: 'sticker-tilt-r'},
  ];

  return (
    <div className="pt-28 px-6 md:px-12 pb-16">
      <motion.div
        initial={{opacity: 0, y: 40}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.6, ease: [0.22, 1, 0.36, 1]}}
        className="mb-3"
      >
        <span className="sticker-label inline-block px-4 py-1.5 mb-4 sticker-tilt-l">
          <span className="label-mono text-ink">{t('stamp')}</span>
        </span>
        <h1 className="font-display font-bold text-5xl md:text-7xl uppercase text-ink leading-[0.95]">
          {t('title')}
        </h1>
      </motion.div>

      <motion.div
        className="mt-8 mb-12 grid md:grid-cols-2 gap-8 max-w-3xl"
        initial={{opacity: 0, y: 20}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1]}}
      >
        <p className="font-sans text-ink leading-relaxed text-lg">{t('lead')}</p>
        <p className="font-sans text-ink/70 leading-relaxed text-sm">{t('detail')}</p>
      </motion.div>

      {/* Photo with doodle annotations */}
      <motion.div
        className="mb-16 relative"
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{delay: 0.35, duration: 0.6}}
      >
        <div className="sticker-card sticker-tilt-r overflow-hidden h-72 relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.pexels.com/photos/7641359/pexels-photo-7641359.jpeg?auto=compress&cs=tinysrgb&w=1200&h=400&fit=crop"
            alt="Jirka při práci"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute -bottom-6 left-6 flex items-center gap-2">
          <SqueegeeIcon className="w-9 h-9" />
          <span className="sticker-label inline-block px-3 py-1.5 sticker-tilt-l">
            <span className="label-mono text-ink">{t('annotation_weapon')}</span>
          </span>
        </div>

        <div className="absolute top-6 -right-2 hidden sm:flex items-center gap-2">
          <span className="sticker-label inline-block px-3 py-1.5 sticker-tilt-r">
            <span className="label-mono text-ink">{t('annotation_chill')}</span>
          </span>
          <SparkleIcon className="w-7 h-7" />
        </div>
      </motion.div>

      {/* 4 numbered trust points */}
      <div ref={ref} className="grid sm:grid-cols-2 gap-6">
        {points.map((p, i) => (
          <motion.div
            key={p.num}
            className={`sticker-card-sm ${p.tilt} p-6 relative`}
            initial={{opacity: 0, y: 30}}
            animate={inView ? {opacity: 1, y: 0} : {}}
            transition={{duration: 0.45, delay: i * 0.1, ease: [0.22, 1, 0.36, 1]}}
          >
            <span
              className="inline-flex w-9 h-9 rounded-full items-center justify-center font-display font-bold text-sm border-2.5 mb-3"
              style={{backgroundColor: p.bg, borderColor: '#111'}}
            >
              {p.num}
            </span>
            <span className="font-display font-bold text-xl uppercase text-ink block mb-1">
              {p.title}
            </span>
            <p className="font-sans text-sm text-ink/70 leading-relaxed">{p.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 flex items-center gap-3 max-w-md">
        <DoodleArrowIcon className="w-12 h-6 flex-shrink-0" />
        <p className="font-sans text-sm text-ink/60 italic">{t('closing')}</p>
      </div>
    </div>
  );
}
