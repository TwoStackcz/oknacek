'use client';
import {useRef} from 'react';
import {motion, useInView} from 'framer-motion';
import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {DoodleArrowIcon} from '@/components/ui/icons';

export function HowItWorks() {
  const t = useTranslations('howItWorks');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, {once: true, margin: '-80px'});

  const steps = [
    {num: t('step1_num'), title: t('step1_title'), desc: t('step1_desc')},
    {num: t('step2_num'), title: t('step2_title'), desc: t('step2_desc')},
    {num: t('step3_num'), title: t('step3_title'), desc: t('step3_desc')},
    {num: t('step4_num'), title: t('step4_title'), desc: t('step4_desc')},
  ];

  return (
    <section ref={ref} className="px-6 md:px-12 py-16">
      <div>
        <motion.h2
          className="font-display font-bold text-4xl md:text-5xl uppercase text-ink mb-12"
          initial={{opacity: 0, y: 20}}
          animate={inView ? {opacity: 1, y: 0} : {}}
          transition={{duration: 0.5, ease: [0.22, 1, 0.36, 1]}}
        >
          {t('title')}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="relative"
              initial={{opacity: 0, y: 30}}
              animate={inView ? {opacity: 1, y: 0} : {}}
              transition={{duration: 0.45, delay: i * 0.1, ease: [0.22, 1, 0.36, 1]}}
            >
              <div className="sticker-card p-6 flex flex-col gap-3 h-full">
                <span className="sticker-label inline-flex w-10 h-10 items-center justify-center font-display font-bold text-sm sticker-tilt-l">
                  {step.num}
                </span>
                <span className="font-display font-bold text-xl uppercase text-ink mt-2">
                  {step.title}
                </span>
                <p className="font-sans text-sm text-ink/70 leading-relaxed">{step.desc}</p>
              </div>

              {i < steps.length - 1 && (
                <DoodleArrowIcon className="hidden md:block w-12 h-6 absolute top-1/2 -right-9 -translate-y-1/2 z-10" />
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={{opacity: 0}}
          animate={inView ? {opacity: 1} : {}}
          transition={{duration: 0.5, delay: 0.5}}
        >
          <a
            href="https://wa.me/420XXXXXXXXX?text=Ahoj+Jirko%2C+chci+nacenit+okna."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-chunky btn-primary px-6 py-3 text-sm"
          >
            {t('cta_whatsapp')}
          </a>
          <Link href="/kontakt" className="btn-chunky btn-secondary px-6 py-3 text-sm">
            {t('cta_form')}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
