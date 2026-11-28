import * as React from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ChevronLeft, Loader2 } from "lucide-react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { Capacitor } from "@capacitor/core";
import { Button, Field, inputStyles } from "@/components/cc/primitives";
import { Logo } from "@/components/layout/AppShell";
import { Tape } from "@/components/cc/flavor";
import { useToast } from "@/components/cc/toast";
import { ROOMS } from "@/data/rooms";
import { auth, db } from "@/lib/firebase";
import { useAuth } from "@/auth/AuthProvider";
import { cn } from "@/lib/utils";

const GoogleIcon = (props: React.ComponentProps<"svg">) => (
  <svg viewBox="0 0 24 24" aria-hidden {...props}>
    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z" />
    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
    <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l4-3.1z" />
    <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
  </svg>
);

/** Firebase error codes in plain language (Nielsen #9: help users recover). */
function friendly(code: string): string {
  switch (code) {
    case "auth/email-already-in-use":
      return "There's already an account with that email. Sign in instead.";
    case "auth/invalid-email":
      return "That email address doesn't look right.";
    case "auth/weak-password":
      return "Use at least 8 characters for your password.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Email or password is wrong. Try again, or reset your password.";
    case "auth/too-many-requests":
      return "Too many tries. Wait a minute, then try again.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "";
    case "auth/popup-blocked":
      return "Your browser blocked the sign-in window. Allow pop-ups for this site and try again.";
    case "auth/network-request-failed":
      return "No connection. Check your internet and try again.";
    default:
      return "Something went wrong. Try again.";
  }
}

const isNative = Capacitor.isNativePlatform();

export function AuthPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const [params] = useSearchParams();
  const next = params.get("next") || "/home";
  const { user, profile, profileLoaded } = useAuth();

  const [mode, setMode] = React.useState<"signup" | "signin">("signup");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<{ name?: string; email?: string; password?: string; form?: string }>({});
  const [pending, setPending] = React.useState<"google" | "email" | null>(null);

  // Already signed in (e.g. returning visitor): skip this page
  React.useEffect(() => {
    if (!user || !profileLoaded) return;
    navigate(profile ? next : `/welcome?next=${encodeURIComponent(next)}`, { replace: true });
  }, [user, profile, profileLoaded, next, navigate]);

  const afterSignIn = async (uid: string) => {
    const snap = await getDoc(doc(db, "users", uid));
    navigate(snap.exists() ? next : `/welcome?next=${encodeURIComponent(next)}`, { replace: true });
  };

  const google = async () => {
    setErrors({});
    setPending("google");
    try {
      const res = await signInWithPopup(auth, new GoogleAuthProvider());
      await afterSignIn(res.user.uid);
    } catch (e) {
      const msg = friendly((e as { code?: string }).code ?? "");
      if (msg) setErrors({ form: msg });
    } finally {
      setPending(null);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (mode === "signup" && name.trim().length < 2) errs.name = "Add the name artists know you by.";
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) errs.email = "Enter a valid email address.";
    if (password.length < (mode === "signup" ? 8 : 1)) errs.password = mode === "signup" ? "Use at least 8 characters." : "Enter your password.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setPending("email");
    try {
      if (mode === "signup") {
        const res = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(res.user, { displayName: name.trim() });
        navigate(`/welcome?next=${encodeURIComponent(next)}`, { replace: true });
      } else {
        const res = await signInWithEmailAndPassword(auth, email.trim(), password);
        await afterSignIn(res.user.uid);
      }
    } catch (err) {
      const code = (err as { code?: string }).code ?? "";
      const msg = friendly(code);
      if (code === "auth/weak-password") setErrors({ password: msg });
      else if (code === "auth/invalid-email") setErrors({ email: msg });
      else setErrors({ form: msg });
    } finally {
      setPending(null);
    }
  };

  const reset = async () => {
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setErrors({ email: "Enter your email above first, then tap reset." });
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email.trim());
    } catch {
      /* same message either way, so we don't reveal which emails have accounts */
    }
    toast({ message: "If that email has an account, a reset link is on its way." });
  };

  return (
    <div className="min-h-dvh bg-void text-fg grid lg:grid-cols-2">
      <div
        className="flex flex-col px-4 md:px-12"
        style={{ paddingTop: "calc(var(--safe-top) + 12px)", paddingBottom: "calc(var(--safe-bottom) + 24px)" }}
      >
        <div className="h-topbar flex items-center">
          <Button asChild variant="ghost" className="-ml-3">
            <Link to="/">
              <ChevronLeft size={18} aria-hidden /> Back
            </Link>
          </Button>
        </div>

        <div className="flex-1 flex items-center py-6">
          <div className="w-full max-w-sm mx-auto">
            <Logo className="w-12 h-12" />
            <Tape tone="live" className="mt-8">For underground artists</Tape>
            <h1 className="text-heading display-compressed mt-4">
              {mode === "signup" ? "Join the scene" : "Welcome back"}
            </h1>
            <p className="text-body text-fg-2 mt-3">
              {mode === "signup"
                ? "Free account. Find collaborators, book stages and learn the business."
                : "Sign in to pick up where you left off."}
            </p>

            {/* mode switch */}
            <div role="tablist" aria-label="Sign up or sign in" className="mt-8 grid grid-cols-2 p-1 rounded-button bg-raised border border-line">
              {(["signup", "signin"] as const).map((m) => (
                <button
                  key={m}
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => {
                    setMode(m);
                    setErrors({});
                  }}
                  className={cn(
                    "h-10 rounded-md text-body font-medium transition-colors",
                    mode === m ? "bg-whiteout text-ink" : "text-fg-2 hover:text-fg",
                  )}
                >
                  {m === "signup" ? "Sign up" : "Sign in"}
                </button>
              ))}
            </div>

            {!isNative && (
              <>
                <Button block size="lg" variant="secondary" className="mt-6" onClick={google} disabled={pending !== null} aria-busy={pending === "google"}>
                  {pending === "google" ? <Loader2 size={20} className="animate-spin" aria-hidden /> : <GoogleIcon className="w-5 h-5" />}
                  Continue with Google
                </Button>
                <div className="my-6 flex items-center gap-3 text-caption text-fg-3">
                  <span className="h-px flex-1 bg-line" /> or with email <span className="h-px flex-1 bg-line" />
                </div>
              </>
            )}

            <form onSubmit={submit} noValidate className={cn("space-y-4", isNative && "mt-6")}>
              {mode === "signup" && (
                <Field label="Artist name" htmlFor="auth-name" error={errors.name}>
                  <input id="auth-name" className={inputStyles} autoComplete="nickname" value={name} aria-invalid={!!errors.name} onChange={(e) => setName(e.target.value)} />
                </Field>
              )}
              <Field label="Email" htmlFor="auth-email" error={errors.email}>
                <input id="auth-email" type="email" inputMode="email" autoComplete="email" className={inputStyles} value={email} aria-invalid={!!errors.email} onChange={(e) => setEmail(e.target.value)} />
              </Field>
              <Field label="Password" htmlFor="auth-password" error={errors.password} hint={mode === "signup" ? "At least 8 characters." : undefined}>
                <input
                  id="auth-password"
                  type="password"
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  className={inputStyles}
                  value={password}
                  aria-invalid={!!errors.password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Field>

              {errors.form && (
                <p role="alert" className="text-caption text-[var(--color-error)]">
                  {errors.form}
                </p>
              )}

              <Button type="submit" block size="lg" disabled={pending !== null} aria-busy={pending === "email"}>
                {pending === "email" && <Loader2 size={20} className="animate-spin" aria-hidden />}
                {mode === "signup" ? "Create free account" : "Sign in"}
              </Button>
              {mode === "signin" && (
                <button type="button" onClick={reset} className="w-full h-tap text-caption text-fg-2 underline underline-offset-4 hover:text-fg">
                  Forgot your password?
                </button>
              )}
            </form>

            <Button asChild block variant="ghost" className="mt-4">
              <Link to="/home">Look around first</Link>
            </Button>
            <p className="text-caption text-fg-3 text-center">
              Guests can browse and listen. You'll need an account to connect or perform.
            </p>
          </div>
        </div>
      </div>

      {/* Desktop side panel: reminds the user what they are signing in to */}
      <aside className="hidden lg:flex flex-col justify-end bg-haze text-ink p-12">
        <p className="eyebrow !text-live-deep">Live now</p>
        <ul className="mt-4 space-y-3 max-w-md">
          {ROOMS.slice(0, 3).map((r) => (
            <li key={r.id} className="rounded-card bg-whiteout border border-[#e5e5e5] p-card flex items-center gap-4">
              <img src={r.onMic.avatar} alt="" className="w-11 h-11 rounded-pill object-cover" />
              <div className="flex-1 min-w-0">
                <p className="text-body font-medium truncate">{r.title}</p>
                <p className="text-caption text-[#4a4a4a]">{r.listeners} listening</p>
              </div>
              <span className="live-dot" aria-hidden />
            </li>
          ))}
        </ul>
        <p className="display-compressed mt-12" style={{ fontSize: "120px", lineHeight: "var(--leading-display)" }}>
          Own your scene.
        </p>
      </aside>
    </div>
  );
}
