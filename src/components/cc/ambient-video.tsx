import * as React from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Muted, looping background video with a visible pause control
 * (WCAG 2.2.2: moving content longer than 5s must be pausable).
 * Respects prefers-reduced-motion by starting paused on the poster frame.
 */
export function AmbientVideo({
  src,
  poster,
  className,
  videoClassName,
  controlClassName,
  label,
}: {
  src: string;
  poster?: string;
  className?: string;
  videoClassName?: string;
  controlClassName?: string;
  label: string;
}) {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
    else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div className={cn("absolute inset-0", className)}>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        aria-hidden
        className={cn("w-full h-full object-cover", videoClassName)}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause ${label}` : `Play ${label}`}
        className={cn(
          "absolute z-10 w-tap h-tap grid place-items-center rounded-pill bg-void/60 text-whiteout border border-line-strong hover:bg-void/80",
          controlClassName ?? "right-4 bottom-4",
        )}
      >
        {playing ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
      </button>
    </div>
  );
}
