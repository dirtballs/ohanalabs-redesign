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
    alternates: { canonical: `https://www.ohanalabs.app/apps/${app.slug}` },
  };
}

export default async function AppDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) notFound();

  return (
    <main className="min-h-screen bg-bg">
      <nav className="sticky top-0 z-50 border-b border-line/50 bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <svg viewBox="0 0 24 24" fill="none" className="size-7 text-teal" aria-hidden="true">
              <path d="M12 3c-1.5 2-3 3.5-3 6 0 1 .3 1.8.8 2.5-2.2.8-4.3 2.3-5.3 4.5-.7 1.5-.5 3 .5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 3c1.5 2 3 3.5 3 6 0 1-.3 1.8-.8 2.5 2.2.8 4.3 2.3 5.3 4.5.7 1.5.5 3-.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 12c0 2.5 0 5.5-3 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 12c0 2.5 0 5.5 3 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-[15px] font-semibold tracking-tight text-ink">Ohana Labs</span>
          </Link>
          <Link href="/" className="text-[13px] font-medium text-ink-soft transition hover:text-ink">
            &larr; Back
          </Link>
        </div>
      </nav>

      {/* Hero — dark */}
      <section className="bg-bg-dark py-20 text-white">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.15em] text-teal-bright">{app.category}</p>
              <div className="mt-6 flex items-center gap-4">
                <div className="overflow-hidden rounded-2xl shadow-xl">
                  <Image src={app.iconSrc} alt={app.iconAlt} width={72} height={72} className="size-18 object-cover" />
                </div>
                <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">{app.name}</h1>
              </div>
              <p className="mt-6 text-2xl font-light leading-snug text-white/80">{app.headline}</p>
              <p className="mt-5 max-w-md text-[17px] font-light leading-relaxed text-white/50">{app.longDescription}</p>
              <div className="mt-8 flex items-center gap-5">
                <a
                  href={app.appStoreUrl}
                  className="rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-ink transition hover:bg-white/90"
                >
                  {app.storeLabel}
                </a>
                <Link href={`/apps/${app.slug}/support`} className="text-[15px] font-semibold text-teal-bright transition hover:text-white">
                  Support &rsaquo;
                </Link>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-1 text-[13px] text-white/40">
                <span>{app.priceLabel}</span>
                <span>{app.availability}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {app.screenshotPaths.map((path, i) => (
                <div
                  key={path}
                  className={`overflow-hidden rounded-xl border border-white/10 bg-white shadow-xl ${
                    i === 0 ? 'col-span-1 row-span-2' : ''
                  }`}
                >
                  <Image
                    src={path}
                    alt={`${app.name} screenshot ${i + 1}`}
                    width={i === 0 ? 120 : 100}
                    height={i === 0 ? 260 : 218}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <h2 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">What it does</h2>
          <div className="mt-16 grid gap-12 lg:grid-cols-3">
            {app.featureSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-xl font-semibold text-ink">{section.title}</h3>
                <ul className="mt-6 space-y-4">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                      <svg className="mt-0.5 size-4 shrink-0 text-teal" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8.5L7 12.5L13 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-bg-soft py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <h2 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Why people choose it</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {app.highlights.map((h) => (
              <div key={h} className="rounded-2xl border border-line bg-white px-7 py-6 shadow-card">
                <p className="text-[15px] leading-relaxed text-ink-soft">{h}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support/Privacy */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col gap-6 rounded-3xl bg-bg-dark px-10 py-12 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">Need help?</h2>
              <p className="mt-3 text-[17px] font-light text-white/50">
                Support and privacy information for {app.name}.
              </p>
            </div>
            <div className="flex gap-4">
              <Link
                href={`/apps/${app.slug}/support`}
                className="rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-ink transition hover:bg-white/90"
              >
                Support
              </Link>
              <Link
                href={`/apps/${app.slug}/privacy`}
                className="rounded-full border border-white/20 px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-white/10"
              >
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </section>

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