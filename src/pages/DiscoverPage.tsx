import * as React from "react";
import { Link } from "react-router-dom";
import { PageHeader, Chip, ChipRow, SectionHeader, SearchField, EmptyState, Button, Avatar } from "@/components/cc/primitives";
import { PlayButton, RoomCard } from "@/components/cc/cards";
import { RELEASES, COMMUNITIES, compact } from "@/data/catalog";
import { TOP_SPITTERS } from "@/data/rooms";
import { useRooms } from "@/data/roomStore";

const GENRES = ["All", ...Array.from(new Set(RELEASES.map((r) => r.genre)))];

export function DiscoverPage() {
  const rooms = useRooms();
  const [genre, setGenre] = React.useState("All");
  const [q, setQ] = React.useState("");

  const releases = RELEASES.filter((r) => {
    if (genre !== "All" && r.genre !== genre) return false;
    const s = q.trim().toLowerCase();
    return !s || r.title.toLowerCase().includes(s) || r.artist.toLowerCase().includes(s);
  });

  return (
    <div className="page-container">
      <PageHeader title="Discover" description="New releases, artists on the rise and rooms worth dropping into." />

      <div className="space-y-3 mb-10">
        <SearchField
          label="Search music and artists"
          placeholder="Search releases and artists"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onClear={() => setQ("")}
        />
        <ChipRow label="Filter by genre">
          {GENRES.map((g) => (
            <Chip key={g} selected={genre === g} onClick={() => setGenre(g)}>
              {g}
            </Chip>
          ))}
        </ChipRow>
      </div>

      <section aria-labelledby="rel-h" className="mb-12">
        <SectionHeader id="rel-h" title="New releases" />
        {releases.length === 0 ? (
          <EmptyState
            title="No releases found"
            body="Try a different genre or search term."
            action={
              <Button variant="secondary" onClick={() => { setGenre("All"); setQ(""); }}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
            {releases.map((r) => (
              <article key={r.id} className="group">
                <div className="relative aspect-square rounded-image overflow-hidden bg-raised">
                  <img src={r.cover} alt="" className="w-full h-full object-cover" loading="lazy" />
                  <PlayButton
                    id={r.id}
                    title={r.title}
                    subtitle={r.artist}
                    cover={r.cover}
                    src={r.audioSrc}
                    size={48}
                    className="absolute right-3 bottom-3 shadow-lg"
                  />
                </div>
                <h3 className="text-body font-medium mt-3 truncate">{r.title}</h3>
                <p className="text-caption text-fg-2 truncate">
                  {r.artist} · {compact(r.plays)} plays
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="art-h" className="mb-12">
        <SectionHeader id="art-h" title="Rising in the cypher" description="Most votes in Cypher Rooms this week" to="/cypher-rooms" linkLabel="Rooms" />
        <ul className="-mx-4 px-4 md:mx-0 md:px-0 flex gap-4 overflow-x-auto no-scrollbar">
          {TOP_SPITTERS.map((s) => (
            <li key={s.id} className="shrink-0 w-32 text-center">
              <Avatar src={s.avatar} name={s.name} size={96} className="mx-auto" />
              <p className="text-body font-medium mt-3 truncate">{s.name}</p>
              <p className="text-caption text-fg-2">{s.wins} wins</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="rooms-h" className="mb-12">
        <SectionHeader id="rooms-h" title="Live rooms" to="/cypher-rooms" />
        <div className="grid gap-3 md:grid-cols-2">
          {rooms.slice(0, 2).map((r) => (
            <RoomCard key={r.id} room={r} />
          ))}
        </div>
      </section>

      <section aria-labelledby="com-h">
        <SectionHeader id="com-h" title="Communities to join" to="/communities" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {COMMUNITIES.map((c) => (
            <Link
              key={c.id}
              to="/communities"
              className="flex items-center gap-3 p-3 rounded-card border border-line hover:border-line-strong transition-colors"
            >
              <img src={c.cover} alt="" className="w-12 h-12 rounded-image object-cover" />
              <div className="min-w-0">
                <p className="text-body font-medium truncate">{c.name}</p>
                <p className="text-caption text-fg-2">{compact(c.members)} members</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
