import * as React from "react";
import { Button, Field, inputStyles } from "@/components/cc/primitives";
import { Modal } from "@/components/cc/modal";
import { useToast } from "@/components/cc/toast";
import { CITIES, ROLE_LABEL, ROLE_PLURAL, setMeProfile, useMeProfile, type City, type MeProfile, type Role } from "@/data/artists";
import { cn } from "@/lib/utils";
import { useAuth } from "@/auth/AuthProvider";

/** Three questions, all pre-filled: what you do, where, and who you need. */
export function EditProfileModal({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const current = useMeProfile();
  const { profile, saveProfile } = useAuth();
  const toast = useToast();
  const [draft, setDraft] = React.useState<MeProfile>(current);
  const [error, setError] = React.useState<string>();

  React.useEffect(() => {
    if (open) {
      setDraft(current);
      setError(undefined);
    }
  }, [open, current]);

  const toggleNeed = (r: Role) =>
    setDraft((d) => ({
      ...d,
      lookingFor: d.lookingFor.includes(r) ? d.lookingFor.filter((x) => x !== r) : [...d.lookingFor, r],
    }));

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (draft.lookingFor.length === 0) {
      setError("Pick at least one, so we know who to show you.");
      return;
    }
    const before = current;
    setMeProfile(draft);
    onOpenChange(false);
    const persist = (p: MeProfile) => {
      if (profile) void saveProfile({ ...profile, ...p }).catch(() => toast({ message: "Couldn't save to your account. Check your connection." }));
    };
    persist(draft);
    toast({
      message: "Profile updated. Matches refreshed.",
      action: {
        label: "Undo",
        onClick: () => {
          setMeProfile(before);
          persist(before);
        },
      },
    });
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} title="Your collab profile" description="This decides who we show you first.">
      <form onSubmit={save} className="space-y-5" noValidate>
        <div className="grid grid-cols-2 gap-3">
          <Field label="You are a" htmlFor="me-role">
            <select
              id="me-role"
              className={inputStyles}
              value={draft.role}
              onChange={(e) => setDraft((d) => ({ ...d, role: e.target.value as Role }))}
            >
              {(Object.keys(ROLE_LABEL) as Role[]).map((r) => (
                <option key={r} value={r}>
                  {ROLE_LABEL[r]}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Based in" htmlFor="me-city">
            <select
              id="me-city"
              className={inputStyles}
              value={draft.city}
              onChange={(e) => setDraft((d) => ({ ...d, city: e.target.value as City }))}
            >
              {CITIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
        </div>

        <fieldset>
          <legend className="text-caption font-medium mb-2">Looking for</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(ROLE_PLURAL) as Role[]).map((r) => {
              const on = draft.lookingFor.includes(r);
              return (
                <label
                  key={r}
                  className={cn(
                    "h-10 px-4 inline-flex items-center rounded-pill border text-caption cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-live",
                    on ? "bg-whiteout text-ink border-whiteout" : "border-line text-fg-2 hover:text-fg",
                  )}
                >
                  <input type="checkbox" className="sr-only" checked={on} onChange={() => toggleNeed(r)} />
                  {ROLE_PLURAL[r]}
                </label>
              );
            })}
          </div>
          {error && (
            <p role="alert" className="text-caption text-[var(--color-error)] mt-2">
              {error}
            </p>
          )}
        </fieldset>

        <div className="flex flex-col-reverse sm:flex-row gap-2 pt-2">
          <Button type="button" variant="secondary" block onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" block>
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
}
