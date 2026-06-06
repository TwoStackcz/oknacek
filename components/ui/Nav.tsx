'use client';
import Link from 'next/link';
import {useTranslations} from 'next-intl';
import {useRouter, usePathname} from 'next-intl/navigation';

interface NavProps {
  locale: string;
}

export function Nav({locale}: NavProps) {
  const t = useTranslations('nav');
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (next: string) => {
    router.replace(pathname, {locale: next});
  };

  const links = [
    {href: '/' as const, label: t('home')},
    {href: '/o-mne' as const, label: t('about')},
    {href: '/galerie' as const, label: t('gallery')},
    {href: '/objednat' as const, label: t('book')},
    {href: '/kontakt' as const, label: t('contact')},
  ];

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 flex items-center justify-between px-8 py-3 bg-glass border-b border-frame">
      <Link href="/" className="font-display text-lg uppercase text-ink tracking-widest hover:text-hustle transition-colors">
        OKŇÁČEK
      </Link>

      <div className="hidden md:flex items-center gap-6">
        {links.map(({href, label}) => (
          <Link
            key={href}
            href={href}
            className="font-mono text-xs uppercase tracking-widest text-ink hover:text-hustle transition-colors"
          >
            {label}
          </Link>
        ))}
      </div>

      <div className="font-mono text-xs flex items-center gap-1">
        <button
          onClick={() => switchLocale('cs')}
          className={locale === 'cs' ? 'text-ink font-bold' : 'text-smudge hover:text-ink transition-colors'}
        >
          CS
        </button>
        <span className="text-smudge">|</span>
        <button
          onClick={() => switchLocale('en')}
          className={locale === 'en' ? 'text-ink font-bold' : 'text-smudge hover:text-ink transition-colors'}
        >
          EN
        </button>
      </div>
    </nav>
  );
}
