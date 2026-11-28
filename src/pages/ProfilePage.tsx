import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, Pencil, Share2, Trash2 } from "lucide-react";
import { deleteUser } from "firebase/auth";
import { collection, deleteDoc, doc, getDocs, query, where } from "firebase/firestore";
import { CypherIcon } from "@/components/cc/icons";
import { Button, Chip, ChipRow, EmptyState } from "@/components/cc/primitives";
import { Modal } from "@/components/cc/modal";
import { useToast } from "@/components/cc/toast";
import { avatar, IMG } from "@/data/images";
import { useMeProfile, ROLE_LABEL, ROLE_PLURAL } from "@/data/artists";
import { EditProfileModal } from "@/components/cc/edit-profile";
import { useAuth } from "@/auth/AuthProvider";
import { auth, db } from "@/lib/firebase";

const TABS = [
  { id: "rooms", label: "Room history" },
  { id: "music", label: "Music" },
  { id: "beats", label: "Saved beats" },
] as const;

export function ProfilePage() {
  const toast = useToast();
  const navigate = useNavigate();
  const { user, profile, signOut } = useAuth();
  const [tab, setTab] = React.useState<(typeof TABS)[number]["id"]>("rooms");
  const me = useMeProfile();
  const [editOpen, setEditOpen] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = React.useState(false);

  if (!user) {
    return (
      <div className="page-container pt-10">
        <EmptyState
          title="Make it yours"
          body="Create a free account to get a profile, connect with artists and keep your progress."
          action={
            <Button asChild>
              <Link to="/sign-in?next=%2Fprofile">Create free account</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="page-container">
      <section className="pt-6 md:pt-10 pb-8 flex flex-col sm:flex-row sm:items-end gap-6">
        <img src={user.photoURL || avatar(IMG.me, 400)} alt="" className="w-28 h-28 md:w-36 md:h-36 rounded-pill object-cover" />
        <div className="flex-1 min-w-0">
          <h1 className="text-heading md:text-heading-lg display-compressed">{profile?.name || user.displayName || "Your profile"}</h1>
          <p className="text-body text-fg-2 mt-1">
            {profile?.handle ? `${profile.handle} · ` : ""}
            {ROLE_LABEL[me.role]} · {me.city}
          </p>
          <p className="text-body mt-2">
            <span className="text-fg-2">Looking for </span>
            {me.lookingFor.map((r) => ROLE_PLURAL[r].toLowerCase()).join(" and ")}
          </p>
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
            body="Uploading tracks is coming soon. Your releases will show here and in Discover."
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

      {/* account */}
      <section aria-labelledby="account-h" className="mt-12 pt-6 border-t border-line">
        <h2 id="account-h" className="text-body font-medium">Account</h2>
        <p className="text-caption text-fg-2 mt-1">Signed in as {user.email}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            variant="secondary"
            onClick={async () => {
              await signOut();
              navigate("/");
            }}
          >
            <LogOut size={16} aria-hidden /> Sign out
          </Button>
          <Button variant="danger" onClick={() => setDeleteOpen(true)}>
            <Trash2 size={16} aria-hidden /> Delete account
          </Button>
        </div>
      </section>

      <EditProfileModal open={editOpen} onOpenChange={setEditOpen} />
      <DeleteAccountModal open={deleteOpen} onOpenChange={setDeleteOpen} />
    </div>
  );
}

/** Required by both app stores for apps with sign-up: delete in-app, for good. */
function DeleteAccountModal({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const toast = useToast();
  const navigate = useNavigate();
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string>();

  const remove = async () => {
    const u = auth.currentUser;
    if (!u) return;
    setBusy(true);
    setError(undefined);
    try {
      const mine = await getDocs(query(collection(db, "connections"), where("from", "==", u.uid)));
      await Promise.all(mine.docs.map((d) => deleteDoc(d.ref)));
      await deleteDoc(doc(db, "private", u.uid));
      await deleteDoc(doc(db, "users", u.uid));
      await deleteUser(u);
      onOpenChange(false);
      toast({ message: "Your account and data are deleted." });
      navigate("/");
    } catch (e) {
      const code = (e as { code?: string }).code;
      setError(
        code === "auth/requires-recent-login"
          ? "For your security, sign out and sign in again, then delete your account."
          : "Couldn't delete your account. Check your connection and try again.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Delete your account?"
      description="This removes your profile, Connect requests and saved progress for good. It can't be undone."
    >
      {error && (
        <p role="alert" className="text-caption text-[var(--color-error)] mb-4">
          {error}
        </p>
      )}
      <div className="flex flex-col-reverse sm:flex-row gap-2">
        <Button variant="secondary" block onClick={() => onOpenChange(false)} disabled={busy}>
          Keep my account
        </Button>
        <Button variant="danger" block onClick={remove} disabled={busy} aria-busy={busy}>
          {busy ? "Deleting…" : "Delete for good"}
        </Button>
      </div>
    </Modal>
  );
}
