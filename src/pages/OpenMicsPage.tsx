import * as React from "react";
import { CalendarClock, Users } from "lucide-react";
import { PageHeader, Button, Chip, ChipRow, LiveBadge, EmptyState } from "@/components/cc/primitives";
import { useToast } from "@/components/cc/toast";
import { usePlayer } from "@/components/cc/player";
import { useRequireAccount } from "@/auth/useRequireAccount";
import { OPEN_MICS, type OpenMic } from "@/data/catalog";

export function OpenMicsPage() {
  const toast = useToast();
  const player = usePlayer();
  const requireAccount = useRequireAccount();
  const [view, setView] = React.useState<"all" | "live" | "upcoming">("all");
  const [booked, setBooked] = React.useState<Set<string>>(new Set());
  const [waitlist, setWaitlist] = React.useState<Set<string>>(new Set());

  const toggle = (set: Set<string>, id: string) => {
    const n = new Set(set);
    if (n.has(id)) n.delete(id);
    else n.add(id);
    return n;
  };

  const book = (m: OpenMic) => {
    if (!booked.has(m.id) && !requireAccount("book a slot")) return;
    setBooked((s) => toggle(s, m.id));
    const was = booked.has(m.id);
    toast({
      message: was ? `Slot released for ${m.title}` : `Slot reserved for ${m.title}`,
      action: { label: "Undo", onClick: () => setBooked((s) => toggle(s, m.id)) },
    });
  };

  const wait = (m: OpenMic) => {
    if (!waitlist.has(m.id) && !requireAccount("join the waitlist")) return;
    setWaitlist((s) => toggle(s, m.id));
    toast({ message: waitlist.has(m.id) ? "Removed from waitlist" : "You're on the waitlist. We'll notify you if a slot opens." });
  };

  const shown = OPEN_MICS.filter((m) => view === "all" || m.status === view);

  return (
    <div className="page-container">
      <PageHeader
        title="Open Mics"
        description="Scheduled stages with a fixed number of performer slots. Reserve one, or just watch."
      />

      <ChipRow label="Filter sessions">
        {(["all", "live", "upcoming"] as const).map((v) => (
          <Chip key={v} selected={view === v} onClick={() => setView(v)}>
            {v === "all" ? "All" : v === "live" ? "Live now" : "Upcoming"}
          </Chip>
        ))}
      </ChipRow>

      {shown.length === 0 ? (
        <div className="mt-6">
          <EmptyState title="Nothing here yet" body="Check upcoming sessions or come back later." />
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {shown.map((m) => {
            const isBooked = booked.has(m.id);
            const slots = m.slotsLeft - (isBooked ? 1 : 0);
            const full = m.slotsLeft === 0;
            return (
              <article key={m.id} className="rounded-card bg-raised border border-line overflow-hidden flex flex-col">
                <div className="relative aspect-[16/9]">
                  <img src={m.cover} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-void/80 to-transparent" aria-hidden />
                  <div className="absolute left-4 top-4">
                    {m.status === "live" ? (
                      <LiveBadge />
                    ) : (
                      <span className="inline-flex items-center gap-1.5 h-6 px-2 rounded-md bg-void/70 text-caption">
                        <CalendarClock size={14} aria-hidden /> {m.when}
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-card flex-1 flex flex-col">
                  <h2 className="text-subheading font-medium">{m.title}</h2>
                  <p className="text-caption text-fg-2 mt-1">
                    Hosted by {m.host} · {m.genre} · {m.stage}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-caption text-fg-2">
                    {m.viewers ? (
                      <span className="inline-flex items-center gap-1">
                        <Users size={14} aria-hidden /> {m.viewers.toLocaleString("en-IN")} watching
                      </span>
                    ) : null}
                    <span className={full ? "text-fg-3" : "text-fg"}>
                      {full ? "All slots taken" : `${slots} ${slots === 1 ? "slot" : "slots"} left`}
                    </span>
                  </div>
                  <div className="mt-auto pt-5 flex gap-2">
                    {m.status === "live" && (
                      <Button
                        variant="secondary"
                        block
                        onClick={() =>
                          player.play({
                            id: `mic-${m.id}`,
                            title: m.title,
                            subtitle: `Live on ${m.stage}`,
                            cover: m.cover,
                            src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
                          })
                        }
                      >
                        {player.isCurrent(`mic-${m.id}`) && player.playing ? "Listening" : "Listen live"}
                      </Button>
                    )}
                    {full ? (
                      <Button block variant={waitlist.has(m.id) ? "secondary" : "primary"} onClick={() => wait(m)}>
                        {waitlist.has(m.id) ? "On waitlist" : "Join waitlist"}
                      </Button>
                    ) : (
                      <Button block variant={isBooked ? "secondary" : "primary"} onClick={() => book(m)}>
                        {isBooked ? "Slot reserved · Cancel" : "Reserve a slot"}
                      </Button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
