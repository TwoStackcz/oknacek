'use client';
import {useState, useRef} from 'react';
import {motion, useInView} from 'framer-motion';
import {useTranslations} from 'next-intl';
import {SqueegeeIcon, SparkleIcon} from '@/components/ui/icons';

const WHATSAPP_NUMBER = '420XXXXXXXXX';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Ahoj Jirko, chci se objednat na mytí oken. Jsem z Prahy, mám [počet] oken. Kdy by se to dalo?'
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

const STEP_BG = ['var(--color-mint)', 'var(--color-yolk)', 'var(--color-sky)', 'var(--color-bubble)'];

export function BookingPanel() {
  const t = useTranslations('book');
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {once: true, margin: '-80px'});
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const steps = [t('step1'), t('step2'), t('step3'), t('step4')];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="pt-28 px-6 md:px-12 pb-16">
      <motion.div
        initial={{opacity: 0, y: 40}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.6, ease: [0.22, 1, 0.36, 1]}}
        className="mb-3"
      >
        <h1 className="font-display font-bold text-5xl md:text-7xl uppercase text-ink leading-[0.95]">{t('title')}</h1>
        <p className="font-sans text-ink/70 mt-3 max-w-md">{t('lead')}</p>
      </motion.div>

      {/* 4-step mini-process */}
      <motion.div
        ref={ref}
        className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
        initial={{opacity: 0, y: 20}}
        animate={inView ? {opacity: 1, y: 0} : {}}
        transition={{duration: 0.5, delay: 0.2}}
      >
        {steps.map((step, i) => (
          <div
            key={step}
            className="sticker-card-sm p-4 flex flex-col gap-1.5"
            style={{backgroundColor: STEP_BG[i]}}
          >
            <span className="font-display font-bold text-xs text-ink">{String(i + 1).padStart(2, '0')}</span>
            <span className="font-sans text-sm text-ink font-medium">{step}</span>
          </div>
        ))}
      </motion.div>

      {/* PRIMARY — WhatsApp */}
      <motion.div
        initial={{opacity: 0, y: 20}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.5, delay: 0.35}}
        className="mb-4"
      >
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-chunky btn-primary w-full py-5 text-sm"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          {t('whatsapp_cta')}
        </a>
      </motion.div>

      {/* Trust sticker */}
      <motion.div
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{delay: 0.45}}
        className="flex items-center gap-3 mb-10"
      >
        <SparkleIcon className="w-7 h-7 flex-shrink-0" />
        <p className="font-sans text-sm text-ink/70">{t('trust')}</p>
      </motion.div>

      {/* Divider */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex-1 h-0.5 bg-ink/15 rounded-full" />
        <span className="label-mono text-ink/50">{t('form_label')}</span>
        <div className="flex-1 h-0.5 bg-ink/15 rounded-full" />
      </div>

      {/* SECONDARY — form */}
      {sent ? (
        <motion.p
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          className="font-display font-bold text-sm uppercase text-ink sticker-card-sm p-4 inline-flex items-center gap-2"
          style={{backgroundColor: 'var(--color-mint)'}}
        >
          <SqueegeeIcon className="w-6 h-6" />
          {t('sent')}
        </motion.p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 sticker-card p-6">
          <input
            type="text"
            placeholder={t('placeholder_name')}
            required
            value={name}
            onChange={e => setName(e.target.value)}
            className="bg-glass rounded-2xl border-2.5 border-ink px-4 py-3 font-sans text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:border-hustle transition-colors"
          />
          <textarea
            placeholder={t('placeholder_message')}
            required
            rows={4}
            value={message}
            onChange={e => setMessage(e.target.value)}
            className="bg-glass rounded-2xl border-2.5 border-ink px-4 py-3 font-sans text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:border-hustle transition-colors resize-none"
          />
          <button type="submit" className="btn-chunky btn-secondary px-6 py-3 text-sm self-start">
            {t('submit')}
          </button>
        </form>
      )}
    </div>
  );
}
