import {useTranslations} from 'next-intl';
import {ContactForm} from '@/components/sections/ContactForm';

export default function ContactPage() {
  const t = useTranslations('contact');
  return (
    <div className="pt-24 px-8 pb-16">
      <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <h1 className="font-display text-5xl md:text-6xl uppercase text-ink mb-8">{t('title')}</h1>
          <div className="flex flex-col gap-4 font-mono text-sm">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-smudge uppercase tracking-widest">{t('area')}</span>
              <span className="text-ink">Praha + okolí</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-smudge uppercase tracking-widest">{t('instagram')}</span>
              <a
                href="https://instagram.com/oknacek"
                target="_blank"
                rel="noopener noreferrer"
                className="text-hustle hover:text-ink transition-colors"
              >
                @oknacek
              </a>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
