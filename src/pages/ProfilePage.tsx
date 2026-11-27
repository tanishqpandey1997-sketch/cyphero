import * as React from "react";
import { Link } from "react-router-dom";
import { Pencil, Share2 } from "lucide-react";
import { CypherIcon } from "@/components/cc/icons";
import { Button, Chip, ChipRow, EmptyState, Tag } from "@/components/cc/primitives";
import { useToast } from "@/components/cc/toast";
import { avatar, IMG } from "@/data/images";
import { useMeProfile, ROLE_LABEL, ROLE_PLURAL } from "@/data/artists";
import { EditProfileModal } from "@/components/cc/edit-profile";

const TABS = [
  { id: "rooms", label: "Room history" },
  { id: "music", label: "Music" },
  { id: "beats", label: "Saved beats" },
] as const;

export function ProfilePage() {
  const toast = useToast();
  const [tab, setTab] = React.useState<(typeof TABS)[number]["id"]>("rooms");
  const me = useMeProfile();
  const [editOpen, setEditOpen] = React.useState(false);

  return (
    <div className="page-container">
      <section className="pt-6 md:pt-10 pb-8 flex flex-col sm:flex-row sm:items-end gap-6">
        <img src={avatar(IMG.me, 400)} alt="" className="w-28 h-28 md:w-36 md:h-36 rounded-pill object-cover" />
        <div className="flex-1 min-w-0">
          <h1 className="text-heading md:text-heading-lg display-compressed">Tanishq Pandey</h1>
          <p className="text-body text-fg-2 mt-1">
            @tanishq · {ROLE_LABEL[me.role]} · {me.city}
          </p>
          <p className="text-body mt-2">
            <span className="text-fg-2">Looking for </span>
            {me.lookingFor.map((r) => ROLE_PLURAL[r].toLowerCase()).join(" and ")}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Trap", "Sufi soul", "Boom bap"].map((g) => (
              <Tag key={g}>{g}</Tag>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => setEditOpen(true)}>
            <Pencil size={16} aria-hidden /> Edit profile
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Share profile"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(window.location.href);
                toast({ message: "Profile link copied" });
              } catch {
                toast({ message: "Couldn't copy the link" });
              }
            }}
          >
            <Share2 size={18} />
          </Button>
        </div>
      </section>

      <dl className="grid grid-cols-3 rounded-card border border-line divide-x divide-line mb-8">
        {[
          ["Followers", "0"],
          ["Following", "0"],
          ["Turns taken", "0"],
        ].map(([k, v]) => (
          <div key={k} className="p-4 text-center">
            <dt className="text-caption text-fg-2">{k}</dt>
            <dd className="text-subheading font-medium mt-1 tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>

      <ChipRow label="Profile sections">
        {TABS.map((t) => (
          <Chip key={t.id} selected={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Chip>
        ))}
      </ChipRow>

      <div className="mt-6">
        {tab === "rooms" && (
          <EmptyState
            title="You haven't taken a turn yet"
            body="Your verses from Cypher Rooms show up here, with the room and beat they were on."
            action={
              <Button asChild>
                <Link to="/cypher-rooms">
                  <CypherIcon size={18} aria-hidden /> Find a live room
                </Link>
              </Button>
            }
          />
        )}
        {tab === "music" && (
          <EmptyState
            title="No releases yet"
            body="Upload a track and it appears on your profile and in Discover."
            action={<Button variant="secondary" onClick={() => toast({ message: "Uploads are coming soon" })}>Upload a track</Button>}
          />
        )}
        {tab === "beats" && (
          <EmptyState
            title="No saved beats"
            body="Beats you license or save from the market are kept here."
            action={
              <Button asChild variant="secondary">
                <Link to="/beat-market">Browse beats</Link>
              </Button>
            }
          />
        )}
      </div>
      <EditProfileModal open={editOpen} onOpenChange={setEditOpen} />
    </div>
  );
}
