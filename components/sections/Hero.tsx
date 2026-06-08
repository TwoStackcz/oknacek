'use client';
import {motion} from 'framer-motion';
import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {BubbleIcon, SparkleIcon, SqueegeeIcon, DoodleArrowIcon} from '@/components/ui/icons';

export function Hero() {
  const t = useTranslations('home');

  return (
    <div className="relative overflow-hidden pt-32 pb-20 px-6 md:px-12">
      {/* Floating bubbles — purely decorative, ignored by SR */}
      <motion.div
        className="absolute top-28 left-[6%] hidden md:block"
        animate={{y: [0, -14, 0]}}
        transition={{duration: 5, repeat: Infinity, ease: 'easeInOut'}}
      >
        <BubbleIcon className="w-12 h-12" />
      </motion.div>
      <motion.div
        className="absolute bottom-16 left-[14%] hidden lg:block"
        animate={{y: [0, 12, 0]}}
        transition={{duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5}}
      >
        <BubbleIcon className="w-7 h-7 opacity-70" />
      </motion.div>
      <motion.div
        className="absolute top-40 right-[8%] hidden md:block"
        animate={{rotate: [0, 18, 0], scale: [1, 1.1, 1]}}
        transition={{duration: 4, repeat: Infinity, ease: 'easeInOut'}}
      >
        <SparkleIcon className="w-10 h-10" />
      </motion.div>

      <div className="relative flex flex-col md:flex-row md:items-center md:justify-center gap-12 lg:gap-20">
        {/* Left — copy */}
        <div className="flex flex-col items-center text-center w-full max-w-xl">
          <motion.div
            initial={{opacity: 0, rotate: -8, scale: 0.8}}
            animate={{opacity: 1, rotate: -4, scale: 1}}
            transition={{duration: 0.5, ease: [0.22, 1, 0.36, 1]}}
            className="sticker-label inline-block px-4 py-1.5 mb-6"
          >
            <span className="label-mono text-ink">{t('badge')}</span>
          </motion.div>

          <h1 className="font-display font-bold uppercase text-ink leading-[0.95] text-5xl sm:text-6xl lg:text-7xl">
            {t('headline_1').split(' ').map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-[0.22em]"
                initial={{opacity: 0, y: 36}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.5, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1]}}
              >
                {word}
              </motion.span>
            ))}
            <br />
            <motion.span
              className="inline-block text-hustle"
              initial={{opacity: 0, y: 36}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1]}}
            >
              {t('headline_2')}
            </motion.span>
          </h1>

          <motion.p
            className="font-sans text-ink/80 text-base sm:text-lg mt-6 max-w-md mx-auto leading-relaxed"
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.5, duration: 0.5}}
          >
            {t('subtitle')}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap justify-center gap-4"
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.62, duration: 0.5}}
          >
            <a
              href="https://wa.me/420XXXXXXXXX?text=Ahoj+Jirko%2C+chci+nacenit+okna."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chunky btn-primary px-7 py-3.5 text-sm"
            >
              <SqueegeeIcon className="w-5 h-5" />
              {t('cta')}
            </a>
            <Link href="/galerie" className="btn-chunky btn-secondary px-7 py-3.5 text-sm">
              {t('cta_secondary')}
            </Link>
          </motion.div>

          <motion.p
            className="label-mono text-ink/50 mt-6"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{delay: 0.8, duration: 0.5}}
          >
            {t('areas')}
          </motion.p>
        </div>

        {/* Right — sticker photo card */}
        <motion.div
          className="relative w-full max-w-sm md:max-w-md mx-auto md:mx-0 flex-shrink-0"
          initial={{opacity: 0, scale: 0.92, rotate: 4}}
          animate={{opacity: 1, scale: 1, rotate: 2}}
          transition={{duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1]}}
        >
          <div className="sticker-card overflow-hidden aspect-[4/5] relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.pexels.com/photos/7641359/pexels-photo-7641359.jpeg?auto=compress&cs=tinysrgb&w=900&h=1100&fit=crop"
              alt="Jirka při práci se stěrkou"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
          </div>

          {/* Sticker badges overlapping the photo */}
          <motion.div
            className="sticker-label absolute -top-5 -left-6 px-4 py-2 sticker-tilt-l"
            style={{backgroundColor: 'var(--color-mint)'}}
            initial={{opacity: 0, scale: 0.6}}
            animate={{opacity: 1, scale: 1}}
            transition={{delay: 0.8, duration: 0.4, ease: [0.34, 1.56, 0.64, 1]}}
          >
            <span className="label-mono text-ink">{t('sticker_age')}</span>
          </motion.div>

          <motion.div
            className="sticker-label absolute -bottom-5 -right-4 px-4 py-2 sticker-tilt-r"
            style={{backgroundColor: 'var(--color-bubble)'}}
            initial={{opacity: 0, scale: 0.6}}
            animate={{opacity: 1, scale: 1}}
            transition={{delay: 0.95, duration: 0.4, ease: [0.34, 1.56, 0.64, 1]}}
          >
            <span className="label-mono text-ink">{t('sticker_clean')}</span>
          </motion.div>

          <motion.div
            className="absolute top-1/3 -right-10 hidden sm:flex items-center gap-2"
            initial={{opacity: 0, x: -10}}
            animate={{opacity: 1, x: 0}}
            transition={{delay: 1.1, duration: 0.4}}
          >
            <DoodleArrowIcon className="w-14 h-7 -scale-x-100" />
            <span className="font-display text-xs uppercase text-ink rotate-3 max-w-[6rem] leading-tight">
              {t('sticker_weapon')}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
