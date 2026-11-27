import { Avatar } from "@/components/cc/primitives";
import { PlayButton } from "@/components/cc/cards";
import { ConnectButton } from "@/components/cc/connect";
import { ROLE_LABEL, type Artist } from "@/data/artists";

/*
 * Kept to what you need to decide (cognitive load): who, what they do and
 * where, what they need, one sample to judge them by, and one action.
 * Genres and stats were cut: they rarely change the decision.
 */
export function ArtistCard({ artist, match }: { artist: Artist; match?: string }) {
  return (
    <article className="min-w-0 rounded-card bg-raised border border-line p-card flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <Avatar src={artist.avatar} name={artist.name} size={48} />
        <div className="flex-1 min-w-0">
          <h3 className="text-body font-medium truncate">{artist.name}</h3>
          <p className="text-caption text-fg-2 truncate">
            {ROLE_LABEL[artist.role]} · {artist.city}
            {artist.remote ? " · Remote ok" : ""}
          </p>
        </div>
        {artist.sample && (
          <PlayButton
            id={`artist-${artist.id}`}
            title={artist.sample.title}
            subtitle={artist.name}
            cover={artist.avatar}
            src={artist.sample.src}
            size={44}
          />
        )}
      </div>

      {artist.need && <p className="text-body text-fg-2 line-clamp-2">{artist.need}</p>}

      <div className="mt-auto flex items-center justify-between gap-3 pt-1">
        <p className="text-caption text-live min-w-0 truncate">{match ?? ""}</p>
        <ConnectButton artist={artist} size="sm" className="h-tap shrink-0" />
      </div>
    </article>
  );
}
