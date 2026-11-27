import * as React from "react";
import { Pause, Play, X } from "lucide-react";
import { Eq } from "@/components/cc/flavor";

/* One global player that survives navigation, so leaving a page never
   silently kills playback (Nielsen #3) and the user always sees what is
   playing (Nielsen #1). */

export interface Track {
  id: string;
  title: string;
  subtitle: string;
  cover?: string;
  src: string;
}

interface PlayerState {
  track: Track | null;
  playing: boolean;
  play: (t: Track) => void;
  toggle: () => void;
  stop: () => void;
  isCurrent: (id: string) => boolean;
}

const PlayerCtx = React.createContext<PlayerState | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audio = React.useRef<HTMLAudioElement | null>(null);
  const [track, setTrack] = React.useState<Track | null>(null);
  const [playing, setPlaying] = React.useState(false);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const a = new Audio();
    a.preload = "none";
    a.addEventListener("play", () => setPlaying(true));
    a.addEventListener("pause", () => setPlaying(false));
    a.addEventListener("ended", () => setPlaying(false));
    a.addEventListener("timeupdate", () => setProgress(a.duration ? a.currentTime / a.duration : 0));
    audio.current = a;
    return () => a.pause();
  }, []);

  const value = React.useMemo<PlayerState>(
    () => ({
      track,
      playing,
      play: (t) => {
        const a = audio.current!;
        if (track?.id === t.id) {
          if (a.paused) void a.play();
          else a.pause();
          return;
        }
        a.src = t.src;
        setTrack(t);
        setProgress(0);
        void a.play().catch(() => setPlaying(false));
      },
      toggle: () => {
        const a = audio.current!;
        if (a.paused) void a.play();
        else a.pause();
      },
      stop: () => {
        audio.current?.pause();
        setTrack(null);
      },
      isCurrent: (id) => track?.id === id,
    }),
    [track, playing],
  );

  return (
    <PlayerCtx.Provider value={value}>
      {children}
      {track && (
        <div
          role="region"
          aria-label="Now playing"
          className="fixed z-[60] inset-x-2 bottom-[calc(var(--tabbar-h)+var(--safe-bottom)+8px)] lg:inset-x-auto lg:right-6 lg:bottom-6 lg:w-[380px] rounded-lg bg-raised-2 border border-line shadow-2xl overflow-hidden"
        >
          <div className="flex items-center gap-3 p-2 pr-1">
            {/* the cover is the label on a spinning record */}
            <div className="vinyl w-11 h-11 shrink-0 grid place-items-center motion-reduce:animate-none" data-playing={playing} aria-hidden>
              {track.cover ? (
                <img src={track.cover} alt="" className="w-[18px] h-[18px] rounded-pill object-cover" />
              ) : (
                <span className="w-[18px] h-[18px] rounded-pill bg-live" />
              )}
              <span className="absolute w-1 h-1 rounded-pill bg-void" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-caption font-medium text-fg truncate flex items-center gap-2">
                {playing && <Eq className="text-live shrink-0" />}
                <span className="truncate">{track.title}</span>
              </p>
              <p className="text-caption text-fg-2 truncate">{track.subtitle}</p>
            </div>
            <button
              onClick={value.toggle}
              aria-label={playing ? "Pause" : "Play"}
              className="w-tap h-tap grid place-items-center rounded-button text-fg hover:bg-raised"
            >
              {playing ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button
              onClick={value.stop}
              aria-label="Close player"
              className="w-tap h-tap grid place-items-center rounded-button text-fg-2 hover:text-fg hover:bg-raised"
            >
              <X size={18} />
            </button>
          </div>
          <div className="h-0.5 bg-line" aria-hidden>
            <div className="h-full bg-live transition-[width] duration-300" style={{ width: `${progress * 100}%` }} />
          </div>
        </div>
      )}
    </PlayerCtx.Provider>
  );
}

export function usePlayer() {
  const ctx = React.useContext(PlayerCtx);
  if (!ctx) throw new Error("usePlayer must be used inside PlayerProvider");
  return ctx;
}
