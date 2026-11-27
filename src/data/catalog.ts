const img = (id: string, w = 800) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export type BeatGenre = "trap" | "rnb" | "lofi" | "boombap";

export interface Beat {
  id: string;
  title: string;
  producer: string;
  producerHandle: string;
  producerAvatar: string;
  bpm: number;
  musicalKey: string;
  genre: BeatGenre;
  priceInr: number;
  likes: number;
  tags: string[];
  cover: string;
  audioSrc: string;
  allowBarter: boolean;
}

export const BEAT_GENRE_LABEL: Record<BeatGenre, string> = {
  trap: "Trap and drill",
  rnb: "R&B and soul",
  lofi: "Lo-fi",
  boombap: "Boom bap",
};

export const BEATS: Beat[] = [
  {
    id: "b1", title: "Phantom Tollbooth", producer: "Prod Metro", producerHandle: "@metro_x",
    producerAvatar: img("photo-1506794778202-cad84cf45f1d", 200), bpm: 142, musicalKey: "D minor", genre: "trap",
    priceInr: 2499, likes: 342, tags: ["808 heavy", "Dark"], cover: img("photo-1614613535308-eb5fbd3d2c17"),
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", allowBarter: true,
  },
  {
    id: "b2", title: "Velvet Horizon", producer: "Soul Engineer", producerHandle: "@soul_eng",
    producerAvatar: img("photo-1534528741775-53994a69daeb", 200), bpm: 92, musicalKey: "F# major", genre: "rnb",
    priceInr: 2999, likes: 512, tags: ["Rhodes", "Smooth"], cover: img("photo-1516280440614-37939bbacd81"),
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", allowBarter: true,
  },
  {
    id: "b3", title: "Tokyo Drift 2099", producer: "Cyber Boy", producerHandle: "@cyber_b",
    producerAvatar: img("photo-1507003211169-0a1dd7228f2d", 200), bpm: 128, musicalKey: "A minor", genre: "trap",
    priceInr: 1999, likes: 219, tags: ["Synth bass", "Analog"], cover: img("photo-1508700115892-45ecd05ae2ad"),
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", allowBarter: false,
  },
  {
    id: "b4", title: "Coffee Shop Sunday", producer: "Lofi Ghost", producerHandle: "@lofi_gh",
    producerAvatar: img("photo-1539571696357-5a69c17a67c6", 200), bpm: 84, musicalKey: "E minor", genre: "lofi",
    priceInr: 1499, likes: 890, tags: ["Vinyl", "Warm drums"], cover: img("photo-1470225620780-dba8ba36b745"),
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", allowBarter: true,
  },
  {
    id: "b5", title: "Underground Crate", producer: "Mad Chef", producerHandle: "@madchef",
    producerAvatar: img("photo-1500648767791-00dcc994a43e", 200), bpm: 88, musicalKey: "C minor", genre: "boombap",
    priceInr: 2499, likes: 420, tags: ["MPC 3000", "Grimy"], cover: img("photo-1493225255756-d9584f8606e9"),
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", allowBarter: true,
  },
];

export const BARTER_OPTIONS = [
  { id: "royalty", label: "50/50 royalty split", detail: "Equal master and publishing split on distribution." },
  { id: "vocals", label: "Vocal feature swap", detail: "You record a verse or hook for one of the producer's tracks." },
  { id: "beat", label: "Beat-for-beat", detail: "Trade an unreleased exclusive from your own vault." },
  { id: "engineering", label: "Mix and master trade", detail: "You mix and master one of the producer's tracks." },
];

export const formatInr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export interface OpenMic {
  id: string;
  title: string;
  host: string;
  genre: string;
  status: "live" | "upcoming";
  viewers?: number;
  when?: string;
  stage: string;
  cover: string;
  slotsLeft: number;
}

export const OPEN_MICS: OpenMic[] = [
  { id: "s1", title: "Late night jazz fusion", host: "Marcus Keys", genre: "Jazz fusion", status: "live", viewers: 1240, stage: "Virtual Stage 3", cover: img("photo-1511192336575-5a79af67a629"), slotsLeft: 2 },
  { id: "s2", title: "Underground drill showcase", host: "D-Vibe", genre: "Hip-hop", status: "live", viewers: 850, stage: "Studio X Live", cover: img("photo-1598488035139-bdbb2231ce04"), slotsLeft: 0 },
  { id: "s3", title: "Vocals and loops: experimental pop", host: "Sarah Soul", genre: "Pop", status: "upcoming", when: "Sat, 8:00 PM", stage: "The Cloud Lounge", cover: img("photo-1516280440614-37939bbacd81"), slotsLeft: 6 },
  { id: "s4", title: "Hindi rap open mic", host: "Bandish", genre: "Desi hip-hop", status: "upcoming", when: "Sun, 7:30 PM", stage: "Virtual Stage 1", cover: img("photo-1493225255756-d9584f8606e9"), slotsLeft: 9 },
];

export interface Community {
  id: string;
  name: string;
  members: number;
  blurb: string;
  cover: string;
}

export const COMMUNITIES: Community[] = [
  { id: "c1", name: "Hardcore Cypher", members: 12400, blurb: "Battle prep, bar breakdowns, weekly prompts.", cover: img("photo-1514525253361-bee8a187c473", 400) },
  { id: "c2", name: "Preset Sharing", members: 15100, blurb: "Vocal chains, mix templates, free presets.", cover: img("photo-1598488035139-bdbb2231ce04", 400) },
  { id: "c3", name: "Sufi Soul", members: 5000, blurb: "Qawwali, ghazal and fusion sessions.", cover: img("photo-1493225255756-d9584f8606e9", 400) },
  { id: "c4", name: "Rap Promos", members: 12000, blurb: "Drop your release, get honest feedback.", cover: img("photo-1470225620780-dba8ba36b745", 400) },
];

export interface FeedPost {
  id: string;
  community: string;
  author: string;
  avatar: string;
  body: string;
  likes: number;
  comments: number;
  time: string;
  track?: { title: string; artist: string; cover: string; audioSrc: string };
}

export const FEED: FeedPost[] = [
  {
    id: "p1", community: "Hardcore Cypher", author: "Producer X", avatar: img("photo-1514525253361-bee8a187c473", 200),
    body: "New vocal chain preset for that 90s underground sound. Try it and tell me what you'd change.",
    likes: 154, comments: 23, time: "2h",
    track: { title: "Vintage vocals preset", artist: "Producer X", cover: img("photo-1514525253361-bee8a187c473", 400), audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
  },
  {
    id: "p2", community: "Sufi Soul", author: "Alif", avatar: img("photo-1493225255756-d9584f8606e9", 200),
    body: "Evening session on Virtual Stage 3 tomorrow. Bring your harmonium parts.",
    likes: 850, comments: 112, time: "5h",
    track: { title: "Beyond the veil", artist: "Alif", cover: img("photo-1493225255756-d9584f8606e9", 400), audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
  },
  {
    id: "p3", community: "Rap Promos", author: "Queen Mic", avatar: img("photo-1517841905240-472988babdf9", 200),
    body: "Recorded my verse from last night's drill cypher. Mixing notes welcome.",
    likes: 312, comments: 41, time: "1d",
  },
];

export interface Release {
  id: string;
  artist: string;
  avatar: string;
  title: string;
  genre: string;
  plays: number;
  cover: string;
  audioSrc: string;
}

export const RELEASES: Release[] = [
  { id: "r1", artist: "Studio X", avatar: img("photo-1598488035139-bdbb2231ce04", 200), title: "Midnight Chase", genre: "Synthwave", plays: 124000, cover: img("photo-1614613535308-eb5fbd3d2c17"), audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
  { id: "r2", artist: "Echo Drift", avatar: img("photo-1514525253361-bee8a187c473", 200), title: "Lofi Rain", genre: "Lo-fi hip-hop", plays: 85000, cover: img("photo-1516280440614-37939bbacd81"), audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
  { id: "r3", artist: "Queen Mic", avatar: img("photo-1517841905240-472988babdf9", 200), title: "Sixteen", genre: "Drill", plays: 42000, cover: img("photo-1508700115892-45ecd05ae2ad"), audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3" },
  { id: "r4", artist: "Mad Chef", avatar: img("photo-1500648767791-00dcc994a43e", 200), title: "Crate Digger", genre: "Boom bap", plays: 31000, cover: img("photo-1470225620780-dba8ba36b745"), audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3" },
];

export const compact = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "")}K` : `${n}`;
