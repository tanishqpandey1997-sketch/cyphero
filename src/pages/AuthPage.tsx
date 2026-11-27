import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/cc/primitives";
import { Logo } from "@/components/layout/AppShell";
import { Tape } from "@/components/cc/flavor";
import { ROOMS } from "@/data/rooms";

const GoogleIcon = (props: React.ComponentProps<"svg">) => (
  <svg viewBox="0 0 24 24" aria-hidden {...props}>
    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z" />
    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
    <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l4-3.1z" />
    <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
  </svg>
);

export function AuthPage() {
  const navigate = useNavigate();
  const [pending, setPending] = React.useState<"google" | "guest" | null>(null);

  const go = (kind: "google" | "guest") => {
    setPending(kind);
    // stand-in for the real auth call; keeps the loading state visible
    window.setTimeout(() => navigate("/home"), 500);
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

        <div className="flex-1 flex items-center">
          <div className="w-full max-w-sm mx-auto">
            <Logo className="w-12 h-12" />
            <Tape tone="live" className="mt-8">For underground artists</Tape>
            <h1 className="text-heading display-compressed mt-4">Join the scene</h1>
            <p className="text-body text-fg-2 mt-3">
              Find collaborators, book stages and learn the business, all in one place.
            </p>

            <div className="mt-10 space-y-3">
              <Button
                block
                size="lg"
                onClick={() => go("google")}
                disabled={pending !== null}
                aria-busy={pending === "google"}
              >
                {pending === "google" ? (
                  <Loader2 size={20} className="animate-spin" aria-hidden />
                ) : (
                  <GoogleIcon className="w-5 h-5" />
                )}
                {pending === "google" ? "Signing you in…" : "Continue with Google"}
              </Button>
              <Button
                block
                size="lg"
                variant="secondary"
                onClick={() => go("guest")}
                disabled={pending !== null}
              >
                {pending === "guest" ? "Opening…" : "Look around first"}
              </Button>
              <p className="text-caption text-fg-3 text-center">
                Guests can look around and listen. You'll need an account to connect or perform.
              </p>
            </div>

            <p className="text-caption text-fg-3 mt-10">
              By continuing you agree to our{" "}
              <a href="#" className="underline underline-offset-4 hover:text-fg">Terms</a> and{" "}
              <a href="#" className="underline underline-offset-4 hover:text-fg">Privacy Policy</a>.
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
