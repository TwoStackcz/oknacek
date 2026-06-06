'use client';
import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {BeforeAfter} from '@/components/ui/BeforeAfter';

interface GalleryItem {
  before: string;
  after: string;
  label: string;
}

const ITEMS: GalleryItem[] = [];

export function GalleryGrid() {
  const t = useTranslations('gallery');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const PLACEHOLDER_COUNT = 6;

  return (
    <div className="pt-24 px-8 pb-16">
      <h1 className="font-display text-5xl md:text-7xl uppercase text-ink mb-12">{t('title')}</h1>

      {ITEMS.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-frame">
          {Array.from({length: PLACEHOLDER_COUNT}).map((_, i) => (
            <div key={i} className="bg-concrete aspect-[4/3] flex items-center justify-center">
              <span className="font-mono text-xs text-smudge uppercase tracking-widest">{t('empty')}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-frame">
          {ITEMS.map((item, i) => (
            <button
              key={i}
              className="bg-glass focus:outline-none focus:ring-2 focus:ring-hustle"
              onClick={() => setLightbox(item)}
            >
              <BeforeAfter
                before={item.before}
                after={item.after}
                altBefore={t('before')}
                altAfter={t('after')}
              />
            </button>
          ))}
        </div>
      )}

      {lightbox && (
        <div
          className="fixed inset-0 bg-ink/90 z-50 flex items-center justify-center p-8"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <div className="w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <BeforeAfter
              before={lightbox.before}
              after={lightbox.after}
              altBefore={t('before')}
              altAfter={t('after')}
            />
            <button
              className="mt-4 font-mono text-xs text-glass uppercase tracking-widest hover:text-hustle transition-colors"
              onClick={() => setLightbox(null)}
            >
              ✕ {t('close')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
