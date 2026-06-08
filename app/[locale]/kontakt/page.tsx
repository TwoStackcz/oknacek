'use client';
import {motion} from 'framer-motion';
import {useTranslations} from 'next-intl';
import {ContactForm} from '@/components/sections/ContactForm';
import {BubbleIcon, BucketIcon, SparkleIcon, HappyWindowIcon} from '@/components/ui/icons';

const ICONS = [BucketIcon, HappyWindowIcon, BubbleIcon, SparkleIcon];
const BG = ['var(--color-mint)', 'var(--color-yolk)', 'var(--color-sky)', 'var(--color-bubble)'];

export default function ContactPage() {
  const t = useTranslations('contact');

  const infoBlocks = [
    {label: t('info_area'), value: t('area')},
    {label: t('instagram_label'), value: '@oknacek', href: 'https://instagram.com/oknacek'},
    {label: t('info_phone'), value: '+420 XXX XXX XXX'},
    {label: t('info_response'), value: t('info_response_value')},
  ];

  return (
    <div className="px-6 md:px-12 pt-28 pb-16">
      <motion.div
        className="mb-12"
        initial={{opacity: 0, y: 30}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.5, ease: [0.22, 1, 0.36, 1]}}
      >
        <h1 className="font-display font-bold text-6xl md:text-8xl uppercase text-ink leading-[0.9]">
          {t('title')}
        </h1>
        <p className="font-sans text-ink/70 mt-4 max-w-md">{t('sublead')}</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left — contact info */}
        <motion.div
          className="flex flex-col gap-6"
          initial={{opacity: 0, x: -30}}
          animate={{opacity: 1, x: 0}}
          transition={{duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1]}}
        >
          <div className="grid grid-cols-2 gap-4">
            {infoBlocks.map(({label, value, href}, i) => {
              const Icon = ICONS[i];
              return (
                <div key={label} className="sticker-card-sm p-5 flex flex-col gap-2">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center border-2.5"
                    style={{backgroundColor: BG[i], borderColor: '#111'}}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="label-mono text-ink/50">{label}</span>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="font-display font-bold text-sm text-hustle hover:text-ink transition-colors">
                      {value}
                    </a>
                  ) : (
                    <span className="font-display font-bold text-sm text-ink">{value}</span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="sticker-card sticker-tilt-l p-5" style={{backgroundColor: 'var(--color-yolk)'}}>
            <p className="font-sans text-sm text-ink leading-relaxed">{t('callout')}</p>
          </div>
        </motion.div>

        {/* Right — form */}
        <motion.div
          className="sticker-card p-6 md:p-8"
          initial={{opacity: 0, x: 30}}
          animate={{opacity: 1, x: 0}}
          transition={{duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1]}}
        >
          <p className="label-mono text-ink/50 mb-5">{t('form_label')}</p>
          <ContactForm />
        </motion.div>
      </div>
    </div>
  );
}
