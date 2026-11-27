import { Link } from "react-router-dom";
import { ArrowRight, Check, Minus, Mic2, ShoppingBag, Users, Bot, Radio } from "lucide-react";
import { Button, LiveBadge, Avatar } from "@/components/cc/primitives";
import { Logo } from "@/components/layout/AppShell";
import { ROOMS } from "@/data/rooms";

/*
 * Landing page structure, from competitor research:
 * - Recording apps (Rapchat, BattleRapLive) are async: record, post, wait.
 * - Beat stores (BeatStars, Airbit) are cash-only storefronts.
 * - Streaming (SoundCloud) is listen-and-comment.
 * None of them runs a live, turn-based circle. So the page leads with the
 * live room, explains the rotation in three steps, then shows the rest.
 */

const totalListening = ROOMS.reduce((n, r) => n + r.listeners, 0);

const STEPS = [
  { n: "01", title: "Pick a room", body: "Rooms are sorted by format: battles, beat cook-ups, vocal jams. The beat and the rules are on the card before you join." },
  { n: "02", title: "Join the queue", body: "Tap Request the mic. You see your place in line and the clock for the current turn, so you know exactly when you're up." },
  { n: "03", title: "Take your turn", body: "Your bars go live to everyone in the room. Listeners react in real time, and the top spitters of the week get featured." },
];

const FEATURES = [
  { icon: Mic2, title: "Open mics", body: "Scheduled stages with a fixed number of slots. Reserve one, or watch live." },
  { icon: ShoppingBag, title: "Beat market", body: "License beats outright, or offer a barter: a verse, a mix, or a royalty split." },
  { icon: Users, title: "Communities", body: "Scene-specific groups for feedback, presets and collabs. No algorithm deciding who hears you." },
  { icon: Bot, title: "CypherBot", body: "A mix assistant for vocal chains, 808 balance and loudness targets, built into every page." },
];

const COMPARE: { row: string; us: boolean; rec: boolean; store: boolean; stream: boolean }[] = [
  { row: "Live, real-time rooms", us: true, rec: false, store: false, stream: false },
  { row: "Turn queue with a shared clock", us: true, rec: false, store: false, stream: false },
  { row: "Record and share tracks", us: true, rec: true, store: false, stream: true },
  { row: "License beats", us: true, rec: false, store: true, stream: false },
  { row: "Trade work instead of cash", us: true, rec: false, store: false, stream: false },
  { row: "Scheduled open-mic stages", us: true, rec: false, store: false, stream: false },
];

const FAQ = [
  { q: "Is it free?", a: "Joining rooms, open mics and communities is free. The beat market takes a fee only when a license or barter deal closes." },
  { q: "Do I need studio gear?", a: "No. A phone mic is enough to take a turn. If you want a cleaner sound, CypherBot can walk you through a simple vocal chain." },
  { q: "What stops people hogging the mic?", a: "Every room has a turn rule set by the host, such as 16 bars or 60 seconds. When the clock runs out, the mic passes to the next person in the queue." },
  { q: "Can I host my own room?", a: "Yes. Pick a title, a format, a turn rule and a beat. Your room goes live straight away and shows up under Cypher Rooms." },
  { q: "Who owns what I record?", a: "You do. Recordings from a room stay yours. Barter deals on the beat market spell out the split before either side agrees." },
];

function Mark({ on }: { on: boolean }) {
  return on ? (
    <Check size={18} className="text-signal mx-auto" aria-label="Yes" />
  ) : (
    <Minus size={18} className="text-fg-3 mx-auto" aria-label="No" />
  );
}

export function LandingPage() {
  const featured = ROOMS[0];

  return (
    <div className="min-h-dvh bg-void text-fg">
      {/* Header */}
      <header
        className="fixed top-0 inset-x-0 z-50 bg-void/85 backdrop-blur-md border-b border-line"
        style={{ paddingTop: "var(--safe-top)" }}
      >
        <div className="page-container h-topbar flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2" aria-label="CypherConnect home">
            <Logo className="w-8 h-8" />
            <span className="text-body font-medium">CypherConnect</span>
          </Link>
          <nav aria-label="Page sections" className="hidden md:flex items-center gap-1 flex-1">
            {[
              ["#how", "How it works"],
              ["#rooms", "Cypher Rooms"],
              ["#features", "Features"],
              ["#faq", "FAQ"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="h-tap px-3 inline-flex items-center text-body text-fg-2 hover:text-fg">
                {label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <Link to="/sign-in">Sign in</Link>
            </Button>
            <Button asChild>
              <Link to="/sign-in">Join free</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-[calc(var(--topbar-h)+var(--safe-top))]">
          <video
            autoPlay
            loop
            muted
            playsInline
            aria-hidden
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-25 motion-reduce:hidden"
          >
            <source src="/herobg.mov" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-void/40 via-void/70 to-void" aria-hidden />

          <div className="relative page-container pt-16 md:pt-24 pb-16 md:pb-24">
            <div className="flex items-center gap-3 mb-8">
              <LiveBadge label={`${ROOMS.length} rooms live`} className="bg-raised" />
              <span className="text-caption text-fg-2">{totalListening.toLocaleString("en-IN")} listening right now</span>
            </div>

            <h1
              className="display-compressed text-fg"
              style={{ fontSize: "clamp(88px, 19vw, var(--text-display))", lineHeight: "var(--leading-display)" }}
            >
              Pass
              <br />
              the mic.
            </h1>

            <div className="mt-10 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
              <div className="max-w-xl">
                <p className="text-subheading text-fg">
                  Live cypher rooms where artists trade bars in rotation over a shared beat.
                </p>
                <p className="text-body text-fg-2 mt-3">
                  Plus open mics, a beat market that takes barter, and communities built around your scene.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg">
                    <Link to="/sign-in">
                      Join a live room <ArrowRight size={18} aria-hidden />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <a href="#how">See how it works</a>
                  </Button>
                </div>
              </div>

              {/* Live preview card: social proof with real room data */}
              <Link
                to="/sign-in"
                className="block w-full md:w-[340px] rounded-card bg-raised/90 border border-line p-card hover:border-line-strong transition-colors"
                aria-label={`Preview: ${featured.title}, ${featured.listeners} listening`}
              >
                <div className="flex items-center justify-between">
                  <LiveBadge />
                  <span className="text-caption text-fg-2">{featured.listeners} listening</span>
                </div>
                <p className="text-body font-medium mt-4">{featured.title}</p>
                <p className="text-caption text-fg-2">
                  {featured.beat.title} · {featured.beat.bpm} BPM
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <Avatar src={featured.onMic.avatar} name={featured.onMic.name} size={40} ring />
                  <div className="flex-1">
                    <p className="text-caption text-fg-2">On the mic</p>
                    <p className="text-body font-medium">{featured.onMic.name}</p>
                  </div>
                  <div className="flex -space-x-2">
                    {featured.queue.map((p) => (
                      <Avatar key={p.id} src={p.avatar} name={p.name} size={28} className="border-2 border-raised" />
                    ))}
                  </div>
                </div>
                <div className="mt-4 h-1 rounded-pill bg-line overflow-hidden" aria-hidden>
                  <div
                    className="h-full bg-signal"
                    style={{ width: `${(featured.currentBar / (featured.barsPerTurn ?? 16)) * 100}%` }}
                  />
                </div>
                <p className="text-caption text-fg-3 mt-2">
                  Bar {featured.currentBar} of {featured.barsPerTurn}
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" aria-labelledby="how-title" className="page-container py-20 md:py-28 scroll-mt-20">
          <p className="eyebrow">How it works</p>
          <h2 id="how-title" className="text-heading md:text-heading-lg display-compressed mt-3 max-w-3xl">
            A cypher has rules. We kept them.
          </h2>
          <ol className="mt-12 grid gap-px bg-line rounded-card overflow-hidden md:grid-cols-3">
            {STEPS.map((s) => (
              <li key={s.n} className="bg-void p-6 md:p-8">
                <span className="text-caption text-signal font-medium">{s.n}</span>
                <h3 className="text-subheading font-medium mt-3">{s.title}</h3>
                <p className="text-body text-fg-2 mt-2">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Cypher Rooms spotlight: light haze surface for contrast */}
        <section id="rooms" aria-labelledby="rooms-title" className="bg-haze text-ink scroll-mt-20">
          <div className="page-container py-20 md:py-28 grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow !text-twilight">Cypher Rooms</p>
              <h2 id="rooms-title" className="text-heading md:text-heading-lg display-compressed mt-3">
                The circle, online.
              </h2>
              <p className="text-body text-[#4a4a4a] mt-4 max-w-md">
                Every room shows who is on the mic, how many bars they have left and who is up next. No guessing, no
                talking over each other.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "Host-set turn rules: 8 bars, 16 bars, or an open jam",
                  "Your place in the queue, always visible",
                  "Listeners react live; the week's top spitters get featured",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-body">
                    <Check size={20} className="text-signal shrink-0 mt-0.5" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" variant="inverse" className="mt-10">
                <Link to="/sign-in">
                  Browse live rooms <ArrowRight size={18} aria-hidden />
                </Link>
              </Button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {ROOMS.map((r) => (
                <div key={r.id} className="rounded-card bg-whiteout border border-[#e5e5e5] p-card">
                  <div className="flex items-center gap-2 text-caption text-[#4a4a4a]">
                    <span className="live-dot" aria-hidden />
                    {r.listeners} listening
                  </div>
                  <p className="text-body font-medium mt-3 leading-snug">{r.title}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <Avatar src={r.onMic.avatar} name={r.onMic.name} size={28} />
                    <span className="text-caption text-[#4a4a4a]">{r.onMic.name} on the mic</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" aria-labelledby="features-title" className="page-container py-20 md:py-28 scroll-mt-20">
          <p className="eyebrow">Everything around the room</p>
          <h2 id="features-title" className="text-heading md:text-heading-lg display-compressed mt-3">
            From first verse to first sale.
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-card bg-raised border border-line p-6">
                <f.icon size={24} className="text-fg" aria-hidden />
                <h3 className="text-subheading font-medium mt-6">{f.title}</h3>
                <p className="text-body text-fg-2 mt-2">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison */}
        <section aria-labelledby="compare-title" className="page-container pb-20 md:pb-28">
          <h2 id="compare-title" className="text-subheading font-medium">
            How it compares
          </h2>
          <p className="text-body text-fg-2 mt-1">By category of app, not by brand.</p>
          <div className="mt-6 overflow-x-auto rounded-card border border-line">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="p-4 text-caption font-medium text-fg-2 w-[36%]">
                    Feature
                  </th>
                  <th scope="col" className="p-4 text-caption font-medium text-fg text-center bg-raised">
                    CypherConnect
                  </th>
                  <th scope="col" className="p-4 text-caption font-medium text-fg-2 text-center">
                    Rap recording apps
                  </th>
                  <th scope="col" className="p-4 text-caption font-medium text-fg-2 text-center">
                    Beat stores
                  </th>
                  <th scope="col" className="p-4 text-caption font-medium text-fg-2 text-center">
                    Streaming
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((c) => (
                  <tr key={c.row} className="border-b border-line last:border-0">
                    <th scope="row" className="p-4 text-body font-regular">
                      {c.row}
                    </th>
                    <td className="p-4 bg-raised"><Mark on={c.us} /></td>
                    <td className="p-4"><Mark on={c.rec} /></td>
                    <td className="p-4"><Mark on={c.store} /></td>
                    <td className="p-4"><Mark on={c.stream} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="border-t border-line scroll-mt-20">
          <div className="page-container py-20 md:py-28 grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="eyebrow">FAQ</p>
              <h2 id="faq-title" className="text-heading display-compressed mt-3">
                Before you step in
              </h2>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {FAQ.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex items-center justify-between gap-4 min-h-[60px] py-4 cursor-pointer list-none text-body font-medium">
                    {f.q}
                    <span className="text-fg-2 text-subheading transition-transform group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="pb-5 text-body text-fg-2 max-w-2xl">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="page-container pb-20">
          <div className="rounded-card bg-signal text-void p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <Radio size={28} aria-hidden />
              <h2 className="text-heading display-compressed mt-4">There's a room live right now.</h2>
              <p className="text-body mt-2">Free to join. Takes about a minute.</p>
            </div>
            <Button asChild size="lg" variant="inverse">
              <Link to="/sign-in">
                Join free <ArrowRight size={18} aria-hidden />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-line" style={{ paddingBottom: "var(--safe-bottom)" }}>
        <div className="page-container py-12 grid gap-8 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <Logo className="w-7 h-7" />
              <span className="text-body font-medium">CypherConnect</span>
            </div>
            <p className="text-caption text-fg-2 mt-3 max-w-xs">
              Built for the voices that don't get heard.
            </p>
          </div>
          <nav aria-label="Product">
            <p className="text-caption font-medium text-fg mb-3">Product</p>
            <ul className="space-y-2 text-caption text-fg-2">
              <li><a href="#rooms" className="hover:text-fg">Cypher Rooms</a></li>
              <li><a href="#features" className="hover:text-fg">Open mics</a></li>
              <li><a href="#features" className="hover:text-fg">Beat market</a></li>
            </ul>
          </nav>
          <nav aria-label="Company">
            <p className="text-caption font-medium text-fg mb-3">Company</p>
            <ul className="space-y-2 text-caption text-fg-2">
              <li><Link to="/about" className="hover:text-fg">About</Link></li>
              <li><a href="#faq" className="hover:text-fg">FAQ</a></li>
            </ul>
          </nav>
        </div>
        <div className="page-container py-6 border-t border-line text-caption text-fg-3">
          © 2026 CypherConnect
        </div>
      </footer>
    </div>
  );
}
