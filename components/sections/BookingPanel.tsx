'use client';
import {useEffect} from 'react';
import {useTranslations} from 'next-intl';
import Cal, {getCalApi} from '@calcom/embed-react';

const WHATSAPP_NUMBER = '420XXXXXXXXX';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Ahoj Jirko, chci se objednat na mytí oken. Jsem z Prahy, mám [počet] oken. Kdy by se to dalo?'
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

const CAL_LINK = 'oknacek/myti-oken';

export function BookingPanel() {
  const t = useTranslations('book');

  useEffect(() => {
    (async () => {
      const cal = await getCalApi({namespace: 'oknacek'});
      cal('ui', {
        theme: 'light',
        styles: {
          branding: {brandColor: '#FF6B00'},
        },
        hideEventTypeDetails: false,
      });
    })();
  }, []);

  return (
    <div className="pt-24 px-8 pb-16 max-w-3xl mx-auto">
      <h1 className="font-display text-5xl md:text-7xl uppercase text-ink mb-4">{t('title')}</h1>
      <p className="font-mono text-xs text-smudge uppercase tracking-widest mb-8">{t('cal_note')}</p>

      <div className="border border-frame mb-8">
        <Cal
          namespace="oknacek"
          calLink={CAL_LINK}
          style={{width: '100%', height: '600px', overflow: 'scroll'}}
          config={{layout: 'month_view'}}
        />
      </div>

      <div className="flex items-center gap-4 my-8">
        <div className="flex-1 h-px bg-frame" />
        <span className="font-mono text-xs text-smudge uppercase">{t('or')}</span>
        <div className="flex-1 h-px bg-frame" />
      </div>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full bg-hustle text-glass font-mono text-sm uppercase tracking-widest text-center py-4 hover:bg-ink transition-colors"
      >
        {t('whatsapp_cta')} →
      </a>

      <div className="mt-12 border-t border-frame pt-8">
        <h2 className="font-display text-2xl uppercase text-ink mb-4">{t('pricing_title')}</h2>
        <p className="font-sans text-ink leading-relaxed">{t('pricing_body')}</p>
      </div>
    </div>
  );
}
