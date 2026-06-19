import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Ohana Labs',
  description: 'Small, careful apps from a one-person software studio.',
  metadataBase: new URL('https://www.ohanalabs.app'),
  alternates: {
    canonical: 'https://www.ohanalabs.app',
  },
  openGraph: {
    title: 'Ohana Labs',
    description: 'Small, careful apps from a one-person software studio.',
    url: 'https://www.ohanalabs.app',
    siteName: 'Ohana Labs',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Ohana Labs',
    description: 'Small, careful apps from a one-person software studio.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="paper-grain">{children}</body>
    </html>
  );
}