import { Link } from "react-router-dom";
import { ArrowRight, Check, Minus } from "lucide-react";
import { CypherIcon, PadsIcon, RhymeBookIcon, SprayCanIcon, StageMicIcon } from "@/components/cc/icons";
import { Button, LiveBadge, Avatar } from "@/components/cc/primitives";
import { Logo } from "@/components/layout/AppShell";
import { ROOMS } from "@/data/rooms";
import { AmbientVideo } from "@/components/cc/ambient-video";
import { Tape } from "@/components/cc/flavor";
import { avatar, cover, IMG } from "@/data/images";

/*
 * Positioning: CypherConnect is where underground artists grow. They find
 * the right collaborators (rappers, producers, playback singers), find the
 * right stage, learn how the industry works, and stay aware of their scene.
 * Cypher Rooms is the signature feature, shown as proof, not the whole pitch.
 *
 * Competitor gap (research): recording apps are async and solo, beat stores
 * are cash-only storefronts, streaming is listen-and-comment, and generic
 * networks aren't built around the underground. None combines finding
 * collaborators, stages and industry knowledge in one place.
 */

const totalListening = ROOMS.reduce((n, r) => n + r.listeners, 0);

const ROLES = [
  { label: "Rappers", img: avatar(IMG.kidSolo, 400) },
  { label: "Beat producers", img: avatar(IMG.cyberBoy, 400) },
  { label: "Playback singers", img: avatar(IMG.soulEngineer, 400) },
  { label: "Vocalists", img: avatar(IMG.echoBreeze, 400) },
  { label: "Mix engineers", img: cover(IMG.mixer, 400, 400) },
  { label: "Hosts and venues", img: cover(IMG.jazzStage, 400, 400) },
];

const PILLARS = [
  {
    icon: SprayCanIcon,
    title: "Find your collaborators",
    body: "Search by role, genre, city and what they're looking for. A producer who needs a hook singer, a rapper who needs a beat: the match is the point.",
  },
  {
    icon: StageMicIcon,
    title: "Find the right stage",
    body: "Live Cypher Rooms every night, and open mics with real slots you can book. Start small, get heard, move up.",
  },
  {
    icon: RhymeBookIcon,
    title: "Learn the industry",
    body: "Plain-language guides on royalties, publishing, contracts and distribution, plus sessions with people who've done it.",
  },
  {
    icon: PadsIcon,
    title: "Trade beats and skills",
    body: "License beats, or trade instead of paying: a verse for a beat, a mix for a feature, a fair royalty split.",
  },
  {
    icon: SprayCanIcon,
    title: "Know your scene",
    body: "Who's dropping, who's performing, which rooms are live. Your city's underground in one feed, not scattered across ten apps.",
  },
];

const LEARN = [
  { tag: "Money", title: "How royalties actually reach you", time: "8 min read" },
  { tag: "Contracts", title: "Red flags in your first label deal", time: "12 min read" },
  { tag: "Release", title: "Distribution: getting on Spotify and JioSaavn", time: "6 min read" },
  { tag: "Rights", title: "Who owns the beat after a collab?", time: "7 min read" },
];

const COMPARE: { row: string; us: boolean; rec: boolean; store: boolean; social: boolean }[] = [
  { row: "Find collaborators by role and genre", us: true, rec: false, store: false, social: false },
  { row: "Live rooms and bookable open mics", us: true, rec: false, store: false, social: false },
  { row: "Industry guides and sessions", us: true, rec: false, store: false, social: false },
  { row: "License beats", us: true, rec: false, store: true, social: false },
  { row: "Trade work instead of cash", us: true, rec: false, store: false, social: false },
  { row: "Record and share tracks", us: true, rec: true, store: false, social: true },
];

const FAQ = [
  {
    q: "Who is it for?",
    a: "Independent and underground artists at any stage: rappers, beat producers, playback singers, vocalists, mix engineers, and the hosts and venues who put them on stage.",
  },
  {
    q: "Is it free?",
    a: "Your profile, finding collaborators, rooms, open mics and the learning guides are free. The beat market takes a fee only when a license or trade deal closes.",
  },
  {
    q: "How do I find the right collaborator?",
    a: "Filter artists by role, genre, city and what they're looking for, then listen to their work before you reach out. Cypher Rooms are also a good way to hear someone live first.",
  },
  {
    q: "I'm just starting out. Is that okay?",
    a: "Yes. That's who it's built for. Listen in on rooms, read the guides, and book a small open-mic slot when you're ready.",
  },
  {
    q: "Who owns what I make here?",
    a: "You do. Recordings stay yours, and collab and barter deals spell out the split before anyone agrees.",
  },
];

function Mark({ on }: { on: boolean }) {
  return on ? (
    <Check size={18} className="text-live mx-auto" aria-label="Yes" />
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
              ["#what", "What you can do"],
              ["#rooms", "Cypher Rooms"],
              ["#learn", "Learn"],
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
          <AmbientVideo
            src="/herobg.mov"
            poster="/herobg-poster.jpg"
            label="background video"
            videoClassName="grayscale opacity-60"
            controlClassName="right-4 md:right-8 top-[calc(var(--topbar-h)+var(--safe-top)+16px)]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void/30 via-void/55 to-void pointer-events-none" aria-hidden />

          <div className="relative page-container pt-16 md:pt-24 pb-16 md:pb-24">
            <Tape className="mb-8">For underground artists</Tape>

            <h1
              className="display-compressed text-fg"
              style={{ fontSize: "clamp(88px, 19vw, var(--text-display))", lineHeight: "var(--leading-display)" }}
            >
              Own your
              <br />
              scene.
            </h1>

            <div className="mt-10 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
              <div className="max-w-xl">
                <p className="text-subheading text-fg">
                  Find the producers, singers and rappers you should be working with. Find the stage that fits. Learn
                  how the industry really works.
                </p>
                <p className="text-body text-fg-2 mt-3">
                  CypherConnect is where underground artists connect, collaborate and grow, together.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg">
                    <Link to="/sign-in">
                      Join free <ArrowRight size={18} aria-hidden />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <a href="#what">See what you can do</a>
                  </Button>
                </div>
              </div>

              {/* Proof that the scene is active right now */}
              <Link
                to="/sign-in"
                className="block w-full md:w-[340px] rounded-card bg-raised/90 border border-line p-card hover:border-line-strong transition-colors"
                aria-label={`Preview: ${featured.title}, ${featured.listeners} listening`}
              >
                <div className="flex items-center justify-between">
                  <LiveBadge label={`${ROOMS.length} rooms live`} />
                  <span className="text-caption text-fg-2">{totalListening.toLocaleString("en-IN")} listening</span>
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
              </Link>
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section aria-labelledby="who-title" className="page-container py-16 md:py-20">
          <h2 id="who-title" className="eyebrow">
            Built for everyone behind the sound
          </h2>
          <ul className="mt-6 grid grid-cols-3 md:grid-cols-6 gap-3">
            {ROLES.map((r) => (
              <li key={r.label}>
                <div className="aspect-square rounded-image overflow-hidden bg-raised">
                  <img src={r.img} alt="" loading="lazy" className="w-full h-full object-cover grayscale" />
                </div>
                <p className="text-caption md:text-body font-medium mt-2">{r.label}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Five pillars */}
        <section id="what" aria-labelledby="what-title" className="border-t border-line scroll-mt-20">
          <div className="page-container py-20 md:py-28">
            <p className="eyebrow">What you can do</p>
            <h2 id="what-title" className="text-heading md:text-heading-lg display-compressed mt-3 max-w-3xl">
              Everything an independent artist needs to grow.
            </h2>
            <div className="mt-12 grid gap-px bg-line rounded-card overflow-hidden sm:grid-cols-2 lg:grid-cols-3">
              {PILLARS.map((p, i) => (
                <div key={p.title} className="bg-void p-6 md:p-8">
                  <div className="flex items-center justify-between">
                    <p.icon size={24} aria-hidden />
                    <span className="text-caption text-fg-3 tabular-nums">0{i + 1}</span>
                  </div>
                  <h3 className="text-subheading font-medium mt-8">{p.title}</h3>
                  <p className="text-body text-fg-2 mt-2">{p.body}</p>
                </div>
              ))}
              <div className="bg-live text-void p-6 md:p-8 flex flex-col justify-between">
                <p className="text-subheading font-medium">Start with a free profile. Everything else builds from there.</p>
                <Button asChild variant="inverse" className="mt-8 self-start">
                  <Link to="/sign-in">
                    Join free <ArrowRight size={18} aria-hidden />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Film strip */}
        <section aria-labelledby="film-title" className="relative h-[70vh] min-h-[420px] max-h-[760px] overflow-hidden">
          <AmbientVideo
            src="/overview1.mov"
            poster="/overview-poster.jpg"
            label="community film"
            controlClassName="right-4 md:right-8 bottom-4 md:bottom-8"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-void/10 pointer-events-none" aria-hidden />
          <div className="relative h-full page-container flex flex-col justify-end pb-10 md:pb-16 pointer-events-none">
            <p className="eyebrow !text-whiteout/80">The scene</p>
            <h2
              id="film-title"
              className="display-compressed mt-3 max-w-4xl"
              style={{ fontSize: "clamp(48px, 9vw, 120px)", lineHeight: "var(--leading-display)" }}
            >
              Every voice gets a turn.
            </h2>
          </div>
        </section>

        {/* Cypher Rooms: the signature feature */}
        <section id="rooms" aria-labelledby="rooms-title" className="bg-haze text-ink scroll-mt-20">
          <div className="page-container py-20 md:py-28 grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow !text-live-deep">Only on CypherConnect</p>
              <h2 id="rooms-title" className="text-heading md:text-heading-lg display-compressed mt-3">
                Cypher Rooms
              </h2>
              <p className="text-body text-[#4a4a4a] mt-4 max-w-md">
                The circle, online. Artists trade bars in rotation over a shared beat, live. It's the fastest way to
                get heard, and to hear who you might want to work with next.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "Host-set turns: 8 bars, 16 bars, or an open jam",
                  "Your place in the queue, always visible",
                  "Met someone good? Connect with them straight from the room",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-body">
                    <Check size={20} className="text-live-deep shrink-0 mt-0.5" aria-hidden />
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

        {/* Learn the industry */}
        <section id="learn" aria-labelledby="learn-title" className="page-container py-20 md:py-28 scroll-mt-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
            <div>
              <p className="eyebrow">Learn</p>
              <h2 id="learn-title" className="text-heading md:text-heading-lg display-compressed mt-3">
                Talent isn't the hard part. The business is.
              </h2>
              <p className="text-body text-fg-2 mt-4 max-w-md">
                Short, plain-language guides on the parts of the industry nobody explains: money, rights, contracts and
                releasing your music.
              </p>
            </div>
            <ul className="divide-y divide-line border-y border-line">
              {LEARN.map((l) => (
                <li key={l.title} className="py-5 flex items-center gap-4">
                  <span className="w-24 shrink-0 text-caption text-live">{l.tag}</span>
                  <span className="flex-1 text-body font-medium">{l.title}</span>
                  <span className="hidden sm:inline text-caption text-fg-3 shrink-0">{l.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Comparison */}
        <section aria-labelledby="compare-title" className="page-container pb-20 md:pb-28">
          <h2 id="compare-title" className="text-subheading font-medium">
            Why not just use what's already out there?
          </h2>
          <p className="text-body text-fg-2 mt-1">
            Each of these does one piece. None of them is built for growing in the underground.
          </p>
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
                    Social and streaming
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
                    <td className="p-4"><Mark on={c.social} /></td>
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
          <div className="rounded-card bg-live text-void p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <CypherIcon size={28} aria-hidden />
              <h2 className="text-heading display-compressed mt-4">Your scene is already here.</h2>
              <p className="text-body mt-2">Free to join. Your next collaborator might be online right now.</p>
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
              Where underground artists connect, collaborate and grow.
            </p>
          </div>
          <nav aria-label="Product">
            <p className="text-caption font-medium text-fg mb-3">Product</p>
            <ul className="space-y-2 text-caption text-fg-2">
              <li><a href="#what" className="hover:text-fg">Find collaborators</a></li>
              <li><a href="#rooms" className="hover:text-fg">Cypher Rooms</a></li>
              <li><a href="#learn" className="hover:text-fg">Learn</a></li>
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
