import Image from 'next/image';
import Link from 'next/link';
import { appList } from '@/lib/app-data';

export default function Home() {
  return (
    <main className="min-h-screen bg-bg">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-line/50 bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <PlumeriaMark className="size-7 text-teal" />
            <span className="text-[15px] font-semibold tracking-tight text-ink">Ohana Labs</span>
          </Link>
          <div className="flex items-center gap-7 text-[13px] font-medium text-ink-soft">
            <Link href="#apps" className="transition hover:text-ink">Apps</Link>
            <Link href="#studio" className="transition hover:text-ink">Studio</Link>
            <a href="mailto:support@ohanalabs.app" className="transition hover:text-ink">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero-bg relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid gap-16 pt-24 pb-32 lg:grid-cols-[1.4fr_0.6fr] lg:items-center lg:pt-32 lg:pb-40">
            <div>
              <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[4.5rem] lg:font-bold">
                Focused apps
                <br />
                for everyday life.
              </h1>
              <p className="mt-7 max-w-lg text-xl font-light leading-relaxed text-ink-soft">
                A small studio building iPhone apps for health tracking, weather,
                and cooking. No subscriptions you can&apos;t cancel. No tracking.
                Just careful software.
              </p>
              <div className="mt-10 flex items-center gap-4">
                <Link
                  href="#apps"
                  className="rounded-full bg-ink px-7 py-3.5 text-[15px] font-semibold text-white transition hover:bg-ink/90"
                >
                  See the apps
                </Link>
                <Link
                  href="#studio"
                  className="text-[15px] font-medium text-teal transition hover:text-teal-bright"
                >
                  About the studio &rsaquo;
                </Link>
              </div>
            </div>

            {/* Hero phone */}
            <div className="relative mx-auto w-full max-w-[280px] lg:mx-0">
              <div className="absolute -inset-12 rounded-full bg-teal/5 blur-3xl" />
              <div className="relative rounded-[2.8rem] border border-ink/15 bg-ink p-[3px] shadow-card-hover">
                <div className="overflow-hidden rounded-[2.6rem] bg-white">
                  <Image
                    src="/apps/steady/screenshot-1.webp"
                    alt="Steady app screenshot"
                    width={280}
                    height={607}
                    className="h-auto w-full"
                    priority
                  />
                </div>
              </div>
              <div className="mt-5 flex items-center justify-center gap-2 text-[13px]">
                <span className="font-semibold text-ink">Steady</span>
                <span className="text-ink-faint">·</span>
                <span className="text-ink-soft">GLP-1 tracking</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apps section — dark, product-forward */}
      <section id="apps" className="bg-bg-dark py-28 text-white">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="mb-20 max-w-2xl">
            <p className="text-[13px] font-semibold uppercase tracking-[0.15em] text-teal-bright">Available now</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem]">
              Two apps, shipping today.
            </h2>
            <p className="mt-5 text-xl font-light text-white/60">
              Real products, used by real people every day.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {appList.map((app) => (
              <AppCard key={app.slug} app={app} />
            ))}
          </div>
        </div>
      </section>

      {/* Ohana Kitchen — light section */}
      <section className="bg-bg-soft py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[12px] font-semibold text-ink-soft shadow-sm">
                <span className="size-1.5 rounded-full bg-teal-bright" />
                In development
              </div>
              <div className="flex items-center gap-4">
                <div className="overflow-hidden rounded-2xl shadow-card">
                  <Image
                    src="/apps/ohana-kitchen/icon.png"
                    alt="Ohana Kitchen app icon"
                    width={64}
                    height={64}
                    className="size-16 object-cover"
                  />
                </div>
                <h3 className="text-4xl font-semibold tracking-tight text-ink">Ohana Kitchen</h3>
              </div>
              <p className="mt-6 max-w-md text-xl font-light leading-relaxed text-ink-soft">
                A recipe app for calmer cooking, better planning, and meals you
                will actually make.
              </p>
              <p className="mt-4 text-[14px] text-ink-faint">
                Coming to the App Store.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[220px] lg:mx-0">
              <div className="relative rounded-[2.5rem] border border-ink/10 bg-ink p-[3px] shadow-card">
                <div className="overflow-hidden rounded-[2.3rem] bg-white">
                  <Image
                    src="/apps/ohana-kitchen/home-teaser.png"
                    alt="Ohana Kitchen teaser"
                    width={220}
                    height={478}
                    className="h-auto w-full opacity-75"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio — dark section with values */}
      <section id="studio" className="bg-ink py-28 text-white">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <p className="text-[13px] font-semibold uppercase tracking-[0.15em] text-teal-bright">The studio</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem]">
            Software that respects you.
          </h2>
          <div className="mt-16 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
            <p className="text-xl font-light leading-relaxed text-white/60">
              Ohana Labs builds focused iPhone apps for everyday routines.
              The goal is software that helps without getting in the way —
              dependable, thoughtful, and close at hand. No dark patterns,
              no data harvesting, no subscription traps. Just careful apps
              from a small studio that answers its own email.
            </p>

            <div className="space-y-px overflow-hidden rounded-2xl">
              {[
                { label: 'Apps shipped', value: '2' },
                { label: 'Subscriptions', value: 'None' },
                { label: 'Tracking', value: 'None' },
                { label: 'Ads in paid apps', value: 'Never' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-baseline justify-between bg-white/[0.06] px-6 py-5">
                  <span className="text-[14px] text-white/50">{stat.label}</span>
                  <span className="text-2xl font-semibold text-white">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line bg-bg">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-12 text-[13px] text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-2.5">
            <PlumeriaMark className="size-5 text-teal" />
            <span className="text-ink-soft">© 2026 Ohana Labs LLC</span>
          </div>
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

function AppCard({ app }: { app: typeof appList[number] }) {
  return (
    <article className="smooth-hover group overflow-hidden rounded-3xl bg-white/[0.04] shadow-card hover:bg-white/[0.06] hover:shadow-card-hover">
      {/* Screenshot area */}
      <div className="relative flex h-72 items-center justify-center overflow-hidden bg-white/[0.02] p-10">
        <div className="flex gap-4">
          {app.screenshotPaths.map((path, i) => (
            <div
              key={path}
              className={`overflow-hidden rounded-2xl border border-white/10 bg-white shadow-xl ${
                i === 0 ? 'h-52' : 'h-40 self-center'
              }`}
            >
              <Image
                src={path}
                alt={`${app.name} screenshot ${i + 1}`}
                width={i === 0 ? 112 : 86}
                height={i === 0 ? 260 : 195}
                className="h-full w-auto object-cover"
              />
            </div>
          ))}
        </div>
        <div className="absolute right-6 top-6 rounded-full bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold text-white/80 backdrop-blur">
          {app.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <div className="flex items-center gap-3.5">
          <div className="overflow-hidden rounded-xl shadow-lg">
            <Image
              src={app.iconSrc}
              alt={app.iconAlt}
              width={44}
              height={44}
              className="size-11 object-cover"
            />
          </div>
          <h3 className="text-2xl font-semibold tracking-tight">{app.name}</h3>
        </div>

        <p className="mt-5 text-lg font-light leading-snug text-white/80">
          {app.headline}
        </p>

        <ul className="mt-5 space-y-3">
          {app.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex gap-3 text-[14px] leading-relaxed text-white/60">
              <svg className="mt-0.5 size-4 shrink-0 text-teal-bright" viewBox="0 0 16 16" fill="none">
                <path d="M3 8.5L7 12.5L13 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a
              href={app.appStoreUrl}
              className="rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-ink transition hover:bg-white/90"
            >
              App Store
            </a>
            <Link
              href={`/apps/${app.slug}`}
              className="text-[14px] font-semibold text-teal-bright transition hover:text-white"
            >
              Details &rsaquo;
            </Link>
          </div>
          <span className="text-[12px] text-white/40">{app.priceLabel}</span>
        </div>
      </div>
    </article>
  );
}

function PlumeriaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 3c-1.5 2-3 3.5-3 6 0 1 .3 1.8.8 2.5-2.2.8-4.3 2.3-5.3 4.5-.7 1.5-.5 3 .5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 3c1.5 2 3 3.5 3 6 0 1-.3 1.8-.8 2.5 2.2.8 4.3 2.3 5.3 4.5.7 1.5.5 3-.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 12c0 2.5 0 5.5-3 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 12c0 2.5 0 5.5 3 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}