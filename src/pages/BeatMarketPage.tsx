import * as React from "react";
import { Check, Plus, Upload } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { useBeats, listBeat, unlistBeat, relistBeat } from "@/data/beatStore";
import { haptic } from "@/lib/haptics";
import { useRequireAccount } from "@/auth/useRequireAccount";
import {
  PageHeader,
  Button,
  Chip,
  ChipRow,
  SearchField,
  EmptyState,
  Field,
  inputStyles,
  textareaStyles,
} from "@/components/cc/primitives";
import { BeatRow } from "@/components/cc/cards";
import { Modal } from "@/components/cc/modal";
import { useToast } from "@/components/cc/toast";
import { BEAT_GENRE_LABEL, BARTER_OPTIONS, formatInr, type Beat, type BeatGenre } from "@/data/catalog";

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
  const beats = useBeats();
  const requireAccount = useRequireAccount();
  const [params, setParams] = useSearchParams();
  const sellOpen = params.get("sell") === "1";
  const setSellOpen = (open: boolean) => {
    const next = new URLSearchParams(params);
    if (open) next.set("sell", "1");
    else next.delete("sell");
    setParams(next, { replace: true });
  };

  const remove = (b: Beat) => {
    unlistBeat(b.id);
    toast({ message: `${b.title} removed from the market`, action: { label: "Undo", onClick: () => relistBeat(b) } });
  };

  const shown = beats.filter((b) => {
    if (genre !== "all" && b.genre !== genre) return false;
    if (barterOnly && !b.allowBarter) return false;
    const s = q.trim().toLowerCase();
    return !s || [b.title, b.producer, ...b.tags].some((x) => x.toLowerCase().includes(s));
  }).sort((a, b) =>
    // your own new listings stay on top so you can see they went live
    a.mine !== b.mine ? (a.mine ? -1 : 1)
    : sort === "price-asc" ? a.priceInr - b.priceInr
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
        actions={
          <Button onClick={() => requireAccount("list your beats") && setSellOpen(true)}>
            <Plus size={18} aria-hidden /> List a beat
          </Button>
        }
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
              className="h-11 md:h-9 rounded-input bg-raised border border-line px-2 text-caption text-fg"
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
            <BeatRow
              key={b.id}
              beat={b}
              onLicense={() => setLicenseBeat(b)}
              onBarter={() => setBarterBeat(b)}
              onRemove={() => remove(b)}
            />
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
          toast({ message: `${tier} request sent to ${b.producer}. You pay once they confirm.` });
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
      <ListBeatModal
        open={sellOpen}
        onOpenChange={setSellOpen}
        onListed={(b) => {
          setSellOpen(false);
          reset();
          toast({ message: `${b.title} is live on the market`, action: { label: "Undo", onClick: () => unlistBeat(b.id) } });
        }}
      />
    </div>
  );
}

const KEYS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

type ListErrors = Partial<Record<"title" | "audio" | "bpm" | "price", string>>;

function ListBeatModal({
  open,
  onOpenChange,
  onListed,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onListed: (b: Beat) => void;
}) {
  const [title, setTitle] = React.useState("");
  const [genre, setGenre] = React.useState<BeatGenre>("trap");
  const [bpm, setBpm] = React.useState("");
  const [keyRoot, setKeyRoot] = React.useState("C");
  const [keyMode, setKeyMode] = React.useState<"minor" | "major">("minor");
  const [price, setPrice] = React.useState("1999");
  const [allowBarter, setAllowBarter] = React.useState(true);
  const [tags, setTags] = React.useState("");
  const [audio, setAudio] = React.useState<File | null>(null);
  const [coverFile, setCoverFile] = React.useState<File | null>(null);
  const [errors, setErrors] = React.useState<ListErrors>({});

  React.useEffect(() => {
    if (open) return;
    setTitle("");
    setGenre("trap");
    setBpm("");
    setKeyRoot("C");
    setKeyMode("minor");
    setPrice("1999");
    setAllowBarter(true);
    setTags("");
    setAudio(null);
    setCoverFile(null);
    setErrors({});
  }, [open]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: ListErrors = {};
    const bpmN = Number(bpm);
    const priceN = Number(price);
    if (title.trim().length < 2) next.title = "Give the beat a title.";
    if (!audio) next.audio = "Add the audio file buyers will preview.";
    if (!Number.isFinite(bpmN) || bpmN < 40 || bpmN > 220) next.bpm = "BPM should be between 40 and 220.";
    if (!Number.isFinite(priceN) || priceN < 99) next.price = "Minimum price is ₹99.";
    setErrors(next);
    if (Object.keys(next).length) return;

    haptic.success();
    const beat = listBeat({
      title: title.trim(),
      genre,
      bpm: Math.round(bpmN),
      musicalKey: `${keyRoot} ${keyMode}`,
      priceInr: Math.round(priceN),
      allowBarter,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 4),
      audioUrl: URL.createObjectURL(audio!),
      coverUrl: coverFile ? URL.createObjectURL(coverFile) : undefined,
    });
    onListed(beat);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="List a beat"
      description="It goes live on the market straight away. You can remove it at any time."
    >
      <form onSubmit={submit} className="space-y-5" noValidate>
        <Field label="Audio file" htmlFor="beat-audio" error={errors.audio} hint="MP3 or WAV. Buyers hear this as the preview.">
          <label
            htmlFor="beat-audio"
            className="flex items-center gap-3 h-[52px] px-3 rounded-input border border-dashed border-line-strong cursor-pointer hover:border-fg-2"
          >
            <Upload size={18} className="text-fg-2 shrink-0" aria-hidden />
            <span className={audio ? "text-body truncate" : "text-body text-fg-3"}>
              {audio ? audio.name : "Choose a file"}
            </span>
          </label>
          <input
            id="beat-audio"
            type="file"
            accept="audio/*"
            className="sr-only"
            aria-invalid={!!errors.audio}
            onChange={(e) => {
              const f = e.target.files?.[0] ?? null;
              setAudio(f);
              if (f && !title)
                setTitle(
                  f.name
                    .replace(/\.[^.]+$/, "")
                    .replace(/[_-]+/g, " ")
                    .replace(/\b\w/g, (c) => c.toUpperCase()),
                );
              if (errors.audio) setErrors((x) => ({ ...x, audio: undefined }));
            }}
          />
        </Field>

        <Field label="Title" htmlFor="beat-title" error={errors.title}>
          <input
            id="beat-title"
            className={inputStyles}
            value={title}
            maxLength={60}
            aria-invalid={!!errors.title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Genre" htmlFor="beat-genre">
            <select id="beat-genre" className={inputStyles} value={genre} onChange={(e) => setGenre(e.target.value as BeatGenre)}>
              {(Object.keys(BEAT_GENRE_LABEL) as BeatGenre[]).map((g) => (
                <option key={g} value={g}>
                  {BEAT_GENRE_LABEL[g]}
                </option>
              ))}
            </select>
          </Field>
          <Field label="BPM" htmlFor="beat-bpm" error={errors.bpm}>
            <input
              id="beat-bpm"
              className={inputStyles}
              inputMode="numeric"
              placeholder="140"
              value={bpm}
              aria-invalid={!!errors.bpm}
              onChange={(e) => setBpm(e.target.value.replace(/[^\d]/g, ""))}
            />
          </Field>
        </div>

        <Field
          label="Basic lease price (₹)"
          htmlFor="beat-price"
          error={errors.price}
          hint={
            Number(price) >= 99
              ? `Premium ${formatInr(Number(price) * 2)} · Exclusive ${formatInr(Number(price) * 8)}`
              : "Premium and exclusive prices are set from this."
          }
        >
          <input
            id="beat-price"
            className={inputStyles}
            inputMode="numeric"
            value={price}
            aria-invalid={!!errors.price}
            onChange={(e) => setPrice(e.target.value.replace(/[^\d]/g, ""))}
          />
        </Field>

        <label className="flex items-start gap-3 p-3 rounded-lg border border-line cursor-pointer has-[:checked]:border-live has-[:checked]:bg-live/10">
          <input
            type="checkbox"
            checked={allowBarter}
            onChange={(e) => setAllowBarter(e.target.checked)}
            className="mt-1 w-4 h-4 accent-[var(--color-on-air)]"
          />
          <span>
            <span className="block text-body font-medium">Open to barter</span>
            <span className="block text-caption text-fg-2">
              Artists can offer a verse, a mix or a royalty split instead of paying.
            </span>
          </span>
        </label>

        <details className="group rounded-lg border border-line">
          <summary className="flex items-center justify-between min-h-[48px] px-3 cursor-pointer list-none text-body">
            More details (optional)
            <span className="text-fg-2 transition-transform group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <div className="space-y-5 p-3 pt-1">
        <fieldset>
          <legend className="text-caption font-medium mb-2">Key</legend>
          <div className="grid grid-cols-2 gap-3">
            <select aria-label="Key root" className={inputStyles} value={keyRoot} onChange={(e) => setKeyRoot(e.target.value)}>
              {KEYS.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
            <select
              aria-label="Key mode"
              className={inputStyles}
              value={keyMode}
              onChange={(e) => setKeyMode(e.target.value as "minor" | "major")}
            >
              <option value="minor">Minor</option>
              <option value="major">Major</option>
            </select>
          </div>
        </fieldset>

        <Field label="Tags (optional)" htmlFor="beat-tags" hint="Up to 4, separated by commas. For example: dark, 808 heavy">
          <input id="beat-tags" className={inputStyles} value={tags} onChange={(e) => setTags(e.target.value)} />
        </Field>

        <Field label="Cover art (optional)" htmlFor="beat-cover" hint="Square image works best. A studio photo is used if you skip it.">
          <input
            id="beat-cover"
            type="file"
            accept="image/*"
            onChange={(e) => setCoverFile(e.target.files?.[0] ?? null)}
            className="block w-full text-caption text-fg-2 file:mr-3 file:h-9 file:px-3 file:rounded-button file:border file:border-line file:bg-raised-2 file:text-fg file:text-caption"
          />
        </Field>

          </div>
        </details>

        <div className="flex flex-col-reverse sm:flex-row gap-2 pt-2">
          <Button type="button" variant="secondary" block onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" block>
            List beat
          </Button>
        </div>
      </form>
    </Modal>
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
            className="flex items-center gap-3 p-3 rounded-lg border border-line cursor-pointer has-[:checked]:border-live has-[:checked]:bg-live/10"
          >
            <input
              type="radio"
              name="license"
              checked={tier === l.id}
              onChange={() => setTier(l.id)}
              className="accent-[var(--color-on-air)] w-4 h-4"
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
          Request license · {formatInr(beat.priceInr * chosen.mult)}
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
              className="flex items-start gap-3 p-3 rounded-lg border border-line cursor-pointer has-[:checked]:border-live has-[:checked]:bg-live/10"
            >
              <input
                type="radio"
                name="barter"
                checked={type === o.id}
                onChange={() => setType(o.id)}
                className="mt-1 accent-[var(--color-on-air)] w-4 h-4"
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
            className={textareaStyles}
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
