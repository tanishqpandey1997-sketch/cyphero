import * as React from "react";

/*
 * CypherConnect icon set. Drawn for the culture instead of generic UI
 * metaphors, on a 24px grid with round caps, so they sit next to lucide
 * icons (same props: size, strokeWidth, className) without looking foreign.
 * Every nav icon always ships with a text label, so a less familiar
 * metaphor never costs recognition.
 */
export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  strokeWidth?: number;
}

function Svg({ size = 24, strokeWidth = 1.75, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Home: a block house with a door. Kept conventional on purpose. */
export const HomeIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 11 12 4l8.5 7" />
    <path d="M6 9.5V20h12V9.5" />
    <path d="M10 20v-4.5h4V20" />
  </Svg>
);

/** Cypher Rooms: a mic in the middle of a circle of people. */
export const CypherIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="10.2" y="7" width="3.6" height="6.2" rx="1.8" />
    <path d="M12 13.2v2.8" />
    {[
      [12, 3.3],
      [19.5, 7.6],
      [19.5, 16.4],
      [12, 20.7],
      [4.5, 16.4],
      [4.5, 7.6],
    ].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="1.65" fill="currentColor" stroke="none" />
    ))}
  </Svg>
);

/** Collaborate: two crossed mics, the classic sign for a feature. */
export const CollabIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="7" cy="7" r="3.6" />
    <path d="M4.6 9.4 9.4 4.6" strokeWidth={1.25} />
    <path d="M9.3 10.9 18.2 19.8a1.2 1.2 0 0 0 1.6-1.6L10.9 9.3" />
    <circle cx="17" cy="7" r="3.6" />
    <path d="M14.6 4.6 19.4 9.4" strokeWidth={1.25} />
    <path d="M14.7 10.9 5.8 19.8a1.2 1.2 0 0 1-1.6-1.6L13.1 9.3" />
  </Svg>
);

/** Beat Market: MPC-style drum pads, one being hit. */
export const PadsIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    {[5.6, 10.3, 15].flatMap((y) =>
      [5.6, 10.3, 15].map((x) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="3.4"
          height="3.4"
          rx="0.8"
          strokeWidth={1.25}
          fill={x === 10.3 && y === 10.3 ? "currentColor" : "none"}
        />
      )),
    )}
  </Svg>
);

/** Learn: a spiral rhyme book. */
export const RhymeBookIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="5.5" y="3" width="14" height="18" rx="1.5" />
    <path d="M3.5 6.5h3M3.5 10h3M3.5 13.5h3M3.5 17h3" />
    <path d="M10 8h6M10 11.5h6M10 15h3.5" />
  </Svg>
);

/** Open mics: a mic on a stand. */
export const StageMicIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="9.5" y="2.5" width="5" height="8" rx="2.5" />
    <path d="M7 8.5a5 5 0 0 0 10 0" />
    <path d="M12 13.5v7" />
    <path d="M8 21h8" />
  </Svg>
);

/** Handheld mic, for taking and passing the mic. */
export const MicIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="14.5" cy="7.5" r="4.5" />
    <path d="M11.3 10.7 3.8 18.2a1.6 1.6 0 0 0 2.2 2.2l7.5-7.5" />
    <path d="M12.3 5.2l4.5 4.5" strokeWidth={1.25} />
  </Svg>
);

/** Discover: a vinyl record, digging for new music. */
export const VinylIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="3" />
    <circle cx="12" cy="12" r="0.6" fill="currentColor" stroke="none" />
    <path d="M12 6a6 6 0 0 1 6 6" strokeWidth={1.25} />
  </Svg>
);

/** Communities: a spray can, the wall where the scene talks. */
export const SprayCanIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="6" y="9" width="8" height="12" rx="2" />
    <path d="M8 9V6.5h4V9" />
    <path d="M12 5h1.5" />
    {[
      [17.5, 4],
      [19.5, 6.5],
      [17.5, 8],
      [20.5, 3],
    ].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="0.9" fill="currentColor" stroke="none" />
    ))}
  </Svg>
);
