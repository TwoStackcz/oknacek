'use client';
import {useRef, useState} from 'react';
import {motion, useInView} from 'framer-motion';
import {useTranslations} from 'next-intl';
import {BeforeAfter} from '@/components/ui/BeforeAfter';
import {SparkleIcon, HappyWindowIcon} from '@/components/ui/icons';

interface GalleryItem {
  before: string;
  after: string;
  label: string;
}

const BASE = 'https://images.pexels.com/photos/';
const PARAMS = '/pexels-photo-';
const Q = '.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop';

// before = after = same URL. Sepia filter on left side simulates dirty glass.
const makeItem = (id: string, label: string): GalleryItem => ({
  before: `${BASE}${id}${PARAMS}${id}${Q}`,
  after:  `${BASE}${id}${PARAMS}${id}${Q}`,
  label,
});

const ITEMS: GalleryItem[] = [
  makeItem('37440103', 'Mytí skleněné budovy'),
  makeItem('26935835', 'Komerční objekt'),
  makeItem('9462093',  'Interiérové okno'),
  makeItem('7641359',  'Ruční leštění'),
  makeItem('31435403', 'Mytí squeegee'),
  makeItem('7641006',  'Rodinný dům'),
];

const TILTS = ['rotate-[-1.5deg]', 'rotate-[1.5deg]', 'rotate-[-1deg]', 'rotate-[1deg]', 'rotate-[-1.5deg]', 'rotate-[1.5deg]'];

const PLACEHOLDER_COUNT = 6;

function PlaceholderTile({index, label}: {index: number; label: string}) {
  return (
    <motion.div
      className={`sticker-card-sm aspect-[4/3] flex flex-col items-center justify-center gap-3 relative overflow-hidden group cursor-default ${TILTS[index % TILTS.length]}`}
      whileHover={{rotate: 0}}
      transition={{duration: 0.3}}
    >
      <HappyWindowIcon className="w-12 h-12 opacity-70" />
      <span className="label-mono text-ink/50 text-center px-4">{label}</span>
      <span className="font-display font-bold text-3xl text-ink/10 absolute top-3 left-4 select-none">
        {String(index + 1).padStart(2, '0')}
      </span>
    </motion.div>
  );
}

export function GalleryGrid() {
  const t = useTranslations('gallery');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, {once: true, margin: '-60px'});

  return (
    <div className="pt-28 px-6 md:px-12 pb-16">
      <motion.div
        initial={{opacity: 0, y: 40}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.6, ease: [0.22, 1, 0.36, 1]}}
        className="mb-3"
      >
        <span className="sticker-label inline-flex items-center gap-2 px-4 py-1.5 mb-4 sticker-tilt-l">
          <SparkleIcon className="w-4 h-4" />
          <span className="label-mono text-ink">{t('badge')}</span>
        </span>
        <h1 className="font-display font-bold text-5xl md:text-7xl uppercase text-ink leading-[0.95]">
          {t('title')}
        </h1>
        <p className="font-sans text-ink/70 mt-3 max-w-md">{t('subtitle')}</p>
      </motion.div>

      <div ref={gridRef} className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {ITEMS.length === 0
          ? Array.from({length: PLACEHOLDER_COUNT}).map((_, i) => (
              <motion.div
                key={i}
                initial={{opacity: 0, scale: 0.95}}
                animate={inView ? {opacity: 1, scale: 1} : {opacity: 0, scale: 0.95}}
                transition={{duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1]}}
              >
                <PlaceholderTile index={i} label={t('empty')} />
              </motion.div>
            ))
          : ITEMS.map((item, i) => (
              <motion.button
                key={i}
                className={`sticker-card-sm overflow-hidden focus:outline-none focus:ring-2 focus:ring-hustle ${TILTS[i % TILTS.length]}`}
                whileHover={{rotate: 0}}
                onClick={() => setLightbox(item)}
                initial={{opacity: 0, scale: 0.95}}
                animate={inView ? {opacity: 1, scale: 1} : {opacity: 0, scale: 0.95}}
                transition={{duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1]}}
              >
                <BeforeAfter
                  before={item.before}
                  after={item.after}
                  altBefore={t('before')}
                  altAfter={t('after')}
                />
              </motion.button>
            ))}
      </div>

      {lightbox && (
        <motion.div
          className="fixed inset-0 bg-ink/90 z-50 flex items-center justify-center p-8"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
        >
          <motion.div
            className="w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
            initial={{scale: 0.95, y: 20}}
            animate={{scale: 1, y: 0}}
            transition={{duration: 0.3, ease: [0.22, 1, 0.36, 1]}}
          >
            <div className="sticker-card overflow-hidden">
              <BeforeAfter
                before={lightbox.before}
                after={lightbox.after}
                altBefore={t('before')}
                altAfter={t('after')}
              />
            </div>
            <button
              className="mt-4 btn-chunky btn-secondary px-5 py-2.5 text-xs"
              onClick={() => setLightbox(null)}
            >
              ✕ {t('close')}
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
