import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';

export function TeaserCards() {
  const t = useTranslations('teasers');

  const cards = [
    {key: 'about' as const, href: '/o-mne' as const},
    {key: 'gallery' as const, href: '/galerie' as const},
    {key: 'book' as const, href: '/objednat' as const},
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 border-t border-frame">
      {cards.map(({key, href}) => (
        <Link
          key={key}
          href={href}
          className="group p-8 border-b md:border-b-0 md:border-r border-frame last:border-r-0 flex flex-col gap-2 hover:bg-concrete transition-colors"
        >
          <span className="font-display text-2xl uppercase text-ink group-hover:text-hustle transition-colors">
            {t(`${key}.label`)}
          </span>
          <span className="font-mono text-xs text-smudge uppercase tracking-widest">
            {t(`${key}.desc`)}
          </span>
          <span className="font-mono text-xs text-hustle mt-auto">→</span>
        </Link>
      ))}
    </section>
  );
}
