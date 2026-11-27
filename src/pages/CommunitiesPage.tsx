import * as React from "react";
import { Heart, MessageCircle } from "lucide-react";
import { PageHeader, Button, Chip, ChipRow } from "@/components/cc/primitives";
import { PlayButton } from "@/components/cc/cards";
import { useToast } from "@/components/cc/toast";
import { COMMUNITIES, FEED, compact } from "@/data/catalog";
import { cn } from "@/lib/utils";

export function CommunitiesPage() {
  const toast = useToast();
  const [joined, setJoined] = React.useState<Set<string>>(new Set(["c1"]));
  const [liked, setLiked] = React.useState<Set<string>>(new Set());
  const [tab, setTab] = React.useState<"feed" | "browse">("feed");

  const flip = (set: Set<string>, id: string) => {
    const n = new Set(set);
    if (n.has(id)) n.delete(id);
    else n.add(id);
    return n;
  };

  const toggleJoin = (id: string, name: string) => {
    const was = joined.has(id);
    setJoined((s) => flip(s, id));
    toast({
      message: was ? `Left ${name}` : `Joined ${name}`,
      action: { label: "Undo", onClick: () => setJoined((s) => flip(s, id)) },
    });
  };

  return (
    <div className="page-container">
      <PageHeader
        title="Communities"
        description="Scene-specific groups for feedback, presets and collabs."
      />

      <ChipRow label="View">
        <Chip selected={tab === "feed"} onClick={() => setTab("feed")}>Your feed</Chip>
        <Chip selected={tab === "browse"} onClick={() => setTab("browse")}>Browse all</Chip>
      </ChipRow>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_320px]">
        {tab === "feed" ? (
          <div className="space-y-3">
            {FEED.map((p) => {
              const isLiked = liked.has(p.id);
              return (
                <article key={p.id} className="rounded-card bg-raised border border-line p-card">
                  <header className="flex items-center gap-3">
                    <img src={p.avatar} alt="" className="w-10 h-10 rounded-pill object-cover" />
                    <div className="min-w-0">
                      <p className="text-body font-medium truncate">{p.author}</p>
                      <p className="text-caption text-fg-3">
                        in {p.community} · {p.time} ago
                      </p>
                    </div>
                  </header>
                  <p className="text-body text-fg-2 mt-3">{p.body}</p>
                  {p.track && (
                    <div className="mt-4 flex items-center gap-3 p-2 rounded-lg bg-raised-2">
                      <img src={p.track.cover} alt="" className="w-12 h-12 rounded-md object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-body font-medium truncate">{p.track.title}</p>
                        <p className="text-caption text-fg-2">{p.track.artist}</p>
                      </div>
                      <PlayButton id={p.id} title={p.track.title} subtitle={p.track.artist} cover={p.track.cover} src={p.track.audioSrc} />
                    </div>
                  )}
                  <footer className="mt-3 -ml-2 flex items-center gap-1">
                    <button
                      onClick={() => setLiked((s) => flip(s, p.id))}
                      aria-pressed={isLiked}
                      className="h-tap px-2 inline-flex items-center gap-2 rounded-button text-caption text-fg-2 hover:text-fg hover:bg-raised-2"
                    >
                      <Heart size={18} aria-hidden className={cn(isLiked && "fill-signal text-signal")} />
                      <span className="tabular-nums">{compact(p.likes + (isLiked ? 1 : 0))}</span>
                      <span className="sr-only">likes</span>
                    </button>
                    <button className="h-tap px-2 inline-flex items-center gap-2 rounded-button text-caption text-fg-2 hover:text-fg hover:bg-raised-2">
                      <MessageCircle size={18} aria-hidden />
                      <span className="tabular-nums">{p.comments}</span>
                      <span className="sr-only">replies</span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {COMMUNITIES.map((c) => (
              <CommunityCard key={c.id} c={c} joined={joined.has(c.id)} onToggle={() => toggleJoin(c.id, c.name)} />
            ))}
          </div>
        )}

        <aside>
          <h2 className="text-body font-medium mb-3">Your communities</h2>
          {joined.size === 0 ? (
            <p className="text-caption text-fg-2">You haven't joined any yet. Browse all to find your scene.</p>
          ) : (
            <ul className="space-y-1">
              {COMMUNITIES.filter((c) => joined.has(c.id)).map((c) => (
                <li key={c.id} className="flex items-center gap-3 p-2 -mx-2 rounded-lg">
                  <img src={c.cover} alt="" className="w-9 h-9 rounded-md object-cover" />
                  <span className="flex-1 text-body truncate">{c.name}</span>
                  <Button size="sm" variant="ghost" onClick={() => toggleJoin(c.id, c.name)}>
                    Leave
                  </Button>
                </li>
              ))}
            </ul>
          )}
          {tab === "feed" && (
            <Button variant="secondary" block className="mt-4" onClick={() => setTab("browse")}>
              Find more communities
            </Button>
          )}
        </aside>
      </div>
    </div>
  );
}

function CommunityCard({
  c,
  joined,
  onToggle,
}: {
  c: (typeof COMMUNITIES)[number];
  joined: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-card bg-raised border border-line p-card flex flex-col">
      <div className="flex items-center gap-3">
        <img src={c.cover} alt="" className="w-12 h-12 rounded-image object-cover" />
        <div className="min-w-0">
          <p className="text-body font-medium truncate">{c.name}</p>
          <p className="text-caption text-fg-2">{compact(c.members)} members</p>
        </div>
      </div>
      <p className="text-body text-fg-2 mt-3 flex-1">{c.blurb}</p>
      <Button className="mt-4" variant={joined ? "secondary" : "primary"} onClick={onToggle} aria-pressed={joined}>
        {joined ? "Joined" : "Join"}
      </Button>
    </div>
  );
}
