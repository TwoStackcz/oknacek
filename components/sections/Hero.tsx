'use client';
import {useRef} from 'react';
import {useScroll, useTransform, motion} from 'framer-motion';
import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';

export function Hero() {
  const t = useTranslations('home');
  const ref = useRef<HTMLDivElement>(null);
  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);

  return (
    <div ref={ref} className="relative h-screen overflow-hidden">
      {/* Background scrolls at 0.6x speed */}
      <motion.div className="absolute inset-0" style={{y}}>
        <div className="w-full h-full bg-concrete flex items-center justify-center">
          {/* Placeholder: replace with <Image src="/images/jirka.jpg" alt="Jirka" fill className="object-cover" /> */}
          <span className="font-mono text-smudge text-sm tracking-widest uppercase">[foto]</span>
        </div>
      </motion.div>

      {/* Anthracite window frame — fixed overlay */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 h-16 bg-frame" />
        {/* Bottom bar */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-frame" />
        {/* Left bar */}
        <div className="absolute top-16 bottom-16 left-0 w-6 bg-frame" />
        {/* Right bar */}
        <div className="absolute top-16 bottom-16 right-0 w-6 bg-frame" />
        {/* Horizontal cross bar */}
        <div className="absolute left-6 right-6 top-1/2 h-px bg-frame -translate-y-1/2" />
        {/* Vertical cross bar */}
        <div className="absolute top-16 bottom-16 left-1/2 w-px bg-frame -translate-x-1/2" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-16">
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-ink leading-none">
          {t('tagline')}
        </h1>
        <p className="font-mono text-xs text-ink mt-4 uppercase tracking-[0.3em]">
          {t('subtitle')}
        </p>
        <Link
          href="/objednat"
          className="mt-8 bg-hustle text-glass font-mono text-xs uppercase tracking-widest px-6 py-3 hover:bg-ink transition-colors"
        >
          {t('cta')}
        </Link>
      </div>
    </div>
  );
}
