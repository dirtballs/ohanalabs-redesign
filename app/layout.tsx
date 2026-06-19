import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Ohana Labs',
  description: 'Focused iPhone apps from a small studio.',
  metadataBase: new URL('https://www.ohanalabs.app'),
  alternates: { canonical: 'https://www.ohanalabs.app' },
  openGraph: {
    title: 'Ohana Labs',
    description: 'Focused iPhone apps from a small studio.',
    url: 'https://www.ohanalabs.app',
    siteName: 'Ohana Labs',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Ohana Labs',
    description: 'Focused iPhone apps from a small studio.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}