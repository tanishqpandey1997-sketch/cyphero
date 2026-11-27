import { Link } from "react-router-dom";
import { Pause, Play } from "lucide-react";
import { Avatar, LiveBadge, Tag } from "@/components/cc/primitives";
import { usePlayer } from "@/components/cc/player";
import { FORMAT_LABEL, turnLabel, type CypherRoom } from "@/data/rooms";
import { formatInr, type Beat } from "@/data/catalog";
import { cn } from "@/lib/utils";

/* Shared cards keep every list in the app looking and behaving the same
   (Nielsen #4: consistency and standards; Jakob's law). */

export function RoomCard({ room, compact }: { room: CypherRoom; compact?: boolean }) {
  const total = room.barsPerTurn ?? 0;
  return (
    <Link
      to={`/cypher-rooms/${room.id}`}
      className={cn(
        "group block rounded-card bg-raised border border-line p-card transition-colors hover:border-line-strong",
        compact && "w-[280px] shrink-0",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <LiveBadge className="bg-raised-2" />
        <span className="text-caption text-fg-2">{room.listeners} listening</span>
      </div>

      <h3 className="text-body font-medium mt-4 leading-snug group-hover:underline underline-offset-4">{room.title}</h3>
      <p className="text-caption text-fg-2 mt-1">
        {FORMAT_LABEL[room.format]} · {turnLabel(room)}
      </p>

      <div className="mt-5 flex items-center gap-3">
        <Avatar src={room.onMic.avatar} name={room.onMic.name} size={36} ring />
        <div className="flex-1 min-w-0">
          <p className="text-caption text-fg-3">On the mic</p>
          <p className="text-caption font-medium text-fg truncate">{room.onMic.name}</p>
        </div>
        <div className="flex -space-x-2" aria-label={`${room.queue.length} in queue`}>
          {room.queue.slice(0, 3).map((p) => (
            <Avatar key={p.id} src={p.avatar} name={p.name} size={24} className="border-2 border-raised" />
          ))}
        </div>
      </div>

      {total > 0 && (
        <div className="mt-4 h-1 rounded-pill bg-line overflow-hidden" aria-hidden>
          <div className="h-full bg-signal" style={{ width: `${(room.currentBar / total) * 100}%` }} />
        </div>
      )}

      {!compact && (
        <div className="mt-4 flex flex-wrap gap-2">
          {room.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      )}
    </Link>
  );
}

export function PlayButton({
  id,
  title,
  subtitle,
  cover,
  src,
  size = 44,
  className,
}: {
  id: string;
  title: string;
  subtitle: string;
  cover?: string;
  src: string;
  size?: number;
  className?: string;
}) {
  const player = usePlayer();
  const active = player.isCurrent(id) && player.playing;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        player.play({ id, title, subtitle, cover, src });
      }}
      aria-label={active ? `Pause ${title}` : `Play ${title}`}
      aria-pressed={active}
      className={cn(
        "grid place-items-center rounded-pill bg-whiteout text-ink hover:bg-haze shrink-0 transition-transform active:scale-95",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {active ? <Pause size={size * 0.42} fill="currentColor" /> : <Play size={size * 0.42} fill="currentColor" className="ml-0.5" />}
    </button>
  );
}

export function BeatRow({
  beat,
  onLicense,
  onBarter,
}: {
  beat: Beat;
  onLicense?: () => void;
  onBarter?: () => void;
}) {
  return (
    <div className="flex items-center gap-4 p-3 rounded-card hover:bg-raised transition-colors">
      <div className="relative shrink-0">
        <img src={beat.cover} alt="" className="w-16 h-16 rounded-image object-cover" loading="lazy" />
        <PlayButton
          id={beat.id}
          title={beat.title}
          subtitle={beat.producer}
          cover={beat.cover}
          src={beat.audioSrc}
          size={36}
          className="absolute inset-0 m-auto"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-body font-medium truncate">{beat.title}</p>
        <p className="text-caption text-fg-2 truncate">
          {beat.producer} · {beat.bpm} BPM · {beat.musicalKey}
        </p>
        {beat.allowBarter && <p className="text-caption text-signal mt-0.5">Open to barter</p>}
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span className="hidden sm:inline text-body font-medium tabular-nums w-20 text-right">{formatInr(beat.priceInr)}</span>
        {onBarter && beat.allowBarter && (
          <button
            onClick={onBarter}
            className="hidden md:inline-flex h-tap px-3 items-center rounded-button text-caption text-fg-2 border border-line hover:text-fg hover:border-line-strong"
          >
            Offer barter
          </button>
        )}
        {onLicense && (
          <button
            onClick={onLicense}
            className="h-tap px-4 inline-flex items-center rounded-button bg-raised-2 border border-line text-caption font-medium hover:border-line-strong"
          >
            <span className="sm:hidden">{formatInr(beat.priceInr)}</span>
            <span className="hidden sm:inline">License</span>
          </button>
        )}
      </div>
    </div>
  );
}
