import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Okňáček — čistím okna od sr*ček',
  description: 'Profesionální mytí oken v Praze a okolí. Rámy, sklo, parapety.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="cs">
      <body>{children}</body>
    </html>
  );
}
