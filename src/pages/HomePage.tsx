import { Link } from "react-router-dom";
import { ArrowRight, Mic2, Plus, ShoppingBag } from "lucide-react";
import { SectionHeader, Button } from "@/components/cc/primitives";
import { RoomCard, BeatRow, PlayButton } from "@/components/cc/cards";
import { useRooms } from "@/data/roomStore";
import { BEATS, OPEN_MICS, FEED, compact } from "@/data/catalog";

/*
 * Home answers "what can I do right now?" in priority order:
 * 1. Live rooms (the USP, and time-sensitive)
 * 2. Three quick actions (Hick's law: few, clear choices)
 * 3. Open mics with open slots, trending beats, community activity
 */
export function HomePage() {
  const rooms = useRooms();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const listening = rooms.reduce((n, r) => n + r.listeners, 0);

  return (
    <div className="page-container">
      <header className="pt-6 md:pt-10 pb-8">
        <p className="text-body text-fg-2">{greeting}, Tanishq</p>
        <h1 className="text-heading md:text-heading-lg display-compressed mt-1">
          {rooms.length} rooms live
        </h1>
        <p className="text-body text-fg-2 mt-2">{listening.toLocaleString("en-IN")} people are listening right now.</p>
      </header>

      {/* Quick actions */}
      <section aria-label="Quick actions" className="grid grid-cols-3 gap-2 md:gap-3 mb-12">
        {[
          { to: "/cypher-rooms?host=1", icon: Plus, label: "Host a room" },
          { to: "/open-mics", icon: Mic2, label: "Book a slot" },
          { to: "/beat-market", icon: ShoppingBag, label: "Find a beat" },
        ].map((a) => (
          <Link
            key={a.label}
            to={a.to}
            className="rounded-card bg-raised border border-line p-4 md:p-card flex flex-col gap-6 hover:border-line-strong transition-colors"
          >
            <a.icon size={22} aria-hidden />
            <span className="text-caption md:text-body font-medium">{a.label}</span>
          </Link>
        ))}
      </section>

      {/* Live rooms */}
      <section aria-labelledby="live-h" className="mb-12">
        <SectionHeader id="live-h" title="Live in Cypher Rooms" to="/cypher-rooms" />
        <div className="-mx-4 px-4 md:mx-0 md:px-0 flex gap-3 overflow-x-auto no-scrollbar snap-x md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible">
          {rooms.slice(0, 3).map((r) => (
            <div key={r.id} className="snap-start md:w-auto">
              <RoomCard room={r} compact />
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
        {/* Beats */}
        <section aria-labelledby="beats-h">
          <SectionHeader id="beats-h" title="Trending beats" to="/beat-market" />
          <div className="-mx-3">
            {BEATS.slice(0, 4).map((b) => (
              <BeatRow key={b.id} beat={b} />
            ))}
          </div>
        </section>

        {/* Open mics */}
        <section aria-labelledby="mics-h">
          <SectionHeader id="mics-h" title="Open mics with slots" to="/open-mics" />
          <ul className="space-y-2">
            {OPEN_MICS.filter((m) => m.slotsLeft > 0).map((m) => (
              <li key={m.id}>
                <Link
                  to="/open-mics"
                  className="flex items-center gap-4 p-3 rounded-card border border-line hover:border-line-strong transition-colors"
                >
                  <img src={m.cover} alt="" className="w-12 h-12 rounded-image object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-body font-medium truncate">{m.title}</p>
                    <p className="text-caption text-fg-2">
                      {m.status === "live" ? "Live now" : m.when} · {m.slotsLeft} slots left
                    </p>
                  </div>
                  <ArrowRight size={18} className="text-fg-3" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Communities */}
      <section aria-labelledby="feed-h" className="mt-12">
        <SectionHeader id="feed-h" title="From your communities" to="/communities" />
        <div className="grid gap-3 md:grid-cols-3">
          {FEED.map((p) => (
            <article key={p.id} className="rounded-card bg-raised border border-line p-card flex flex-col">
              <div className="flex items-center gap-3">
                <img src={p.avatar} alt="" className="w-9 h-9 rounded-pill object-cover" />
                <div className="min-w-0">
                  <p className="text-caption font-medium truncate">{p.author}</p>
                  <p className="text-caption text-fg-3">
                    {p.community} · {p.time}
                  </p>
                </div>
              </div>
              <p className="text-body text-fg-2 mt-3 flex-1">{p.body}</p>
              {p.track && (
                <div className="mt-4 flex items-center gap-3 p-2 rounded-lg bg-raised-2">
                  <PlayButton
                    id={p.id}
                    title={p.track.title}
                    subtitle={p.track.artist}
                    cover={p.track.cover}
                    src={p.track.audioSrc}
                    size={36}
                  />
                  <span className="text-caption truncate">{p.track.title}</span>
                </div>
              )}
              <p className="text-caption text-fg-3 mt-4">
                {compact(p.likes)} likes · {p.comments} replies
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-12 rounded-card border border-line p-card md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-subheading font-medium">Not sure where to start?</p>
          <p className="text-body text-fg-2 mt-1">Listen in on a room first. Nobody can hear you until you request the mic.</p>
        </div>
        <Button asChild variant="secondary">
          <Link to={`/cypher-rooms/${rooms[0]?.id ?? ""}`}>Listen in</Link>
        </Button>
      </div>
    </div>
  );
}
