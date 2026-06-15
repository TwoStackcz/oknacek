'use client';
import {useTranslations} from 'next-intl';
import Image from 'next/image';
import {Link} from '@/i18n/navigation';

export function Footer() {
  const t = useTranslations('footer');
  return (
    <footer className="section-night px-6 md:px-12 py-12 mt-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
        <div>
          <span className="flex items-center gap-2.5 font-display text-2xl uppercase text-glass tracking-wide">
            <Image src="/illustrations/logo.svg" alt="Okňáček" width={32} height={32} className="w-8 h-8 rounded-full border-2 border-glass/40" />
            {t('rights')}
          </span>
          <p className="font-sans text-glass/70 mt-3 max-w-sm leading-relaxed">{t('tagline')}</p>
          <p className="label-mono text-glass/45 mt-4">{t('area')}</p>
        </div>

        <div className="flex flex-col gap-3 md:items-end">
          <a
            href="https://instagram.com/oknacek"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-chunky btn-brand px-5 py-2.5 text-xs w-fit"
          >
            {t('instagram')}
          </a>
          <a
            href="https://wa.me/420XXXXXXXXX?text=Ahoj+Jirko%2C+chci+nacenit+okna."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-chunky btn-primary px-5 py-2.5 text-xs w-fit"
          >
            {t('whatsapp')}
          </a>
          <Link href="/objednat" className="font-sans text-sm text-glass/70 hover:text-glass transition-colors md:text-right">
            {t('book')} →
          </Link>
        </div>
      </div>
    </footer>
  );
}
