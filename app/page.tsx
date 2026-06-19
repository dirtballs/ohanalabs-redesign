import Image from 'next/image';
import Link from 'next/link';
import { appList } from '@/lib/app-data';

export default function Home() {
  return (
    <main className="min-h-screen bg-bg">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <PlumeriaMark className="size-7 text-teal" />
            <span className="font-serif text-lg font-medium tracking-tight text-ink">Ohana Labs</span>
          </Link>
          <div className="flex items-center gap-7 text-sm font-medium text-ink-soft">
            <Link href="#apps" className="transition hover:text-ink">Apps</Link>
            <Link href="#studio" className="transition hover:text-ink">Studio</Link>
            <a href="mailto:support@ohanalabs.app" className="transition hover:text-ink">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero-glow relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid gap-12 pt-20 pb-28 lg:grid-cols-[1.3fr_0.7fr] lg:items-center lg:pt-28 lg:pb-36">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-teal-light px-3.5 py-1.5 text-xs font-semibold tracking-wide text-teal">
                <span className="size-1.5 rounded-full bg-teal" />
                One-person studio · iPhone apps
              </div>
              <h1 className="font-serif text-5xl font-normal leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[5rem]">
                Small apps,
                <br />
                <span className="italic text-teal">made with care.</span>
              </h1>
              <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink-soft">
                Ohana Labs builds focused iPhone apps for everyday routines —
                health tracking, weather, and soon, cooking. No subscriptions
                you can't cancel. No tracking. Just careful software.
              </p>
              <div className="mt-9 flex items-center gap-4">
                <Link
                  href="#apps"
                  className="rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-ink/90"
                >
                  See the apps
                </Link>
                <Link
                  href="#studio"
                  className="rounded-xl border border-line bg-bg px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-bg-soft"
                >
                  About the studio
                </Link>
              </div>
            </div>

            {/* Hero phone mockup */}
            <div className="relative mx-auto w-full max-w-[300px] lg:mx-0">
              <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-teal-light via-transparent to-transparent opacity-60 blur-2xl" />
              <div className="relative rounded-[2.5rem] border-[3px] border-ink/85 bg-ink p-1 shadow-2xl shadow-ink/20">
                <div className="overflow-hidden rounded-[2.2rem] bg-white">
                  <Image
                    src="/apps/steady/screenshot-1.webp"
                    alt="Steady — GLP-1 tracking app"
                    width={300}
                    height={650}
                    className="h-auto w-full"
                    priority
                  />
                </div>
              </div>
              <div className="mt-5 flex items-center justify-center gap-2 text-xs">
                <span className="font-semibold text-ink">Steady</span>
                <span className="text-ink-faint">·</span>
                <span className="text-ink-soft">GLP-1 tracking</span>
                <span className="ml-1 rounded-md bg-teal-light px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-teal">Live</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apps section */}
      <section id="apps" className="bg-bg-soft py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="mb-20 max-w-2xl">
            <p className="text-sm font-semibold text-teal">Available now</p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
              Two apps, shipping on the App Store.
            </h2>
            <p className="mt-5 text-lg text-ink-soft">
              Real products, built by one person, used by real people every day.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {appList.map((app) => (
              <AppCard key={app.slug} app={app} />
            ))}
          </div>
        </div>
      </section>

      {/* Ohana Kitchen teaser */}
      <section className="relative overflow-hidden py-28">
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3.5 py-1.5 text-xs font-semibold text-coral">
                <span className="size-1.5 rounded-full bg-coral" />
                In development
              </div>
              <div className="flex items-center gap-4">
                <div className="overflow-hidden rounded-2xl border border-line shadow-md">
                  <Image
                    src="/apps/ohana-kitchen/icon.png"
                    alt="Ohana Kitchen app icon"
                    width={64}
                    height={64}
                    className="size-16 object-cover"
                  />
                </div>
                <h3 className="font-serif text-4xl font-medium tracking-tight text-ink">Ohana Kitchen</h3>
              </div>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
                A recipe app for calmer cooking, better planning, and meals you
                will actually make. Built for our own kitchen first — yours
                next.
              </p>
              <p className="mt-4 text-sm text-ink-faint">
                Currently in development · Coming to the App Store
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[220px] lg:mx-0">
              <div className="absolute -inset-6 bg-gradient-to-br from-orange-100/50 via-transparent to-transparent blur-2xl" />
              <div className="relative rounded-[2rem] border-[3px] border-ink/85 bg-ink p-1 shadow-2xl shadow-ink/15">
                <div className="overflow-hidden rounded-[1.7rem] bg-white">
                  <Image
                    src="/apps/ohana-kitchen/home-teaser.png"
                    alt="Ohana Kitchen teaser"
                    width={220}
                    height={478}
                    className="h-auto w-full opacity-80"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio section */}
      <section id="studio" className="bg-ink py-28 text-white">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <p className="text-sm font-semibold text-teal-light/80">The studio</p>
          <h2 className="mt-4 font-serif text-4xl font-normal tracking-tight sm:text-5xl">
            One person. One desk. One window.
          </h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-6 text-lg leading-relaxed text-white/70">
              <p>
                Ohana Labs is just me — Nicholas. I build iPhone apps from a
                small desk, and I care about three things: making software that
                does one job well, respecting the people who use it, and
                shipping things I'd want my own family to use.
              </p>
              <p>
                I started with Steady because a close friend was starting GLP-1
                treatment and couldn't find a tracker that felt calm instead of
                clinical. Skylight came next — a weather app for people who want
                the forecast and nothing else.
              </p>
              <p className="font-serif text-xl italic text-white/90">
                No subscriptions you can't cancel. No ads inside apps you
                already paid for. No tracking. Just careful software from one
                person who answers his own email.
              </p>
            </div>

            <div className="space-y-5">
              {[
                { label: 'Apps shipped', value: '2' },
                { label: 'Subscriptions', value: 'None' },
                { label: 'Tracking', value: 'None' },
                { label: 'Made by', value: 'One person' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-baseline justify-between border-b border-white/10 pb-4">
                  <span className="text-sm text-white/50">{stat.label}</span>
                  <span className="font-serif text-2xl font-medium text-white">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-12 font-serif text-lg italic text-white/80">— Nicholas, Ohana Labs LLC</p>
          <a href="mailto:support@ohanalabs.app" className="mt-2 inline-block text-sm text-teal-light/70 transition hover:text-teal-light">
            support@ohanalabs.app
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line bg-bg">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-12 text-sm text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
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
    <article className="card-lift group overflow-hidden rounded-3xl border border-line bg-bg shadow-sm">
      {/* Screenshot area */}
      <div className="relative flex h-64 items-center justify-center overflow-hidden bg-bg-soft p-8">
        <div className="flex gap-3">
          {app.screenshotPaths.map((path, i) => (
            <div
              key={path}
              className={`screenshot-tilt overflow-hidden rounded-2xl border border-line bg-white shadow-md ${
                i === 0 ? 'h-48 w-auto' : 'h-36 w-auto self-center'
              }`}
            >
              <Image
                src={path}
                alt={`${app.name} screenshot ${i + 1}`}
                width={i === 0 ? 120 : 90}
                height={i === 0 ? 260 : 195}
                className="h-full w-auto object-cover"
              />
            </div>
          ))}
        </div>
        <div className="absolute right-5 top-5 rounded-full bg-bg/90 px-3 py-1 text-xs font-semibold text-ink-soft shadow-sm backdrop-blur">
          {app.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-7">
        <div className="flex items-center gap-3">
          <div className="overflow-hidden rounded-xl border border-line shadow-sm">
            <Image
              src={app.iconSrc}
              alt={app.iconAlt}
              width={44}
              height={44}
              className="size-11 object-cover"
            />
          </div>
          <h3 className="font-serif text-2xl font-medium tracking-tight text-ink">{app.name}</h3>
        </div>

        <p className="mt-5 font-serif text-lg leading-snug text-ink">
          {app.headline}
        </p>

        <ul className="mt-5 space-y-2.5">
          {app.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
              <svg className="mt-0.5 size-4 shrink-0 text-teal" viewBox="0 0 16 16" fill="none">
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
              className="rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/90"
            >
              App Store
            </a>
            <Link
              href={`/apps/${app.slug}`}
              className="text-sm font-semibold text-teal transition hover:text-teal/80"
            >
              Details →
            </Link>
          </div>
          <span className="text-xs text-ink-faint">{app.priceLabel}</span>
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