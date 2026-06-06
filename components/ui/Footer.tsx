'use client';
import {useTranslations} from 'next-intl';

export function Footer() {
  const t = useTranslations('footer');
  return (
    <footer className="border-t border-frame px-8 py-6 flex items-center justify-between mt-16">
      <span className="font-display text-sm uppercase text-ink tracking-widest">
        {t('rights')}
      </span>
      <span className="font-mono text-xs text-smudge">{t('tagline')}</span>
    </footer>
  );
}
