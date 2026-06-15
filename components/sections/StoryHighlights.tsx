'use client';
import {useRef} from 'react';
import {motion, useInView} from 'framer-motion';
import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';

const HIGHLIGHTS = [
  {key: 'work', href: '/galerie' as const, emoji: '🧽', ring: 'from-hustle to-brand'},
  {key: 'celebrity', href: '/galerie' as const, emoji: '⭐', ring: 'from-yolk to-hustle'},
  {key: 'questions', href: '/kontakt' as const, emoji: '💬', ring: 'from-sky to-mint'},
  {key: 'about', href: '/o-mne' as const, emoji: '🧑', ring: 'from-brand to-sky'},
  {key: 'book', href: '/objednat' as const, emoji: '✉️', ring: 'from-mint to-brand'},
];

export function StoryHighlights() {
  const t = useTranslations('highlights');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, {once: true, margin: '-60px'});

  return (
    <section ref={ref} className="px-6 md:px-12 py-10 border-y border-ink/10 bg-glass/60">
      <motion.p
        className="label-mono text-smudge mb-6 text-center md:text-left"
        initial={{opacity: 0}}
        animate={inView ? {opacity: 1} : {}}
        transition={{duration: 0.4}}
      >
        {t('label')}
      </motion.p>

      <div className="flex gap-5 md:gap-8 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-none">
        {HIGHLIGHTS.map(({key, href, emoji}, i) => (
          <motion.div
            key={key}
            initial={{opacity: 0, y: 16}}
            animate={inView ? {opacity: 1, y: 0} : {}}
            transition={{duration: 0.4, delay: i * 0.06, ease: [0.22, 1, 0.36, 1]}}
            className="flex-shrink-0 snap-start"
          >
            <Link href={href} className="group flex flex-col items-center gap-2.5 w-[4.75rem] md:w-[5.5rem]">
              <div className="story-ring group-hover:scale-[1.03] transition-transform duration-200">
                <div className="story-ring-inner">
                  <div className="w-[4.25rem] h-[4.25rem] md:w-[5rem] md:h-[5rem] rounded-full border-2 border-ink bg-paper flex items-center justify-center text-2xl md:text-3xl">
                    {emoji}
                  </div>
                </div>
              </div>
              <span className="font-sans text-[0.68rem] md:text-xs font-semibold text-ink text-center leading-tight group-hover:text-brand transition-colors">
                {t(key)}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
