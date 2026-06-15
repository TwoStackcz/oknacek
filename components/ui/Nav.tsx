'use client';
import {useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {useTranslations} from 'next-intl';
import {useRouter, usePathname, Link} from '@/i18n/navigation';
import Image from 'next/image';

interface NavProps {
  locale: string;
}

export function Nav({locale}: NavProps) {
  const t = useTranslations('nav');
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const switchLocale = (next: string) => {
    router.replace(pathname, {locale: next});
  };

  const links = [
    {href: '/galerie' as const, label: t('gallery')},
    {href: '/o-mne' as const, label: t('about')},
    {href: '/objednat' as const, label: t('book')},
  ];

  return (
    <nav className="fixed top-3 left-0 right-0 z-50 px-4 md:px-8">
      <div className="sticker-card-sm flex items-center justify-between px-4 md:px-5 py-2 bg-glass/95 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2.5 font-display text-xl uppercase text-ink hover:text-brand transition-colors tracking-wide">
          <Image src="/illustrations/logo.svg" alt="Okňáček" width={34} height={34} className="w-[34px] h-[34px] rounded-full border-2 border-ink" />
          OKŇÁČEK
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map(({href, label}) => (
            <Link
              key={href}
              href={href}
              className="font-sans text-sm font-semibold text-ink/80 hover:text-hustle transition-colors"
            >
              {label}
            </Link>
          ))}
          <a
            href="https://instagram.com/oknacek"
            target="_blank"
            rel="noopener noreferrer"
            className="label-mono text-brand hover:text-hustle transition-colors"
          >
            @oknacek
          </a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://wa.me/420XXXXXXXXX?text=Ahoj+Jirko%2C+chci+nacenit+okna."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-chunky btn-primary px-4 py-2 text-xs"
          >
            {t('whatsapp')}
          </a>

          <div className="label-mono flex items-center gap-1.5">
            <button
              onClick={() => switchLocale('cs')}
              className={locale === 'cs' ? 'text-ink font-bold' : 'text-smudge hover:text-ink transition-colors'}
            >
              CS
            </button>
            <span className="text-smudge">/</span>
            <button
              onClick={() => switchLocale('en')}
              className={locale === 'en' ? 'text-ink font-bold' : 'text-smudge hover:text-ink transition-colors'}
            >
              EN
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={t('menu')}
          aria-expanded={open}
          className="md:hidden flex flex-col items-center justify-center gap-1.5 w-9 h-9 -mr-1"
        >
          <motion.span
            className="block h-0.5 w-6 bg-ink rounded-full"
            animate={open ? {y: 8, rotate: 45} : {y: 0, rotate: 0}}
            transition={{duration: 0.25, ease: [0.22, 1, 0.36, 1]}}
          />
          <motion.span
            className="block h-0.5 w-6 bg-ink rounded-full"
            animate={{opacity: open ? 0 : 1, scale: open ? 0.4 : 1}}
            transition={{duration: 0.2}}
          />
          <motion.span
            className="block h-0.5 w-6 bg-ink rounded-full"
            animate={open ? {y: -8, rotate: -45} : {y: 0, rotate: 0}}
            transition={{duration: 0.25, ease: [0.22, 1, 0.36, 1]}}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{opacity: 0, y: -12, scale: 0.97}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: -12, scale: 0.97}}
            transition={{duration: 0.25, ease: [0.22, 1, 0.36, 1]}}
            className="md:hidden mt-2 sticker-card-sm flex flex-col gap-1 px-5 py-4 bg-glass overflow-hidden origin-top"
          >
            {links.map(({href, label}, i) => (
              <motion.div
                key={href}
                initial={{opacity: 0, x: -16}}
                animate={{opacity: 1, x: 0}}
                exit={{opacity: 0, x: -16}}
                transition={{duration: 0.2, delay: 0.05 + i * 0.05, ease: [0.22, 1, 0.36, 1]}}
              >
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="font-sans font-semibold text-ink hover:text-hustle transition-colors py-2 block"
                >
                  {label}
                </Link>
              </motion.div>
            ))}

            <motion.a
              href="https://instagram.com/oknacek"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              initial={{opacity: 0, x: -16}}
              animate={{opacity: 1, x: 0}}
              exit={{opacity: 0, x: -16}}
              transition={{duration: 0.2, delay: 0.2}}
              className="label-mono text-brand py-2 block"
            >
              @oknacek
            </motion.a>

            <motion.a
              href="https://wa.me/420XXXXXXXXX?text=Ahoj+Jirko%2C+chci+nacenit+okna."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: 10}}
              transition={{duration: 0.2, delay: 0.25, ease: [0.22, 1, 0.36, 1]}}
              className="btn-chunky btn-primary px-4 py-2.5 text-xs justify-center mt-2"
            >
              {t('whatsapp')}
            </motion.a>

            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              transition={{duration: 0.2, delay: 0.3}}
              className="label-mono flex items-center gap-1.5 mt-3"
            >
              <button
                onClick={() => switchLocale('cs')}
                className={locale === 'cs' ? 'text-ink font-bold' : 'text-smudge hover:text-ink transition-colors'}
              >
                CS
              </button>
              <span className="text-smudge">/</span>
              <button
                onClick={() => switchLocale('en')}
                className={locale === 'en' ? 'text-ink font-bold' : 'text-smudge hover:text-ink transition-colors'}
              >
                EN
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
