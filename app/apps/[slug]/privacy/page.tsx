import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { appList, getAppBySlug } from '@/lib/app-data';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return appList.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) return {};
  return {
    title: `${app.name} Privacy | Ohana Labs`,
    description: `Privacy information for ${app.name}.`,
    alternates: { canonical: `https://www.ohanalabs.app/apps/${app.slug}/privacy` },
  };
}

export default async function AppPrivacyPage({ params }: PageProps) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) notFound();

  return (
    <main className="min-h-screen">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6 sm:px-8">
        <Link href="/" className="font-serif text-lg font-medium tracking-tight text-ink">
          Ohana Labs
        </Link>
        <Link href={`/apps/${app.slug}`} className="text-sm text-ink-soft transition hover:text-ink">
          ← {app.name}
        </Link>
      </nav>

      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <div className="py-16">
          <p className="font-serif text-sm italic text-teal">Privacy</p>
          <h1 className="mt-4 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
            {app.name} privacy
          </h1>
          <p className="mt-6 max-w-md leading-relaxed text-ink-soft">
            This page explains the privacy approach for {app.name} and how to
            contact Ohana Labs LLC with privacy questions.
          </p>
          <p className="mt-4 text-xs text-ink-faint">Effective date: June 5, 2026</p>

          <div className="mt-16 space-y-10">
            {app.privacySections.map((section) => (
              <div key={section.title}>
                <h2 className="font-serif text-xl font-medium text-ink">
                  {section.title}
                </h2>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-lg bg-paper border border-line px-6 py-5">
            <h2 className="font-serif text-lg font-medium text-ink">Contact</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              For privacy questions about {app.name}, contact{' '}
              <a className="font-medium text-teal" href="mailto:support@ohanalabs.app">
                support@ohanalabs.app
              </a>
              .
            </p>
          </div>
        </div>
      </div>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-5 px-6 py-10 text-sm text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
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