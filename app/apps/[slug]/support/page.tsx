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
    <main className="min-h-screen bg-bg">
      <nav className="sticky top-0 z-50 border-b border-line/50 bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 sm:px-8">
          <Link href="/" className="text-[15px] font-semibold tracking-tight text-ink">Ohana Labs</Link>
          <Link href={`/apps/${app.slug}`} className="text-[13px] font-medium text-ink-soft transition hover:text-ink">
            &larr; {app.name}
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <div className="py-20">
          <p className="text-[13px] font-semibold uppercase tracking-[0.15em] text-teal">Support</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
            {app.name} support
          </h1>
          <p className="mt-6 max-w-md text-xl font-light leading-relaxed text-ink-soft">
            Questions, bug reports, billing issues, or feature ideas for {app.name}
            can all start here.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <a href="mailto:support@ohanalabs.app" className="rounded-2xl border border-line bg-white px-6 py-5 shadow-card smooth-hover hover:shadow-card-hover">
              <p className="text-[12px] font-semibold uppercase tracking-wide text-ink-faint">Email</p>
              <p className="mt-2 text-[15px] font-semibold text-ink">support@ohanalabs.app</p>
            </a>
            <a href={app.appStoreUrl} className="rounded-2xl border border-line bg-white px-6 py-5 shadow-card smooth-hover hover:shadow-card-hover">
              <p className="text-[12px] font-semibold uppercase tracking-wide text-ink-faint">App Store</p>
              <p className="mt-2 text-[15px] font-semibold text-ink">Open {app.name} listing</p>
            </a>
          </div>

          <div className="mt-20">
            <h2 className="text-3xl font-semibold tracking-tight text-ink">Frequently asked</h2>
            <div className="mt-10 space-y-10">
              {app.supportFaqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="text-xl font-semibold text-ink">{faq.question}</h3>
                  <p className="mt-3 text-[17px] font-light leading-relaxed text-ink-soft">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 rounded-2xl bg-bg-soft px-7 py-6">
            <h2 className="text-lg font-semibold text-ink">When you email</h2>
            <p className="mt-3 text-[15px] font-light leading-relaxed text-ink-soft">
              Include the app name, device model, iOS version, and a short
              description of what happened. Screenshots help when relevant.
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