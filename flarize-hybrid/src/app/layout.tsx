import type { Metadata, Viewport } from 'next';
import { env } from '@/shared/config/env';
import { dmSans, switzer } from '@/shared/config/fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(env.SITE_URL),
  title: { default: 'Flarize', template: '%s | Flarize' },
  description: 'Solar energy for Kerala homes and businesses.',
  openGraph: { siteName: 'Flarize', type: 'website', locale: 'en_IN' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#074A4D',
  viewportFit: 'cover',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${switzer.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
