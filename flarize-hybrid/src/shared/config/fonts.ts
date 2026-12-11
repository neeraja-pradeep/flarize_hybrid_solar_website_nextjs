import { DM_Sans } from 'next/font/google';
import localFont from 'next/font/local';

/** Switzer: the Flarize UI face (self-hosted variable font). */
export const switzer = localFont({
  src: '../fonts/switzer-variable.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  variable: '--font-switzer',
});

/** DM Sans: used only for the Flarize wordmark. */
export const dmSans = DM_Sans({
  subsets: ['latin'],
  axes: ['opsz'],
  display: 'swap',
  variable: '--font-dm-sans',
});
