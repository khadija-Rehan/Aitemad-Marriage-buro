import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { connection } from 'next/server';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'Aitemad Marriage Consultancy | Trusted Rishta & Matchmaking in Lahore',
  description:
    'Aitemad Marriage Consultancy (Proprietor: Mr. Rehan) — Trusted Pakistani rishta and matchmaking service in Lahore for boys and girls of all ages.',
  keywords: [
    'Aitemad Marriage Consultancy',
    'rishta Lahore',
    'marriage consultancy Garhi Shahu',
    'Pakistani matchmaking',
    'matrimonial consultancy Lahore',
    'verified rishtay',
    'Mr Rehan',
  ],
  authors: [{ name: 'Aitemad Marriage Consultancy' }],
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await connection();
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
