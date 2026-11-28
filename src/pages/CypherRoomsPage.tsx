import * as React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Plus } from "lucide-react";
import {
  PageHeader,
  Button,
  Chip,
  ChipRow,
  SearchField,
  EmptyState,
  Avatar,
  Field,
  inputStyles,
} from "@/components/cc/primitives";
import { RoomCard } from "@/components/cc/cards";
import { Modal } from "@/components/cc/modal";
import { useToast } from "@/components/cc/toast";
import { useRooms, createRoom, removeRoom } from "@/data/roomStore";
import { FORMAT_LABEL, TOP_SPITTERS, type RoomFormat } from "@/data/rooms";
import { useRequireAccount } from "@/auth/useRequireAccount";
import { useAuth } from "@/auth/AuthProvider";

const FILTERS: { id: "all" | RoomFormat; label: string }[] = [
  { id: "all", label: "All" },
  { id: "battle", label: "Battles" },
  { id: "cookup", label: "Beat cook-ups" },
  { id: "vocals", label: "Vocal jams" },
];

export function CypherRoomsPage() {
  const rooms = useRooms();
  const [params, setParams] = useSearchParams();
  const [filter, setFilter] = React.useState<(typeof FILTERS)[number]["id"]>("all");
  const [q, setQ] = React.useState("");
  const hostOpen = params.get("host") === "1";
  const requireAccount = useRequireAccount();
  const { ready, user, profile, profileLoaded } = useAuth();
  React.useEffect(() => {
    if (hostOpen && ready && (!user || profileLoaded) && !(user && profile)) requireAccount("host a room");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hostOpen, ready, user, profile, profileLoaded]);
  const setHostOpen = (open: boolean) => {
    const next = new URLSearchParams(params);
    if (open) next.set("host", "1");
    else next.delete("host");
    setParams(next, { replace: true });
  };

  const shown = rooms.filter((r) => {
    if (filter !== "all" && r.format !== filter) return false;
    const s = q.trim().toLowerCase();
    if (!s) return true;
    return [r.title, r.host.name, r.beat.title, ...r.tags].some((x) => x.toLowerCase().includes(s));
  });

  return (
    <div className="page-container">
      <PageHeader
        title="Cypher Rooms"
        description="Live circles with a shared beat and a turn queue. Listen in for free, request the mic when you're ready."
        actions={
          <Button onClick={() => requireAccount("host a room") && setHostOpen(true)}>
            <Plus size={18} aria-hidden /> Host a room
          </Button>
        }
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
        <div>
          <div className="space-y-3 mb-6">
            <SearchField
              label="Search rooms"
              placeholder="Search rooms, hosts, beats"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onClear={() => setQ("")}
            />
            <ChipRow label="Filter by format">
              {FILTERS.map((f) => (
                <Chip key={f.id} selected={filter === f.id} onClick={() => setFilter(f.id)}>
                  {f.label}
                </Chip>
              ))}
            </ChipRow>
          </div>

          <p className="text-caption text-fg-2 mb-3" aria-live="polite">
            {shown.length} {shown.length === 1 ? "room" : "rooms"} live
            {filter !== "all" && ` · ${FORMAT_LABEL[filter as RoomFormat]}`}
          </p>

          {shown.length === 0 ? (
            <EmptyState
              title="No rooms match that"
              body="Try another format, or clear the search. You can also start a room yourself."
              action={
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setQ("");
                      setFilter("all");
                    }}
                  >
                    Clear filters
                  </Button>
                  <Button onClick={() => requireAccount("host a room") && setHostOpen(true)}>Host a room</Button>
                </div>
              }
            />
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {shown.map((r) => (
                <RoomCard key={r.id} room={r} />
              ))}
            </div>
          )}
        </div>

        <aside className="space-y-6">
          <section aria-labelledby="top-h" className="rounded-card bg-raised border border-line p-card">
            <div className="flex items-baseline justify-between">
              <h2 id="top-h" className="text-body font-medium">
                Top spitters
              </h2>
              <span className="text-caption text-fg-3">This week</span>
            </div>
            <ol className="mt-4 space-y-3">
              {TOP_SPITTERS.map((s, i) => (
                <li key={s.id} className="flex items-center gap-3">
                  <span className="w-4 text-caption text-fg-3 tabular-nums">{i + 1}</span>
                  <Avatar src={s.avatar} name={s.name} size={36} />
                  <div className="flex-1 min-w-0">
                    <p className="text-caption font-medium truncate">{s.name}</p>
                    <p className="text-caption text-fg-3">
                      {s.votes.toLocaleString("en-IN")} votes · {s.wins} wins
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="rules-h" className="rounded-card border border-line p-card">
            <h2 id="rules-h" className="text-body font-medium">
              How turns work
            </h2>
            <ul className="mt-3 space-y-2 text-caption text-fg-2">
              <li>The host sets the turn: 8 bars, 16 bars, or open.</li>
              <li>When the clock runs out, the mic passes to the next person in the queue.</li>
              <li>You can leave the queue at any time without penalty.</li>
            </ul>
          </section>
        </aside>
      </div>

      <HostRoomModal open={hostOpen} onOpenChange={setHostOpen} />
    </div>
  );
}

const TURN_OPTIONS = [
  { id: "16", label: "16 bars", detail: "About 60 seconds. The standard cypher turn.", bars: 16 },
  { id: "8", label: "8 bars", detail: "About 30 seconds. Fast rotation, more people get a turn.", bars: 8 },
  { id: "open", label: "Open jam", detail: "No clock. Best for vocal jams and small rooms.", bars: null },
] as const;

function HostRoomModal({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const navigate = useNavigate();
  const toast = useToast();
  const [title, setTitle] = React.useState("");
  const [format, setFormat] = React.useState<RoomFormat>("battle");
  const [turn, setTurn] = React.useState<(typeof TURN_OPTIONS)[number]["id"]>("16");
  const [error, setError] = React.useState<string>();

  React.useEffect(() => {
    if (!open) {
      setTitle("");
      setError(undefined);
    }
  }, [open]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const t = title.trim();
    if (t.length < 4) {
      setError("Give the room a name of at least 4 characters so people know what it is.");
      return;
    }
    const room = createRoom({
      title: t,
      format,
      bars: TURN_OPTIONS.find((o) => o.id === turn)!.bars,
      beatIndex: Math.floor(Math.random() * 4),
    });
    navigate(`/cypher-rooms/${room.id}`);
    toast({
      message: "Your room is live",
      action: {
        label: "Undo",
        onClick: () => {
          removeRoom(room.id);
          navigate("/cypher-rooms");
        },
      },
    });
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Host a room"
      description="It goes live as soon as you create it. You start on the mic."
    >
      <form onSubmit={submit} className="space-y-5" noValidate>
        <Field label="Room name" htmlFor="room-title" error={error} hint="For example: 90s boom bap, 16 bars">
          <input
            id="room-title"
            className={inputStyles}
            value={title}
            maxLength={60}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError(undefined);
            }}
            aria-invalid={!!error}
          />
        </Field>

        <Field label="Format" htmlFor="room-format">
          <select
            id="room-format"
            className={inputStyles}
            value={format}
            onChange={(e) => setFormat(e.target.value as RoomFormat)}
          >
            {(Object.keys(FORMAT_LABEL) as RoomFormat[]).map((k) => (
              <option key={k} value={k}>
                {FORMAT_LABEL[k]}
              </option>
            ))}
          </select>
        </Field>

        <fieldset>
          <legend className="text-caption font-medium mb-2">Turn length</legend>
          <div className="space-y-2">
            {TURN_OPTIONS.map((o) => (
              <label
                key={o.id}
                className="flex items-start gap-3 p-3 rounded-lg border border-line cursor-pointer has-[:checked]:border-live has-[:checked]:bg-live/10"
              >
                <input
                  type="radio"
                  name="turn"
                  value={o.id}
                  checked={turn === o.id}
                  onChange={() => setTurn(o.id)}
                  className="mt-1 accent-[var(--color-on-air)] w-4 h-4"
                />
                <span>
                  <span className="block text-body font-medium">{o.label}</span>
                  <span className="block text-caption text-fg-2">{o.detail}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col-reverse sm:flex-row gap-2 pt-2">
          <Button type="button" variant="secondary" block onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" block>
            Go live
          </Button>
        </div>
      </form>
    </Modal>
  );
}
