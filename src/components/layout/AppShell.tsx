import * as React from "react";
import { NavLink, Outlet, useLocation, useNavigate, Link } from "react-router-dom";
import { Bot, LogOut, HelpCircle, ChevronRight } from "lucide-react";
import { CollabIcon, CypherIcon, HomeIcon, PadsIcon, RhymeBookIcon, SprayCanIcon, StageMicIcon, VinylIcon } from "@/components/cc/icons";
import { cn } from "@/lib/utils";
import { toggleCypherBot } from "@/components/ui/cypher-bot-drawer";
import { ME_AVATAR } from "@/data/images";
import { MarkerStroke } from "@/components/cc/flavor";
import { useAuth, useDisplayName } from "@/auth/AuthProvider";
import { haptic } from "@/lib/haptics";

/*
 * Information architecture, built around what artists come to do:
 * connect, perform, trade, learn.
 * - Phone tab bar: 5 destinations (Hick's law, thumb reach / Fitts's law).
 *   Profile lives on the avatar, top right, as in most social apps (Jakob's law).
 * - Desktop: the same five plus Open Mics and Discover. Communities and the
 *   rest are one tap away in the account menu.
 * - The current location is always highlighted and named in the phone top bar.
 */
export const NAV = [
  { to: "/home", label: "Home", short: "Home", icon: HomeIcon, tab: true },
  { to: "/collab", label: "Collaborate", short: "Collab", icon: CollabIcon, tab: true },
  { to: "/cypher-rooms", label: "Cypher Rooms", short: "Rooms", icon: CypherIcon, tab: true },
  { to: "/open-mics", label: "Open Mics", short: "Mics", icon: StageMicIcon, tab: false },
  { to: "/beat-market", label: "Beat Market", short: "Beats", icon: PadsIcon, tab: true },
  { to: "/discover", label: "Discover", short: "Discover", icon: VinylIcon, tab: false },
  { to: "/learn", label: "Learn", short: "Learn", icon: RhymeBookIcon, tab: true },
] as const;

const TITLES: Record<string, string> = {
  "/home": "Home",
  "/collab": "Collaborate",
  "/cypher-rooms": "Cypher Rooms",
  "/open-mics": "Open Mics",
  "/discover": "Discover",
  "/beat-market": "Beat Market",
  "/learn": "Learn",
  "/communities": "Communities",
  "/profile": "Profile",
  "/cypherbot": "CypherBot",
};

function useSectionTitle() {
  const { pathname } = useLocation();
  const key = Object.keys(TITLES).find((k) => pathname === k || pathname.startsWith(k + "/"));
  return key ? TITLES[key] : "CypherConnect";
}

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/cypherlogo 1.svg"
      alt=""
      aria-hidden
      className={cn("object-contain grayscale brightness-[5]", className)}
    />
  );
}

function AccountMenu() {
  const { user, signOut } = useAuth();
  const name = useDisplayName();
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (to: string) => {
    setOpen(false);
    navigate(to);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
        className="w-tap h-tap grid place-items-center rounded-pill hover:bg-raised"
      >
        <img src={ME_AVATAR} alt="" className="w-8 h-8 rounded-pill object-cover" />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-64 rounded-lg bg-raised border border-line shadow-2xl p-1 z-[70]"
        >
          <button
            role="menuitem"
            onClick={() => go(user ? "/profile" : "/sign-in")}
            className="w-full flex items-center gap-3 p-3 rounded-md hover:bg-raised-2 text-left"
          >
            <img src={ME_AVATAR} alt="" className="w-10 h-10 rounded-pill object-cover" />
            <span className="flex-1 min-w-0">
              <span className="block text-body font-medium truncate">{user ? name || "Your profile" : "Guest"}</span>
              <span className="block text-caption text-fg-2">{user ? "View profile" : "Sign up or sign in"}</span>
            </span>
            <ChevronRight size={16} className="text-fg-3" />
          </button>
          <div className="my-1 h-px bg-line" />
          <MenuItem icon={StageMicIcon} label="Open Mics" onClick={() => go("/open-mics")} />
          <MenuItem icon={VinylIcon} label="Discover" onClick={() => go("/discover")} />
          <MenuItem icon={SprayCanIcon} label="Communities" onClick={() => go("/communities")} />
          <MenuItem icon={Bot} label="CypherBot" onClick={() => go("/cypherbot")} />
          <MenuItem icon={HelpCircle} label="About CypherConnect" onClick={() => go("/about")} />
          <div className="my-1 h-px bg-line" />
          {user ? (
            <MenuItem
              icon={LogOut}
              label="Sign out"
              onClick={async () => {
                setOpen(false);
                await signOut();
                navigate("/");
              }}
            />
          ) : (
            <MenuItem icon={LogOut} label="Sign in" onClick={() => go("/sign-in")} />
          )}
        </div>
      )}
    </div>
  );
}

function MenuItem({ icon: Icon, label, onClick }: { icon: React.ComponentType<{ size?: number; className?: string }>; label: string; onClick: () => void }) {
  return (
    <button
      role="menuitem"
      onClick={onClick}
      className="w-full flex items-center gap-3 h-tap px-3 rounded-md text-body text-fg-2 hover:text-fg hover:bg-raised-2"
    >
      <Icon size={18} aria-hidden />
      {label}
    </button>
  );
}

function TopBar() {
  const title = useSectionTitle();
  return (
    <header
      className="fixed top-0 inset-x-0 z-50 bg-void/90 backdrop-blur-md border-b border-line"
      style={{ paddingTop: "var(--safe-top)" }}
    >
      <div className="page-container !max-w-[1280px] h-topbar flex items-center gap-4">
        <Link to="/home" className="flex items-center gap-2 shrink-0" aria-label="CypherConnect home">
          <Logo className="w-8 h-8" />
          <span className="hidden lg:inline text-body font-medium">CypherConnect</span>
        </Link>

        {/* phone: name the current section */}
        <p className="lg:hidden flex-1 text-body font-medium truncate">{title}</p>

        {/* desktop nav */}
        <nav aria-label="Primary" className="hidden lg:flex flex-1 items-center justify-center gap-1">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "relative h-tap px-3 inline-flex items-center text-body rounded-button transition-colors",
                  isActive ? "text-fg" : "text-fg-2 hover:text-fg",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span className="xl:hidden">{item.short}</span>
                  <span className="hidden xl:inline">{item.label}</span>
                  {item.to === "/cypher-rooms" && <span className="live-dot ml-2" aria-label="live now" />}
                  {isActive && <span className="absolute left-3 right-3 -bottom-[11px] h-0.5 bg-live" aria-hidden />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => toggleCypherBot()}
            aria-label="Open CypherBot assistant"
            title="CypherBot"
            className="w-tap h-tap grid place-items-center rounded-button text-fg-2 hover:text-fg hover:bg-raised"
          >
            <Bot size={20} />
          </button>
          <AccountMenu />
        </div>
      </div>
    </header>
  );
}

function TabBar() {
  const tabs = NAV.filter((n) => n.tab);
  return (
    <nav
      aria-label="Primary"
      className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-void/95 backdrop-blur-md border-t border-line"
      style={{ paddingBottom: "var(--safe-bottom)" }}
    >
      <ul className="h-tabbar grid grid-cols-5">
        {tabs.map((t) => (
          <li key={t.to}>
            <NavLink
              to={t.to}
              onClick={() => haptic.tap()}
              className={({ isActive }) =>
                cn(
                  "relative h-full flex flex-col items-center justify-center gap-1 text-[11px] font-medium leading-none transition-colors",
                  isActive ? "text-fg" : "text-fg-3",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative">
                    <t.icon size={22} strokeWidth={isActive ? 2.25 : 1.75} aria-hidden />
                    {t.to === "/cypher-rooms" && (
                      <span className="live-dot absolute -top-0.5 -right-1.5" aria-hidden />
                    )}
                  </span>
                  <span className="relative">
                    {t.short}
                    {isActive && <MarkerStroke />}
                  </span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function AppShell() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-dvh bg-void text-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-whiteout focus:text-ink focus:px-4 focus:py-2 focus:rounded-button"
      >
        Skip to content
      </a>
      <TopBar />
      <main
        id="main"
        className="pt-[calc(var(--topbar-h)+var(--safe-top))] pb-[calc(var(--tabbar-h)+var(--safe-bottom)+96px)] lg:pb-24"
      >
        <Outlet />
      </main>
      <TabBar />
    </div>
  );
}
