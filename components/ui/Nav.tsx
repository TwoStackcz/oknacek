export function Nav({locale}: {locale: string}) {
  return <nav className="fixed top-0 left-0 right-0 z-50 h-12 bg-frame" data-locale={locale} />;
}
