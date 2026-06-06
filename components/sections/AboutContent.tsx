import {useTranslations} from 'next-intl';

export function AboutContent() {
  const t = useTranslations('about');
  return (
    <div className="pt-24 px-8 pb-16 max-w-4xl mx-auto">
      <h1 className="font-display text-5xl md:text-7xl uppercase text-ink mb-12">{t('title')}</h1>

      {/* Revenue stat block */}
      <div className="border border-frame p-6 mb-12 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <span className="font-mono text-xs text-smudge uppercase tracking-widest">{t('revenue_label')}</span>
        <span className="font-display text-4xl md:text-6xl text-hustle">{t('revenue_value')}</span>
      </div>

      {/* Story paragraphs — 2-column grid */}
      <div className="grid md:grid-cols-2 gap-px bg-frame">
        {(['intro', 'windows', 'sport', 'reliable'] as const).map((key) => (
          <div key={key} className="bg-glass p-6">
            <p className="font-sans text-ink leading-relaxed">{t(key)}</p>
          </div>
        ))}
      </div>

      {/* Photo placeholder */}
      <div className="mt-12 h-64 bg-concrete border border-frame flex items-center justify-center">
        <span className="font-mono text-xs text-smudge uppercase tracking-widest">[foto]</span>
      </div>
    </div>
  );
}
