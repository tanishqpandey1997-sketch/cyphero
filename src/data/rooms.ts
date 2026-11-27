export type RoomFormat = "battle" | "cookup" | "vocals" | "open";

export interface Spitter {
  id: string;
  name: string;
  avatar: string;
}

export interface CypherRoom {
  id: string;
  title: string;
  host: Spitter & { handle: string; verified: boolean };
  description: string;
  format: RoomFormat;
  tags: string[];
  listeners: number;
  barsPerTurn: number | null; // null = open jam
  secondsPerTurn: number | null;
  beat: { title: string; bpm: number; producer: string; audioSrc: string };
  onMic: Spitter;
  currentBar: number;
  queue: Spitter[];
  startedMinutesAgo: number;
}

const img = (id: string) => `https://images.unsplash.com/${id}?q=80&w=400&auto=format&fit=crop`;

export const PEOPLE = {
  kidSolo: { id: "u-kidsolo", name: "Kid Solo", avatar: img("photo-1506794778202-cad84cf45f1d") },
  nasEcho: { id: "u-nasecho", name: "Nas Echo", avatar: img("photo-1539571696357-5a69c17a67c6") },
  queenMic: { id: "u-queenmic", name: "Queen Mic", avatar: img("photo-1517841905240-472988babdf9") },
  dCypher: { id: "u-dcypher", name: "D-Cypher", avatar: img("photo-1500648767791-00dcc994a43e") },
  madChef: { id: "u-madchef", name: "Mad Chef", avatar: img("photo-1500648767791-00dcc994a43e") },
  cyberBoy: { id: "u-cyberboy", name: "Cyber Boy", avatar: img("photo-1507003211169-0a1dd7228f2d") },
  ariaVex: { id: "u-ariavex", name: "Aria Vex", avatar: img("photo-1534528741775-53994a69daeb") },
  soulEngineer: { id: "u-souleng", name: "Soul Engineer", avatar: img("photo-1534528741775-53994a69daeb") },
  echoBreeze: { id: "u-echobreeze", name: "Echo Breeze", avatar: img("photo-1522075469751-3a6694fb2f61") },
};

export const FORMAT_LABEL: Record<RoomFormat, string> = {
  battle: "Freestyle battle",
  cookup: "Beat cook-up",
  vocals: "Vocal jam",
  open: "Open circle",
};

export const ROOMS: CypherRoom[] = [
  {
    id: "midnight-drill",
    title: "Midnight 140 drill cypher",
    host: { ...PEOPLE.kidSolo, handle: "@kidsolo", verified: true },
    description:
      "16 bars each, then pass the mic. Beat by Prod Metro. Keep it clean of punch-ins: this one is fully live.",
    format: "battle",
    tags: ["Drill", "Freestyle", "16 bars"],
    listeners: 320,
    barsPerTurn: 16,
    secondsPerTurn: 60,
    beat: {
      title: "Grimy Alleyways",
      bpm: 140,
      producer: "Prod Metro",
      audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    },
    onMic: PEOPLE.kidSolo,
    currentBar: 12,
    queue: [PEOPLE.nasEcho, PEOPLE.queenMic, PEOPLE.dCypher],
    startedMinutesAgo: 42,
  },
  {
    id: "golden-era",
    title: "Golden era boom bap",
    host: { ...PEOPLE.madChef, handle: "@madchef", verified: true },
    description:
      "MPC 3000 chops, 8-bar fast pass. Lyricism and pocket first. Newcomers welcome, just respect the rotation.",
    format: "battle",
    tags: ["Boom bap", "Lyrical", "8 bars"],
    listeners: 440,
    barsPerTurn: 8,
    secondsPerTurn: 30,
    beat: {
      title: "Underground Crate 1994",
      bpm: 88,
      producer: "Mad Chef",
      audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    },
    onMic: PEOPLE.nasEcho,
    currentBar: 6,
    queue: [PEOPLE.madChef, PEOPLE.cyberBoy, PEOPLE.ariaVex],
    startedMinutesAgo: 18,
  },
  {
    id: "neo-soul-runs",
    title: "Neo-soul runs and melodic flows",
    host: { ...PEOPLE.soulEngineer, handle: "@soul_eng", verified: false },
    description:
      "Rhodes loop at 92 BPM. Singers, harmonisers and melodic rappers trading hooks. No time limit, read the room.",
    format: "vocals",
    tags: ["Neo-soul", "R&B", "Harmonies"],
    listeners: 390,
    barsPerTurn: null,
    secondsPerTurn: null,
    beat: {
      title: "Velvet Horizon",
      bpm: 92,
      producer: "Soul Engineer",
      audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    },
    onMic: PEOPLE.soulEngineer,
    currentBar: 4,
    queue: [PEOPLE.echoBreeze, PEOPLE.queenMic],
    startedMinutesAgo: 65,
  },
  {
    id: "lofi-cookup",
    title: "Lo-fi beat cook-up",
    host: { ...PEOPLE.cyberBoy, handle: "@cyber_b", verified: false },
    description:
      "Producers flip the same sample in 10 minutes, the room votes. Bring your own drums.",
    format: "cookup",
    tags: ["Lo-fi", "Sample flip", "Producers"],
    listeners: 210,
    barsPerTurn: null,
    secondsPerTurn: 600,
    beat: {
      title: "Rainy Window Sample",
      bpm: 84,
      producer: "Community",
      audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    },
    onMic: PEOPLE.cyberBoy,
    currentBar: 0,
    queue: [PEOPLE.ariaVex, PEOPLE.dCypher],
    startedMinutesAgo: 9,
  },
];

export const TOP_SPITTERS = [
  { ...PEOPLE.kidSolo, votes: 1420, wins: 5 },
  { ...PEOPLE.nasEcho, votes: 1180, wins: 3 },
  { ...PEOPLE.queenMic, votes: 940, wins: 4 },
  { ...PEOPLE.madChef, votes: 860, wins: 2 },
];

export function turnLabel(room: CypherRoom) {
  if (room.format === "cookup" && room.secondsPerTurn) return `${room.secondsPerTurn / 60}-minute flips`;
  if (!room.barsPerTurn) return "Open jam, no clock";
  return `${room.barsPerTurn} bars per turn, ${room.secondsPerTurn}s clock`;
}
