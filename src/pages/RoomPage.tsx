import * as React from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft, Flame, LogOut, Share2, Users } from "lucide-react";
import { MicIcon } from "@/components/cc/icons";
import { Avatar, Button, EmptyState, LiveBadge, Tag } from "@/components/cc/primitives";
import { PlayButton } from "@/components/cc/cards";
import { useToast } from "@/components/cc/toast";
import { usePlayer } from "@/components/cc/player";
import { Tape, MarkerNote, BarMeter, Eq } from "@/components/cc/flavor";
import { haptic } from "@/lib/haptics";
import { useRequireAccount } from "@/auth/useRequireAccount";
import { ConnectButton } from "@/components/cc/connect";
import { findArtist } from "@/data/artists";
import { useRooms, ME } from "@/data/roomStore";
import { FORMAT_LABEL, turnLabel } from "@/data/rooms";
import { cn } from "@/lib/utils";

/*
 * The room view puts system status first (Nielsen #1): who is on the mic,
 * how much of their turn is left, who is next, and where you are in line.
 * One primary action at a time (Von Restorff), always in the thumb zone
 * on phones.
 */
export function RoomPage() {
  const { id } = useParams();
  const rooms = useRooms();
  const room = rooms.find((r) => r.id === id);
  const toast = useToast();
  const player = usePlayer();
  const requireAccount = useRequireAccount();

  const [inQueue, setInQueue] = React.useState(false);
  const [passed, setPassed] = React.useState(false);
  const [bar, setBar] = React.useState(room?.currentBar ?? 0);
  const [fire, setFire] = React.useState(0);
  const [bursts, setBursts] = React.useState<number[]>([]);
  const react = () => {
    haptic.tap();
    setFire((n) => n + 1);
    const id = Date.now();
    setBursts((b) => [...b.slice(-4), id]);
    window.setTimeout(() => setBursts((b) => b.filter((x) => x !== id)), 950);
  };

  const total = room?.barsPerTurn ?? null;

  // simulate the turn clock: one bar every ~3.75s at 16 bars/60s
  React.useEffect(() => {
    if (!room || !total) return;
    const ms = ((room.secondsPerTurn ?? 60) / total) * 1000;
    const t = window.setInterval(() => setBar((b) => (b >= total ? 1 : b + 1)), ms);
    return () => window.clearInterval(t);
  }, [room, total]);

  if (!room) {
    return (
      <div className="page-container pt-10">
        <EmptyState
          title="This room has ended"
          body="The host closed it or the link is old. There are other rooms live right now."
          action={
            <Button asChild>
              <Link to="/cypher-rooms">See live rooms</Link>
            </Button>
          }
        />
      </div>
    );
  }

  // the host starts on the mic; passing it moves them to the back of the queue
  const hostOnMic = room.onMic.id === ME.id && !passed;
  const onMic = room.onMic.id === ME.id && passed ? room.queue[0] ?? ME : room.onMic;
  const baseQueue = room.onMic.id === ME.id && passed ? room.queue.slice(1) : room.queue;
  const queue = inQueue ? [...baseQueue, ME] : baseQueue;
  const myPosition = inQueue ? queue.length : null;
  const secondsLeft =
    total && room.secondsPerTurn ? Math.max(0, Math.round(((total - bar) / total) * room.secondsPerTurn)) : null;

  const toggleQueue = () => {
    if (!inQueue && !requireAccount("take the mic")) return;
    haptic.thump();
    if (inQueue) {
      setInQueue(false);
      toast({ message: "You left the queue", action: { label: "Undo", onClick: () => setInQueue(true) } });
    } else {
      setInQueue(true);
      toast({
        message: `You're #${room.queue.length + 1} in line`,
        action: { label: "Undo", onClick: () => setInQueue(false) },
      });
    }
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: room.title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast({ message: "Link copied" });
      }
    } catch {
      /* user cancelled share sheet */
    }
  };

  return (
    <div className="page-container">
      <nav aria-label="Breadcrumb" className="pt-4">
        <Link
          to="/cypher-rooms"
          className="inline-flex items-center gap-1 h-tap -ml-2 px-2 rounded-button text-body text-fg-2 hover:text-fg"
        >
          <ChevronLeft size={18} aria-hidden /> Cypher Rooms
        </Link>
      </nav>

      <header className="pt-2 pb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <LiveBadge className="bg-raised" />
            <span className="text-caption text-fg-2 inline-flex items-center gap-1">
              <Users size={14} aria-hidden /> {room.listeners} listening
            </span>
          </div>
          <h1 className="text-heading md:text-heading-lg display-compressed mt-3">{room.title}</h1>
          <p className="text-body text-fg-2 mt-2">
            Hosted by {room.host.name} · {FORMAT_LABEL[room.format]} · {turnLabel(room)}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={share}>
            <Share2 size={18} aria-hidden /> Share
          </Button>
          <Button asChild variant="ghost">
            <Link to="/cypher-rooms">
              <LogOut size={18} aria-hidden /> Leave
            </Link>
          </Button>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Stage */}
        <section aria-labelledby="stage-h" className="rounded-card bg-raised border border-line overflow-hidden">
          <h2 id="stage-h" className="sr-only">
            Stage
          </h2>
          <div className="p-6 md:p-10 flex flex-col items-center text-center">
            <Tape tone="live">On the mic</Tape>
            <div className="relative mt-6">
              <Avatar src={onMic.avatar} name={onMic.name} size={120} ring />
            </div>
            <p className="text-subheading font-medium mt-6">{hostOnMic ? "You" : onMic.name}</p>
            {!hostOnMic && findArtist(onMic.id) && (
              <div className="mt-3">
                <ConnectButton artist={findArtist(onMic.id)!} size="sm" className="h-tap" />
              </div>
            )}

            {total ? (
              <div className="w-full max-w-sm mt-6" aria-live="off">
                <div className="flex justify-between text-caption text-fg-2 mb-2 tabular-nums">
                  <span>
                    Bar {bar} of {total}
                  </span>
                  <span>{secondsLeft}s left</span>
                </div>
                <BarMeter total={total} current={bar} />
              </div>
            ) : (
              <p className="text-caption text-fg-2 mt-4 inline-flex items-center gap-2">
                <Eq className="text-live" /> Open jam: no clock
              </p>
            )}
          </div>

          <div className="border-t border-line p-4 md:px-6 flex items-center gap-4">
            <PlayButton
              id={`room-${room.id}`}
              title={room.beat.title}
              subtitle={`${room.title} · live`}
              src={room.beat.audioSrc}
            />
            <div className="flex-1 min-w-0">
              <p className="text-caption text-fg-3">Beat</p>
              <p className="text-body font-medium truncate">
                {room.beat.title} · {room.beat.bpm} BPM
              </p>
              <p className="text-caption text-fg-2 truncate">Prod. {room.beat.producer}</p>
            </div>
            <button
              onClick={react}
              aria-label={`React with fire, ${fire} so far`}
              className="relative h-tap px-3 inline-flex items-center gap-2 rounded-button border border-line hover:border-line-strong text-body active:scale-95 transition-transform"
            >
              {bursts.map((id) => (
                <Flame key={id} size={22} className="burst text-live motion-reduce:hidden" aria-hidden />
              ))}
              <Flame size={18} aria-hidden className={cn(fire > 0 && "text-live")} />
              <span className="tabular-nums">{fire}</span>
            </button>
          </div>
        </section>

        {/* Queue */}
        <aside className="space-y-4">
          <section aria-labelledby="queue-h" className="rounded-card bg-raised border border-line p-card">
            <div className="flex items-baseline justify-between">
              <h2 id="queue-h" className="text-body font-medium">
                Up next
              </h2>
              <span className="text-caption text-fg-3">{queue.length} in queue</span>
            </div>
            <ol className="mt-4 space-y-1">
              {queue.map((p, i) => {
                const mine = p.id === ME.id;
                return (
                  <li
                    key={p.id + i}
                    className={cn("flex items-center gap-3 p-2 -mx-2 rounded-lg", mine && "bg-live/10")}
                  >
                    <span className="w-5 text-caption text-fg-3 tabular-nums">{i + 1}</span>
                    <Avatar src={p.avatar} name={p.name} size={32} />
                    <span className="flex-1 text-caption font-medium truncate">{mine ? "You" : p.name}</span>
                    {mine && i !== 0 && <MarkerNote className="text-[15px]">that's you</MarkerNote>}
                    {i === 0 && <Tape className="text-[13px]">{mine ? "You're up next" : "Up next"}</Tape>}
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Primary action: sticky in the thumb zone on phones */}
          <div className={`fixed lg:static z-40 inset-x-0 ${player.track ? "bottom-[calc(var(--tabbar-h)+var(--safe-bottom)+72px)]" : "bottom-[calc(var(--tabbar-h)+var(--safe-bottom))]"} lg:bottom-auto bg-void/95 lg:bg-transparent border-t border-line lg:border-0 p-3 lg:p-0 backdrop-blur-md lg:backdrop-blur-0`}>
            {hostOnMic ? (
              <Button
                block
                size="lg"
                onClick={() => {
                  haptic.success();
                  setPassed(true);
                  setBar(1);
                  toast({
                    message: `Mic passed to ${room.queue[0]?.name ?? "the room"}`,
                    action: { label: "Undo", onClick: () => setPassed(false) },
                  });
                }}
              >
                <MicIcon size={18} aria-hidden />
                Pass the mic{room.queue[0] ? ` to ${room.queue[0].name}` : ""}
              </Button>
            ) : (
              <Button block size="lg" variant={inQueue ? "secondary" : "primary"} onClick={toggleQueue}>
                <MicIcon size={18} aria-hidden />
                {inQueue ? `Leave queue (you're #${myPosition})` : "Request the mic"}
              </Button>
            )}
            <p className="hidden lg:block text-caption text-fg-3 mt-2 text-center">
              {hostOnMic ? "You're live. Everyone in the room can hear you." : "Nobody hears you until it's your turn."}
            </p>
          </div>

          <section aria-labelledby="about-h" className="rounded-card border border-line p-card">
            <h2 id="about-h" className="text-body font-medium">
              About this room
            </h2>
            <p className="text-caption text-fg-2 mt-2">{room.description}</p>
            {room.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {room.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            )}
          </section>
        </aside>
      </div>
      {/* room for the fixed action bar (and mini player) on phones */}
      <div className={player.track ? "h-24 lg:hidden" : "h-6 lg:hidden"} aria-hidden />
    </div>
  );
}
