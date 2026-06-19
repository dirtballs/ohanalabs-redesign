import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | Ohana Labs',
  description: 'Privacy policy for Ohana Labs LLC and its apps.',
  alternates: { canonical: 'https://www.ohanalabs.app/privacy' },
};

const sections = [
  { title: 'Information we collect', body: 'We collect the information you choose to share with us, such as messages sent to support@ohanalabs.app and any details needed to respond to your request.' },
  { title: 'How we use information', body: 'We use information to operate our website, provide customer support, improve our apps, and communicate about products or support requests you initiate.' },
  { title: 'How we protect information', body: 'We take reasonable steps to protect the information we receive and aim to keep data collection limited to what is necessary for the service provided.' },
  { title: 'Third-party services', body: 'Our website and apps may rely on trusted third-party providers for hosting, analytics, payments, support, or app distribution. Those providers process data under their own terms and privacy policies.' },
  { title: 'Your choices', body: 'You can contact us at support@ohanalabs.app to ask privacy questions, request updates to information you shared with us, or ask for deletion when applicable.' },
];

export default function PrivacyPage() {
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
          <p className="text-[13px] font-semibold uppercase tracking-[0.15em] text-teal">Privacy</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-ink sm:text-6xl">Privacy Policy</h1>
          <p className="mt-6 max-w-md text-xl font-light leading-relaxed text-ink-soft">
            This policy explains how Ohana Labs LLC handles information connected
            to this website and our apps.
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

          <div className="mt-16 rounded-2xl bg-bg-soft px-7 py-6">
            <h2 className="text-lg font-semibold text-ink">Contact</h2>
            <p className="mt-3 text-[15px] font-light leading-relaxed text-ink-soft">
              For privacy questions or requests, contact{' '}
              <a className="font-semibold text-teal" href="mailto:support@ohanalabs.app">support@ohanalabs.app</a>.
            </p>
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