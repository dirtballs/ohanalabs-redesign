import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Use | Ohana Labs',
  description: 'Terms of use for the Ohana Labs website and apps.',
  alternates: { canonical: 'https://www.ohanalabs.app/terms' },
};

const sections = [
  { title: 'Use of the site', body: 'You may use the Ohana Labs website for lawful purposes only. You agree not to misuse the site, interfere with its operation, or attempt unauthorized access to any part of the service.' },
  { title: 'Product information', body: 'We aim to keep information about our apps accurate and current, but features, availability, and timelines may change as products evolve.' },
  { title: 'No medical advice', body: 'Any health-related app information presented on this site is for general informational purposes only and does not replace professional medical advice, diagnosis, or treatment.' },
  { title: 'Intellectual property', body: 'The content, branding, design, and software on this site are owned by Ohana Labs LLC unless otherwise noted. You may not copy or reuse them beyond normal personal browsing without permission.' },
  { title: 'Contact', body: 'Questions about these terms can be sent to support@ohanalabs.app.' },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-bg">
      <nav className="sticky top-0 z-50 border-b border-line/50 bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 sm:px-8">
          <Link href="/" className="text-[15px] font-semibold tracking-tight text-ink">Ohana Labs</Link>
          <Link href="/" className="text-[13px] font-medium text-ink-soft transition hover:text-ink">&larr; Home</Link>
        </div>
      </nav>

      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <div className="py-20">
          <p className="text-[13px] font-semibold uppercase tracking-[0.15em] text-teal">Terms</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-ink sm:text-6xl">Terms of Use</h1>
          <p className="mt-6 max-w-md text-xl font-light leading-relaxed text-ink-soft">
            These terms govern use of the Ohana Labs website and related apps.
          </p>
          <p className="mt-4 text-[13px] text-ink-faint">Effective date: June 5, 2026</p>

          <div className="mt-16 space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-xl font-semibold text-ink">{section.title}</h2>
                <p className="mt-3 text-[17px] font-light leading-relaxed text-ink-soft">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="border-t border-line bg-bg">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-12 text-[13px] text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="text-ink-soft">© 2026 Ohana Labs LLC</span>
          <div className="flex gap-6">
            <a href="mailto:support@ohanalabs.app" className="transition hover:text-ink">Contact</a>
            <Link href="/privacy" className="transition hover:text-ink">Privacy</Link>
            <Link href="/terms" className="transition hover:text-ink">Terms</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}