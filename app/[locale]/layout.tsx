import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import {Nav} from '@/components/ui/Nav';
import {Footer} from '@/components/ui/Footer';
import {HustleProgressBar} from '@/components/ui/HustleProgressBar';
import {DirtyScrollOverlay} from '@/components/ui/DirtyScrollOverlay';

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;

  if (!(routing.locales as readonly string[]).includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <HustleProgressBar />
      <DirtyScrollOverlay />
      <div className="flex flex-col min-h-screen">
        <Nav locale={locale} />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </NextIntlClientProvider>
  );
}
