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
    title: `${app.name} Support | Ohana Labs`,
    description: `Support resources for ${app.name}.`,
    alternates: { canonical: `https://www.ohanalabs.app/apps/${app.slug}/support` },
  };
}

export default async function SupportPage({ params }: PageProps) {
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
          <p className="font-serif text-sm italic text-teal">Support</p>
          <h1 className="mt-4 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
            {app.name} support
          </h1>
          <p className="mt-6 max-w-md leading-relaxed text-ink-soft">
            Questions, bug reports, billing issues, or feature ideas for {app.name}
            can all start here.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <a href="mailto:support@ohanalabs.app" className="rounded-lg border border-line bg-white px-6 py-5 transition hover:bg-paper">
              <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">Email</p>
              <p className="mt-2 text-sm font-medium text-ink">support@ohanalabs.app</p>
            </a>
            <a href={app.appStoreUrl} className="rounded-lg border border-line bg-white px-6 py-5 transition hover:bg-paper">
              <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">App Store</p>
              <p className="mt-2 text-sm font-medium text-ink">Open {app.name} listing</p>
            </a>
          </div>

          <div className="mt-16">
            <h2 className="font-serif text-2xl font-normal tracking-tight text-ink">
              Frequently asked
            </h2>
            <div className="mt-8 space-y-8">
              {app.supportFaqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-serif text-lg font-medium text-ink">
                    {faq.question}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 rounded-lg bg-paper border border-line px-6 py-5">
            <h2 className="font-serif text-lg font-medium text-ink">
              When you email
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Include the app name, device model, iOS version, and a short
              description of what happened. Screenshots help when relevant.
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