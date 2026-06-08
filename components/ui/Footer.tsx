'use client';
import {useTranslations} from 'next-intl';
import Image from 'next/image';

export function Footer() {
  const t = useTranslations('footer');
  return (
    <footer className="px-6 md:px-12 py-10 mt-8">
      <div className="sticker-card-sm flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-5" style={{backgroundColor: 'var(--color-yolk)'}}>
        <span className="flex items-center gap-2 font-display font-bold text-base uppercase text-ink">
          <Image src="/illustrations/logo.png" alt="Okňáček" width={28} height={28} className="w-7 h-7 rounded-full border-2.5 border-ink" />
          {t('rights')}
        </span>
        <span className="label-mono text-ink/70">{t('tagline')}</span>
      </div>
    </footer>
  );
}
