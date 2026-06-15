'use client';
import {motion} from 'framer-motion';
import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {SqueegeeIcon} from '@/components/ui/icons';

export function Hero() {
  const t = useTranslations('home');

  return (
    <section className="relative overflow-hidden pt-28 pb-12 md:pb-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_0.85fr] gap-10 lg:gap-14 items-center">
        {/* Copy */}
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45}}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5"
          >
            <span className="stamp-tag px-3 py-1 rotate-0 bg-yolk">
              <span className="label-mono text-ink">{t('badge')}</span>
            </span>
            <span className="label-mono text-smudge">{t('social_proof')}</span>
          </motion.div>

          <h1 className="font-display uppercase text-ink leading-[0.88] text-[clamp(3.2rem,9vw,5.5rem)]">
            <motion.span
              className="block"
              initial={{opacity: 0, y: 28}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1]}}
            >
              {t('headline_1')}
            </motion.span>
            <motion.span
              className="block text-hustle mt-1"
              initial={{opacity: 0, y: 28}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1]}}
            >
              {t('headline_2')}
            </motion.span>
          </h1>

          <motion.p
            className="font-sans text-ink/80 text-base md:text-lg mt-5 max-w-lg leading-relaxed"
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.28, duration: 0.45}}
          >
            {t('subtitle')}
          </motion.p>

          <motion.ul
            className="mt-6 space-y-2 font-sans text-sm text-ink/75"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{delay: 0.38, duration: 0.45}}
          >
            <li className="flex items-start gap-2">
              <span aria-hidden="true">💧</span>
              <span>{t('bio_line1')}</span>
            </li>
            <li className="flex items-start gap-2">
              <span aria-hidden="true">💵</span>
              <span>{t('bio_line2')}</span>
            </li>
          </motion.ul>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.48, duration: 0.45}}
          >
            <a
              href="https://wa.me/420XXXXXXXXX?text=Ahoj+Jirko%2C+chci+nacenit+okna."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chunky btn-primary px-6 py-3.5 text-sm"
            >
              <SqueegeeIcon className="w-5 h-5" />
              {t('cta')}
            </a>
            <Link href="/objednat" className="btn-chunky btn-secondary px-6 py-3.5 text-sm">
              {t('cta_secondary')}
            </Link>
            <a
              href="https://instagram.com/oknacek"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chunky btn-brand px-6 py-3.5 text-sm"
            >
              {t('cta_instagram')}
            </a>
          </motion.div>

          <motion.p
            className="label-mono text-smudge mt-6"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{delay: 0.58, duration: 0.45}}
          >
            {t('areas')}
          </motion.p>
        </div>

        {/* Reel frame */}
        <motion.div
          className="order-1 lg:order-2 relative mx-auto w-full max-w-[320px] lg:max-w-none"
          initial={{opacity: 0, y: 20, rotate: 1.5}}
          animate={{opacity: 1, y: 0, rotate: 1.5}}
          transition={{duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1]}}
        >
          <div className="relative aspect-[9/14] rounded-[1.35rem] border-[2.5px] border-ink overflow-hidden shadow-sticker-lg bg-night">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.pexels.com/photos/7641359/pexels-photo-7641359.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop"
              alt={t('hero_image_alt')}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/10" />

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <span className="label-mono text-glass/90 bg-ink/35 px-2 py-1 rounded-md backdrop-blur-sm">
                @oknacek
              </span>
              <span className="stamp-tag px-2 py-0.5 text-[0.6rem] bg-hustle text-glass rotate-0 border-glass/30">
                <span className="label-mono text-glass">{t('reel_badge')}</span>
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
              <p className="reel-caption text-glass mb-3">{t('reel_caption')}</p>
              <div className="flex flex-wrap gap-2">
                <span className="stamp-tag px-2.5 py-1 bg-mint rotate-0 text-[0.65rem]">
                  <span className="label-mono text-ink">{t('sticker_age')}</span>
                </span>
                <span className="stamp-tag px-2.5 py-1 bg-yolk rotate-1 text-[0.65rem]">
                  <span className="label-mono text-ink">{t('sticker_clean')}</span>
                </span>
              </div>
            </div>
          </div>

          <div
            className="absolute -bottom-4 -left-3 md:-left-6 stamp-tag px-4 py-2 bg-glass rotate-[-3deg] hidden sm:block"
            aria-hidden="true"
          >
            <span className="font-display text-lg uppercase text-ink leading-none">{t('sticker_weapon')}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
