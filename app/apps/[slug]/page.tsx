import type { Metadata } from 'next';
import Image from 'next/image';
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
    title: `${app.name} | Ohana Labs`,
    description: app.shortDescription,
    alternates: {
      canonical: `https://www.ohanalabs.app/apps/${app.slug}`,
    },
  };
}

export default async function AppDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) notFound();

  return (
    <main className="min-h-screen">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="font-serif text-lg font-medium tracking-tight text-ink">Ohana Labs</span>
        </Link>
        <Link
          href="/"
          className="text-sm text-ink-soft transition hover:text-ink"
        >
          ← Back
        </Link>
      </nav>

      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        {/* Hero */}
        <section className="grid gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-serif text-sm italic text-teal">{app.category}</p>
            <div className="mt-6 flex items-center gap-4">
              <div className="overflow-hidden rounded-xl border border-line bg-white">
                <Image src={app.iconSrc} alt={app.iconAlt} width={64} height={64} className="size-16 object-cover" />
              </div>
              <h1 className="font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                {app.name}
              </h1>
            </div>
            <p className="mt-6 font-serif text-xl leading-snug text-ink">
              {app.headline}
            </p>
            <p className="mt-5 max-w-md leading-relaxed text-ink-soft">
              {app.longDescription}
            </p>
            <div className="mt-8 flex items-center gap-5">
              <a
                href={app.appStoreUrl}
                className="rounded-lg bg-teal px-5 py-3 text-sm font-medium text-white transition hover:bg-teal/90"
              >
                {app.storeLabel}
              </a>
              <Link
                href={`/apps/${app.slug}/support`}
                className="text-sm font-medium text-ink underline-offset-4 transition hover:underline"
              >
                Support
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs text-ink-faint">
              <span>{app.priceLabel}</span>
              <span>{app.availability}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {app.screenshotPaths.map((path, i) => (
              <div
                key={path}
                className={`overflow-hidden rounded-xl border border-line bg-white shadow-sm ${
                  i === 0 ? 'col-span-1 row-span-2' : ''
                }`}
              >
                <Image
                  src={path}
                  alt={`${app.name} screenshot ${i + 1}`}
                  width={i === 0 ? 130 : 100}
                  height={i === 0 ? 282 : 218}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        <div className="h-px bg-line" />

        {/* Features */}
        <section className="py-20">
          <h2 className="font-serif text-3xl font-normal tracking-tight text-ink">
            What it does
          </h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-3">
            {app.featureSections.map((section) => (
              <div key={section.title}>
                <h3 className="font-serif text-lg font-medium text-ink">
                  {section.title}
                </h3>
                <ul className="mt-5 space-y-4">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="h-px bg-line" />

        {/* Highlights */}
        <section className="py-20">
          <h2 className="font-serif text-3xl font-normal tracking-tight text-ink">
            Why people choose it
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {app.highlights.map((h) => (
              <div key={h} className="rounded-lg border border-line bg-white px-6 py-5">
                <p className="text-sm leading-relaxed text-ink-soft">{h}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="h-px bg-line" />

        {/* Support / Privacy links */}
        <section className="py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-normal tracking-tight text-ink">
                Need help or have privacy questions?
              </h2>
              <p className="mt-2 text-sm text-ink-soft">
                Support and privacy information for {app.name}.
              </p>
            </div>
            <div className="flex gap-4">
              <Link
                href={`/apps/${app.slug}/support`}
                className="rounded-lg border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-paper"
              >
                Support
              </Link>
              <Link
                href={`/apps/${app.slug}/privacy`}
                className="rounded-lg border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-paper"
              >
                Privacy
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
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