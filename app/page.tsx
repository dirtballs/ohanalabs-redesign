import Image from 'next/image';
import Link from 'next/link';
import { appList } from '@/lib/app-data';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <PlumeriaMark className="size-6 text-teal" />
          <span className="font-serif text-lg font-medium tracking-tight text-ink">
            Ohana Labs
          </span>
        </Link>
        <div className="flex items-center gap-8 text-sm text-ink-soft">
          <Link href="#apps" className="transition hover:text-ink">Apps</Link>
          <Link href="#studio" className="transition hover:text-ink">Studio</Link>
          <a href="mailto:support@ohanalabs.app" className="transition hover:text-ink">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="grid gap-12 pt-16 pb-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:pt-24 lg:pb-32">
          <div>
            <h1 className="font-serif text-5xl font-normal leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Small apps,
              <br />
              made with care.
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">
              Ohana Labs is a one-person studio building focused iPhone apps for
              everyday routines — health tracking, weather, and soon, cooking.
            </p>
            <div className="mt-10 flex items-center gap-6">
              <Link
                href="#apps"
                className="rounded-lg bg-teal px-5 py-3 text-sm font-medium text-white transition hover:bg-teal/90"
              >
                See the apps
              </Link>
              <Link
                href="#studio"
                className="text-sm font-medium text-ink underline-offset-4 transition hover:underline"
              >
                About the studio
              </Link>
            </div>
          </div>

          {/* Hero product shot — Steady as the flagship */}
          <div className="relative mx-auto w-full max-w-[280px] lg:mx-0">
            <div className="overflow-hidden rounded-[2rem] border border-line bg-white shadow-sm">
              <Image
                src="/apps/steady/screenshot-1.webp"
                alt="Steady — GLP-1 tracking app"
                width={280}
                height={607}
                className="h-auto w-full"
                priority
              />
            </div>
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-ink-faint">
              <span className="font-medium text-ink-soft">Steady</span>
              <span>·</span>
              <span>GLP-1 tracking</span>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* Apps */}
      <section id="apps" className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
        <p className="font-serif text-sm italic text-teal">Available now</p>
        <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
          Two apps, shipping on the App Store.
        </h2>

        <div className="mt-16 space-y-20">
          {appList.map((app, index) => (
            <AppRow key={app.slug} app={app} reversed={index === 1} />
          ))}
        </div>
      </section>

      <Divider />

      {/* Ohana Kitchen teaser */}
      <section className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="font-serif text-sm italic text-coral">In development</p>
            <div className="mt-6 flex items-center gap-4">
              <div className="overflow-hidden rounded-xl border border-line bg-white">
                <Image
                  src="/apps/ohana-kitchen/icon.png"
                  alt="Ohana Kitchen app icon"
                  width={56}
                  height={56}
                  className="size-14 object-cover"
                />
              </div>
              <h3 className="font-serif text-2xl font-medium tracking-tight text-ink">
                Ohana Kitchen
              </h3>
            </div>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
              A recipe app for calmer cooking, better planning, and meals you
              will actually make. Currently in development.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[200px] lg:mx-0">
            <div className="overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-sm">
              <Image
                src="/apps/ohana-kitchen/home-teaser.png"
                alt="Ohana Kitchen teaser"
                width={200}
                height={435}
                className="h-auto w-full opacity-70"
              />
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* Founder letter */}
      <section id="studio" className="mx-auto max-w-3xl px-6 py-24 sm:px-8">
        <p className="font-serif text-sm italic text-teal">The studio</p>
        <div className="mt-6 space-y-6 text-lg leading-relaxed text-ink-soft">
          <p>
            <span className="font-serif text-5xl float-left mr-3 mt-1 leading-[0.8] text-ink">O</span>
            hana Labs is just me — Nicholas. I build iPhone apps from a small
            desk with a big window, and I care about three things: making
            software that does one job well, respecting the people who use it,
            and shipping things I would want my own family to use.
          </p>
          <p>
            I started with Steady because a close friend was starting GLP-1
            treatment and could not find a tracker that felt calm instead of
            clinical. Skylight came next — a weather app for people who want
            the forecast and nothing else. Ohana Kitchen is what I am building
            for my wife and me, and it will be ready when it is ready.
          </p>
          <p>
            No subscriptions you cannot cancel. No ads inside apps you already
            paid for. No tracking. Just careful software from one person who
            answers his own email.
          </p>
        </div>
        <p className="mt-10 font-serif text-base italic text-ink">
          — Nicholas, Ohana Labs LLC
        </p>
        <p className="mt-1 text-sm text-ink-faint">
          support@ohanalabs.app
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-5 px-6 py-10 text-sm text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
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

function AppRow({ app, reversed }: { app: typeof appList[number]; reversed: boolean }) {
  return (
    <div className={`grid gap-10 lg:grid-cols-2 lg:items-center ${reversed ? 'lg:grid-flow-col-dense' : ''}`}>
      <div className={reversed ? 'lg:col-start-2' : ''}>
        <div className="flex items-center gap-4">
          <div className="overflow-hidden rounded-xl border border-line bg-white">
            <Image
              src={app.iconSrc}
              alt={app.iconAlt}
              width={52}
              height={52}
              className="size-13 object-cover"
            />
          </div>
          <div>
            <h3 className="font-serif text-2xl font-medium tracking-tight text-ink">
              {app.name}
            </h3>
            <p className="text-sm text-ink-faint">{app.category}</p>
          </div>
        </div>

        <p className="mt-6 font-serif text-xl font-normal leading-snug text-ink">
          {app.headline}
        </p>

        <ul className="mt-6 space-y-3">
          {app.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-center gap-5">
          <a
            href={app.appStoreUrl}
            className="rounded-lg bg-teal px-4 py-2.5 text-sm font-medium text-white transition hover:bg-teal/90"
          >
            App Store
          </a>
          <Link
            href={`/apps/${app.slug}`}
            className="text-sm font-medium text-ink underline-offset-4 transition hover:underline"
          >
            Details →
          </Link>
        </div>

        <p className="mt-5 text-xs text-ink-faint">{app.priceLabel}</p>
      </div>

      <div className={reversed ? 'lg:col-start-1 lg:row-start-1' : ''}>
        <div className="mx-auto flex max-w-[260px] gap-3">
          <div className="overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-sm">
            <Image
              src={app.screenshotPaths[0]}
              alt={`${app.name} screenshot 1`}
              width={130}
              height={282}
              className="h-auto w-full"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="overflow-hidden rounded-[1rem] border border-line bg-white shadow-sm">
              <Image
                src={app.screenshotPaths[1]}
                alt={`${app.name} screenshot 2`}
                width={130}
                height={140}
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[1rem] border border-line bg-white shadow-sm">
              <Image
                src={app.screenshotPaths[2]}
                alt={`${app.name} screenshot 3`}
                width={130}
                height={140}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Divider() {
  return <div className="mx-auto h-px max-w-5xl bg-line" />;
}

function PlumeriaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3c-1.5 2-3 3.5-3 6 0 1 .3 1.8.8 2.5-2.2.8-4.3 2.3-5.3 4.5-.7 1.5-.5 3 .5 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 3c1.5 2 3 3.5 3 6 0 1-.3 1.8-.8 2.5 2.2.8 4.3 2.3 5.3 4.5.7 1.5.5 3-.5 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 12c0 2.5 0 5.5-3 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 12c0 2.5 0 5.5 3 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}