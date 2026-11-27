import * as React from "react";
import { Check, SlidersHorizontal } from "lucide-react";
import { PageHeader, Chip, ChipRow, SearchField, EmptyState, Button, SectionHeader } from "@/components/cc/primitives";
import { ArtistCard } from "@/components/cc/artist-card";
import { MarkerNote } from "@/components/cc/flavor";
import { EditProfileModal } from "@/components/cc/edit-profile";
import {
  ARTISTS,
  CITIES,
  ROLE_LABEL,
  ROLE_PLURAL,
  useMeProfile,
  scoreFor,
  matchLabelFor,
  type Role,
} from "@/data/artists";
import { cn } from "@/lib/utils";

const ALL_GENRES = Array.from(new Set(ARTISTS.flatMap((a) => a.genres))).sort();

/*
 * Cognitive load:
 * - Defaults do the work: results are pre-sorted by fit for your profile,
 *   and split into "Best matches" and "More artists" (chunking).
 * - One visible filter (role). City, genre and remote sit behind Filters
 *   (progressive disclosure), with a count so you never forget they're on.
 */
export function CollabPage() {
  const me = useMeProfile();
  const [role, setRole] = React.useState<"all" | Role>("all");
  const [city, setCity] = React.useState<string>("any");
  const [genre, setGenre] = React.useState<string>("any");
  const [remoteOnly, setRemoteOnly] = React.useState(false);
  const [q, setQ] = React.useState("");
  const [showFilters, setShowFilters] = React.useState(false);
  const [editOpen, setEditOpen] = React.useState(false);

  const extraFilters = (city !== "any" ? 1 : 0) + (genre !== "any" ? 1 : 0) + (remoteOnly ? 1 : 0);
  const anyFilter = role !== "all" || extraFilters > 0 || q.trim() !== "";

  const shown = ARTISTS.filter((a) => {
    if (role !== "all" && a.role !== role) return false;
    if (city !== "any" && a.city !== city) return false;
    if (genre !== "any" && !a.genres.includes(genre)) return false;
    if (remoteOnly && !a.remote) return false;
    const s = q.trim().toLowerCase();
    return !s || [a.name, a.bio, a.need ?? "", ...a.genres].some((x) => x.toLowerCase().includes(s));
  }).sort((a, b) => scoreFor(b, me) - scoreFor(a, me));

  const best = anyFilter ? [] : shown.filter((a) => scoreFor(a, me) >= 3);
  const rest = anyFilter ? shown : shown.filter((a) => scoreFor(a, me) < 3);

  const reset = () => {
    setRole("all");
    setCity("any");
    setGenre("any");
    setRemoteOnly(false);
    setQ("");
  };

  const selectCls = "h-tap rounded-input bg-raised border border-line px-3 text-body text-fg";

  return (
    <div className="page-container">
      <PageHeader title="Find collaborators" description="Listen first, then connect." />

      <div className="flex items-center justify-between gap-3 rounded-card border border-line px-4 py-2 mb-5">
        <p className="text-body min-w-0">
          <span className="text-fg-2">Showing matches for a </span>
          {ROLE_LABEL[me.role].toLowerCase()} in {me.city}
          <span className="text-fg-2"> who needs </span>
          {me.lookingFor.map((r) => ROLE_PLURAL[r].toLowerCase()).join(" and ")}
        </p>
        <Button variant="ghost" size="sm" className="h-tap shrink-0" onClick={() => setEditOpen(true)}>
          Edit
        </Button>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex gap-2">
          <SearchField
            className="flex-1"
            label="Search artists"
            placeholder="Name, genre or what they need"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onClear={() => setQ("")}
          />
          <Button
            variant="secondary"
            onClick={() => setShowFilters((v) => !v)}
            aria-expanded={showFilters}
            aria-controls="collab-filters"
          >
            <SlidersHorizontal size={18} aria-hidden />
            <span className="hidden sm:inline">Filters</span>
            {extraFilters > 0 && (
              <span className="min-w-5 h-5 px-1 rounded-pill bg-live text-void text-caption grid place-items-center" aria-label={`${extraFilters} active`}>
                {extraFilters}
              </span>
            )}
          </Button>
        </div>

        {showFilters && (
          <div id="collab-filters" className="grid gap-3 sm:grid-cols-3 rounded-card bg-raised border border-line p-4">
            <label className="flex flex-col gap-1 text-caption text-fg-2">
              City
              <select value={city} onChange={(e) => setCity(e.target.value)} className={selectCls}>
                <option value="any">Any city</option>
                {CITIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-caption text-fg-2">
              Genre
              <select value={genre} onChange={(e) => setGenre(e.target.value)} className={selectCls}>
                <option value="any">Any genre</option>
                {ALL_GENRES.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </label>
            <div className="flex flex-col gap-1 text-caption text-fg-2">
              Working style
              <Chip selected={remoteOnly} onClick={() => setRemoteOnly((v) => !v)} className="self-start">
                {remoteOnly && <Check size={14} className="inline -mt-0.5 mr-1" aria-hidden />}
                Open to remote
              </Chip>
            </div>
          </div>
        )}

        <ChipRow label="Filter by role">
          <Chip selected={role === "all"} onClick={() => setRole("all")}>Everyone</Chip>
          {(Object.keys(ROLE_PLURAL) as Role[]).map((r) => (
            <Chip key={r} selected={role === r} onClick={() => setRole(r)}>
              {ROLE_PLURAL[r]}
            </Chip>
          ))}
        </ChipRow>
      </div>

      <p className="sr-only" aria-live="polite">
        {shown.length} artists shown
      </p>

      {shown.length === 0 ? (
        <EmptyState
          title="No one matches all of that"
          body="Try another city, or turn on Open to remote."
          action={<Button variant="secondary" onClick={reset}>Clear filters</Button>}
        />
      ) : (
        <>
          {best.length > 0 && (
            <section aria-labelledby="best-h" className="mb-10">
              <SectionHeader id="best-h" title="Best matches" description="They need someone like you, and you need them." />
              <MarkerNote className="-mt-2 mb-3 ml-1">start here ↓</MarkerNote>
              <Grid artists={best} label={(a) => matchLabelFor(a, me)} />
            </section>
          )}
          <section aria-labelledby="rest-h">
            <div className="flex items-end justify-between mb-4">
              <h2 id="rest-h" className="text-subheading font-medium">
                {anyFilter ? `${shown.length} ${shown.length === 1 ? "artist" : "artists"}` : "More artists"}
              </h2>
              {anyFilter && (
                <button onClick={reset} className="h-tap px-2 text-caption text-fg-2 underline underline-offset-4 hover:text-fg">
                  Clear all
                </button>
              )}
            </div>
            <Grid artists={rest} label={(a) => matchLabelFor(a, me)} />
          </section>
        </>
      )}

      <EditProfileModal open={editOpen} onOpenChange={setEditOpen} />
    </div>
  );
}

function Grid({
  artists,
  label,
}: {
  artists: typeof ARTISTS;
  label: (a: (typeof ARTISTS)[number]) => string | undefined;
}) {
  return (
    <div className={cn("grid gap-3 md:grid-cols-2 lg:grid-cols-3")}>
      {artists.map((a) => (
        <ArtistCard key={a.id} artist={a} match={label(a)} />
      ))}
    </div>
  );
}
