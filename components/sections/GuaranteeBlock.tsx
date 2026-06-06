import {useTranslations} from 'next-intl';

export function GuaranteeBlock() {
  const t = useTranslations('guarantee');
  return (
    <section className="border-t border-frame px-8 py-16 grid md:grid-cols-2 gap-8">
      <div>
        <h2 className="font-display text-4xl uppercase text-ink mb-4">{t('title')}</h2>
        <p className="font-sans text-ink leading-relaxed">{t('body')}</p>
      </div>
      <div className="border border-frame p-6 flex items-center">
        <p className="font-mono text-sm text-ink leading-relaxed">
          ⭐ {t('badge')}
        </p>
      </div>
    </section>
  );
}
