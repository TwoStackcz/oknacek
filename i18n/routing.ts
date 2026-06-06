import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['cs', 'en'],
  defaultLocale: 'cs',
  pathnames: {
    '/': '/',
    '/o-mne': {
      cs: '/o-mne',
      en: '/about',
    },
    '/galerie': {
      cs: '/galerie',
      en: '/gallery',
    },
    '/objednat': {
      cs: '/objednat',
      en: '/book',
    },
    '/kontakt': {
      cs: '/kontakt',
      en: '/contact',
    },
  },
});

export type Locale = (typeof routing.locales)[number];
