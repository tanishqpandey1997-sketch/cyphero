import * as React from "react";
import { Check } from "lucide-react";
import {
  PageHeader,
  Button,
  Chip,
  ChipRow,
  SearchField,
  EmptyState,
  Field,
  inputStyles,
} from "@/components/cc/primitives";
import { BeatRow } from "@/components/cc/cards";
import { Modal } from "@/components/cc/modal";
import { useToast } from "@/components/cc/toast";
import { BEATS, BEAT_GENRE_LABEL, BARTER_OPTIONS, formatInr, type Beat, type BeatGenre } from "@/data/catalog";

type Sort = "popular" | "price-asc" | "price-desc" | "bpm";

const LICENSES = [
  { id: "basic", label: "Basic lease", detail: "MP3, up to 10,000 streams, credit required", mult: 1 },
  { id: "premium", label: "Premium lease", detail: "WAV and stems, up to 500,000 streams", mult: 2 },
  { id: "exclusive", label: "Exclusive", detail: "Full rights, beat is removed from the market", mult: 8 },
];

export function BeatMarketPage() {
  const toast = useToast();
  const [genre, setGenre] = React.useState<"all" | BeatGenre>("all");
  const [barterOnly, setBarterOnly] = React.useState(false);
  const [q, setQ] = React.useState("");
  const [sort, setSort] = React.useState<Sort>("popular");
  const [licenseBeat, setLicenseBeat] = React.useState<Beat | null>(null);
  const [barterBeat, setBarterBeat] = React.useState<Beat | null>(null);

  const shown = BEATS.filter((b) => {
    if (genre !== "all" && b.genre !== genre) return false;
    if (barterOnly && !b.allowBarter) return false;
    const s = q.trim().toLowerCase();
    return !s || [b.title, b.producer, ...b.tags].some((x) => x.toLowerCase().includes(s));
  }).sort((a, b) =>
    sort === "price-asc" ? a.priceInr - b.priceInr
    : sort === "price-desc" ? b.priceInr - a.priceInr
    : sort === "bpm" ? a.bpm - b.bpm
    : b.likes - a.likes,
  );

  const reset = () => {
    setGenre("all");
    setBarterOnly(false);
    setQ("");
  };

  return (
    <div className="page-container">
      <PageHeader
        title="Beat Market"
        description="License a beat, or offer the producer a trade instead: a verse, a mix, or a royalty split."
      />

      <div className="space-y-3 mb-4">
        <SearchField
          label="Search beats"
          placeholder="Search by title, producer or mood"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onClear={() => setQ("")}
        />
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <ChipRow label="Filter by genre">
            <Chip selected={genre === "all"} onClick={() => setGenre("all")}>All</Chip>
            {(Object.keys(BEAT_GENRE_LABEL) as BeatGenre[]).map((g) => (
              <Chip key={g} selected={genre === g} onClick={() => setGenre(g)}>
                {BEAT_GENRE_LABEL[g]}
              </Chip>
            ))}
            <Chip selected={barterOnly} onClick={() => setBarterOnly((v) => !v)}>
              {barterOnly && <Check size={14} className="inline -mt-0.5 mr-1" aria-hidden />}
              Open to barter
            </Chip>
          </ChipRow>
          <label className="flex items-center gap-2 text-caption text-fg-2 shrink-0">
            Sort
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-9 rounded-input bg-raised border border-line px-2 text-caption text-fg"
            >
              <option value="popular">Most liked</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="bpm">BPM</option>
            </select>
          </label>
        </div>
      </div>

      <p className="text-caption text-fg-2 mb-2" aria-live="polite">
        {shown.length} {shown.length === 1 ? "beat" : "beats"}
      </p>

      {shown.length === 0 ? (
        <EmptyState
          title="No beats match those filters"
          body="Widen the genre or turn off Open to barter."
          action={<Button variant="secondary" onClick={reset}>Clear filters</Button>}
        />
      ) : (
        <div className="-mx-3 divide-y divide-line">
          {shown.map((b) => (
            <BeatRow key={b.id} beat={b} onLicense={() => setLicenseBeat(b)} onBarter={() => setBarterBeat(b)} />
          ))}
        </div>
      )}

      <LicenseModal
        beat={licenseBeat}
        onClose={() => setLicenseBeat(null)}
        onBarter={(b) => {
          setLicenseBeat(null);
          setBarterBeat(b);
        }}
        onDone={(b, tier) => {
          setLicenseBeat(null);
          toast({ message: `${tier} for ${b.title} added to your cart` });
        }}
      />
      <BarterModal
        beat={barterBeat}
        onClose={() => setBarterBeat(null)}
        onSent={(b) => {
          setBarterBeat(null);
          toast({ message: `Offer sent to ${b.producer}. You'll get a reply in your inbox.` });
        }}
      />
    </div>
  );
}

function LicenseModal({
  beat,
  onClose,
  onDone,
  onBarter,
}: {
  beat: Beat | null;
  onClose: () => void;
  onDone: (b: Beat, tier: string) => void;
  onBarter: (b: Beat) => void;
}) {
  const [tier, setTier] = React.useState("basic");
  React.useEffect(() => setTier("basic"), [beat]);
  if (!beat) return null;
  const chosen = LICENSES.find((l) => l.id === tier)!;

  return (
    <Modal open={!!beat} onOpenChange={(o) => !o && onClose()} title={`License ${beat.title}`} description={`${beat.producer} · ${beat.bpm} BPM · ${beat.musicalKey}`}>
      <fieldset className="space-y-2">
        <legend className="sr-only">License type</legend>
        {LICENSES.map((l) => (
          <label
            key={l.id}
            className="flex items-center gap-3 p-3 rounded-lg border border-line cursor-pointer has-[:checked]:border-signal has-[:checked]:bg-signal/10"
          >
            <input
              type="radio"
              name="license"
              checked={tier === l.id}
              onChange={() => setTier(l.id)}
              className="accent-[var(--color-signal-blue)] w-4 h-4"
            />
            <span className="flex-1">
              <span className="block text-body font-medium">{l.label}</span>
              <span className="block text-caption text-fg-2">{l.detail}</span>
            </span>
            <span className="text-body font-medium tabular-nums">{formatInr(beat.priceInr * l.mult)}</span>
          </label>
        ))}
      </fieldset>
      <div className="mt-6 flex flex-col-reverse sm:flex-row gap-2">
        {beat.allowBarter && (
          <Button variant="secondary" block onClick={() => onBarter(beat)}>
            Offer a trade instead
          </Button>
        )}
        <Button block onClick={() => onDone(beat, chosen.label)}>
          Add to cart · {formatInr(beat.priceInr * chosen.mult)}
        </Button>
      </div>
    </Modal>
  );
}

function BarterModal({ beat, onClose, onSent }: { beat: Beat | null; onClose: () => void; onSent: (b: Beat) => void }) {
  const [type, setType] = React.useState(BARTER_OPTIONS[0].id);
  const [pitch, setPitch] = React.useState("");
  const [link, setLink] = React.useState("");
  const [errors, setErrors] = React.useState<{ pitch?: string; link?: string }>({});

  React.useEffect(() => {
    setType(BARTER_OPTIONS[0].id);
    setPitch("");
    setLink("");
    setErrors({});
  }, [beat]);

  if (!beat) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (pitch.trim().length < 20) next.pitch = "Tell the producer a bit more (at least 20 characters).";
    if (link && !/^https?:\/\/\S+\.\S+/.test(link)) next.link = "That doesn't look like a link. It should start with https://";
    setErrors(next);
    if (Object.keys(next).length === 0) onSent(beat);
  };

  return (
    <Modal
      open={!!beat}
      onOpenChange={(o) => !o && onClose()}
      title={`Offer a trade for ${beat.title}`}
      description={`${beat.producer} reviews offers personally. Nothing is agreed until both of you accept.`}
    >
      <form onSubmit={submit} className="space-y-5" noValidate>
        <fieldset className="space-y-2">
          <legend className="text-caption font-medium mb-2">What you're offering</legend>
          {BARTER_OPTIONS.map((o) => (
            <label
              key={o.id}
              className="flex items-start gap-3 p-3 rounded-lg border border-line cursor-pointer has-[:checked]:border-signal has-[:checked]:bg-signal/10"
            >
              <input
                type="radio"
                name="barter"
                checked={type === o.id}
                onChange={() => setType(o.id)}
                className="mt-1 accent-[var(--color-signal-blue)] w-4 h-4"
              />
              <span>
                <span className="block text-body font-medium">{o.label}</span>
                <span className="block text-caption text-fg-2">{o.detail}</span>
              </span>
            </label>
          ))}
        </fieldset>

        <Field label="Your pitch" htmlFor="pitch" error={errors.pitch} hint={`${pitch.trim().length}/20 characters minimum`}>
          <textarea
            id="pitch"
            rows={3}
            value={pitch}
            onChange={(e) => setPitch(e.target.value)}
            aria-invalid={!!errors.pitch}
            className={`${inputStyles} h-auto py-2 resize-none`}
            placeholder="Who you are, what you'd make with this beat"
          />
        </Field>

        <Field label="Link to your work (optional)" htmlFor="demo" error={errors.link}>
          <input
            id="demo"
            type="url"
            inputMode="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            aria-invalid={!!errors.link}
            className={inputStyles}
            placeholder="https://"
          />
        </Field>

        <div className="flex flex-col-reverse sm:flex-row gap-2">
          <Button type="button" variant="secondary" block onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" block>
            Send offer
          </Button>
        </div>
      </form>
    </Modal>
  );
}
