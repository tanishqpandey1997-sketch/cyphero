import * as React from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { Button, Field, inputStyles } from "@/components/cc/primitives";
import { Logo } from "@/components/layout/AppShell";
import { MarkerNote, Tape } from "@/components/cc/flavor";
import { useAuth } from "@/auth/AuthProvider";
import { CITIES, ROLE_LABEL, ROLE_PLURAL, type City, type Role } from "@/data/artists";
import { cn } from "@/lib/utils";

/*
 * First-run setup: three questions, all needed for matching, all pre-filled
 * where we can (name from sign-up or Google). One screen, no steps to track.
 */
export function WelcomePage() {
  const { ready, user, profile, profileLoaded, saveProfile } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = params.get("next") || "/home";

  const [name, setName] = React.useState("");
  const [role, setRole] = React.useState<Role>("rapper");
  const [city, setCity] = React.useState<City>("Mumbai");
  const [lookingFor, setLookingFor] = React.useState<Role[]>(["producer"]);
  const [errors, setErrors] = React.useState<{ name?: string; looking?: string; form?: string }>({});
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    if (user?.displayName && !name) setName(user.displayName);
  }, [user, name]);

  if (!ready || (user && !profileLoaded)) {
    return <div className="min-h-dvh bg-void" />;
  }
  if (!user) return <Navigate to="/sign-in" replace />;
  if (profile) return <Navigate to={next} replace />;

  const toggle = (r: Role) =>
    setLookingFor((xs) => (xs.includes(r) ? xs.filter((x) => x !== r) : [...xs, r]));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (name.trim().length < 2) errs.name = "Add the name artists know you by.";
    if (lookingFor.length === 0) errs.looking = "Pick at least one, so we know who to show you.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSaving(true);
    try {
      const handle = "@" + name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 24);
      await saveProfile({ name: name.trim(), handle, role, city, lookingFor });
      navigate(next, { replace: true });
    } catch {
      setErrors({ form: "Couldn't save your profile. Check your connection and try again." });
      setSaving(false);
    }
  };

  return (
    <div
      className="min-h-dvh bg-void text-fg px-4 md:px-12"
      style={{ paddingTop: "calc(var(--safe-top) + 24px)", paddingBottom: "calc(var(--safe-bottom) + 32px)" }}
    >
      <div className="w-full max-w-md mx-auto">
        <Logo className="w-10 h-10" />
        <Tape tone="live" className="mt-8">You're in</Tape>
        <h1 className="text-heading display-compressed mt-4">Set up your profile</h1>
        <p className="text-body text-fg-2 mt-3">Three quick answers, so we can show you the right people first.</p>

        <form onSubmit={submit} noValidate className="mt-8 space-y-6">
          <Field label="Artist name" htmlFor="w-name" error={errors.name}>
            <input id="w-name" className={inputStyles} value={name} autoComplete="nickname" aria-invalid={!!errors.name} onChange={(e) => setName(e.target.value)} />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="You are a" htmlFor="w-role">
              <select id="w-role" className={inputStyles} value={role} onChange={(e) => setRole(e.target.value as Role)}>
                {(Object.keys(ROLE_LABEL) as Role[]).map((r) => (
                  <option key={r} value={r}>
                    {ROLE_LABEL[r]}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Based in" htmlFor="w-city">
              <select id="w-city" className={inputStyles} value={city} onChange={(e) => setCity(e.target.value as City)}>
                {CITIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
          </div>

          <fieldset>
            <legend className="text-caption font-medium mb-1">Who are you looking for?</legend>
            <MarkerNote className="text-[15px] mb-3">pick everyone you'd work with</MarkerNote>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(ROLE_PLURAL) as Role[]).map((r) => {
                const on = lookingFor.includes(r);
                return (
                  <label
                    key={r}
                    className={cn(
                      "h-11 px-4 inline-flex items-center rounded-pill border text-caption cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-live",
                      on ? "bg-whiteout text-ink border-whiteout" : "border-line text-fg-2 hover:text-fg",
                    )}
                  >
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(r)} />
                    {ROLE_PLURAL[r]}
                  </label>
                );
              })}
            </div>
            {errors.looking && (
              <p role="alert" className="text-caption text-[var(--color-error)] mt-2">
                {errors.looking}
              </p>
            )}
          </fieldset>

          {errors.form && (
            <p role="alert" className="text-caption text-[var(--color-error)]">
              {errors.form}
            </p>
          )}

          <Button type="submit" block size="lg" disabled={saving} aria-busy={saving}>
            {saving && <Loader2 size={20} className="animate-spin" aria-hidden />}
            Start finding people
          </Button>
          <p className="text-caption text-fg-3 text-center">You can change all of this later from your profile.</p>
        </form>
      </div>
    </div>
  );
}
