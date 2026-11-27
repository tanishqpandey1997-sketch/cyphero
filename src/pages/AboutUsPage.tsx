import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/cc/primitives";
import { Logo } from "@/components/layout/AppShell";

const PILLARS = [
  { title: "Vision", body: "A music scene where the circle, not the algorithm, decides who gets heard." },
  { title: "Mission", body: "Help independent artists find collaborators, stages and industry know-how, in one place." },
  { title: "Culture", body: "Rooted in the cypher: take your turn, respect the rotation, lift each other up." },
];

export function AboutUsPage() {
  return (
    <div className="min-h-dvh bg-void text-fg">
      <header className="border-b border-line" style={{ paddingTop: "var(--safe-top)" }}>
        <div className="page-container h-topbar flex items-center justify-between">
          <Button asChild variant="ghost" className="-ml-3">
            <Link to="/">
              <ChevronLeft size={18} aria-hidden /> Home
            </Link>
          </Button>
          <Logo className="w-8 h-8" />
        </div>
      </header>

      <main className="page-container py-16 md:py-24" style={{ paddingBottom: "calc(var(--safe-bottom) + 64px)" }}>
        <p className="eyebrow">About</p>
        <h1
          className="display-compressed mt-4"
          style={{ fontSize: "clamp(64px, 14vw, 180px)", lineHeight: "var(--leading-display)" }}
        >
          Built for voices that don't get heard.
        </h1>
        <p className="text-subheading text-fg-2 mt-8 max-w-2xl">
          Underground artists don't lack talent. They lack the right people, the right stage and someone to explain how
          the industry works. CypherConnect brings rappers, producers, playback singers and engineers together so they
          can find each other, collaborate, perform and grow.
        </p>

        <div className="mt-16 grid gap-px bg-line rounded-card overflow-hidden md:grid-cols-3">
          {PILLARS.map((p) => (
            <div key={p.title} className="bg-void p-6 md:p-8">
              <h2 className="text-subheading font-medium">{p.title}</h2>
              <p className="text-body text-fg-2 mt-2">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col sm:flex-row gap-3">
          <Button asChild size="lg">
            <Link to="/sign-in">Join free</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link to="/">Back to home</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
