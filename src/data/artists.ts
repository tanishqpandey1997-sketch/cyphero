import { useSyncExternalStore } from "react";
import { PEOPLE } from "./rooms";
import { avatar, IMG } from "./images";

export type Role = "rapper" | "producer" | "playback" | "vocalist" | "engineer" | "host";

export const ROLE_LABEL: Record<Role, string> = {
  rapper: "Rapper",
  producer: "Beat producer",
  playback: "Playback singer",
  vocalist: "Vocalist",
  engineer: "Mix engineer",
  host: "Host or venue",
};

export const ROLE_PLURAL: Record<Role, string> = {
  rapper: "Rappers",
  producer: "Producers",
  playback: "Playback singers",
  vocalist: "Vocalists",
  engineer: "Engineers",
  host: "Hosts and venues",
};

export const CITIES =["Mumbai", "Delhi", "Bengaluru", "Pune", "Kolkata", "Hyderabad"] as const;
export type City = (typeof CITIES)[number];

export interface Artist {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  role: Role;
  city: City;
  genres: string[];
  bio: string;
  /** what they're looking for right now, by role */
  lookingFor: Role[];
  /** short pitch for that need */
  need?: string;
  remote: boolean;
  sample?: { title: string; src: string };
  stats: { collabs: number; rooms: number };
}

const song = (n: number) => `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${n}.mp3`;

export const ARTISTS: Artist[] = [
  {
    ...PEOPLE.kidSolo, handle: "@kidsolo", role: "rapper", city: "Mumbai", genres: ["Drill", "Hip-hop"],
    bio: "Drill out of Dharavi. Two EPs, writing the third.",
    lookingFor: ["producer", "engineer"], need: "Dark 140 BPM drill beats for the next EP.",
    remote: true, sample: { title: "Grimy Alleyways (verse)", src: song(1) }, stats: { collabs: 6, rooms: 41 },
  },
  {
    ...PEOPLE.soulEngineer, handle: "@soul_eng", role: "playback", city: "Mumbai", genres: ["R&B", "Bollywood", "Neo-soul"],
    bio: "Trained in Hindustani classical, sings hooks for indie and film.",
    lookingFor: ["producer", "rapper"], need: "A rapper for a bilingual R&B single.",
    remote: true, sample: { title: "Velvet Horizon (hook)", src: song(2) }, stats: { collabs: 14, rooms: 22 },
  },
  {
    ...PEOPLE.cyberBoy, handle: "@cyber_b", role: "producer", city: "Bengaluru", genres: ["Trap", "Lo-fi", "Electronic"],
    bio: "Synth-heavy trap and lo-fi. Fast turnaround, stems included.",
    lookingFor: ["rapper", "vocalist"], need: "Vocalists for a 5-track beat tape.",
    remote: true, sample: { title: "Tokyo Drift 2099", src: song(3) }, stats: { collabs: 23, rooms: 9 },
  },
  {
    ...PEOPLE.queenMic, handle: "@queenmic", role: "rapper", city: "Delhi", genres: ["Hip-hop", "Desi hip-hop"],
    bio: "Hindi and English bars. Battle rap background.",
    lookingFor: ["producer"], need: "Boom bap or drill beats with space for long verses.",
    remote: false, sample: { title: "Sixteen", src: song(10) }, stats: { collabs: 4, rooms: 57 },
  },
  {
    ...PEOPLE.madChef, handle: "@madchef", role: "producer", city: "Pune", genres: ["Boom bap", "Hip-hop"],
    bio: "MPC chops, crate digging, 90s at heart.",
    lookingFor: ["rapper"], need: "Lyrical rappers who can ride an 88 BPM pocket.",
    remote: true, sample: { title: "Underground Crate", src: song(6) }, stats: { collabs: 31, rooms: 18 },
  },
  {
    ...PEOPLE.echoBreeze, handle: "@echobreeze", role: "vocalist", city: "Kolkata", genres: ["Indie pop", "R&B"],
    bio: "Toplines, harmonies, backing vocals. Home studio setup.",
    lookingFor: ["producer", "engineer"], need: "A mix engineer for a debut single.",
    remote: true, sample: { title: "Lofi Rain (topline)", src: song(9) }, stats: { collabs: 8, rooms: 5 },
  },
  {
    id: "u-lofighost", name: "Lofi Ghost", avatar: avatar(IMG.lofiGhost), handle: "@lofi_gh", role: "engineer",
    city: "Hyderabad", genres: ["Lo-fi", "Hip-hop", "R&B"],
    bio: "Mixing and mastering for independent releases. Streaming-ready loudness.",
    lookingFor: ["rapper", "vocalist"], need: "Artists with finished demos who want a proper mix.",
    remote: true, sample: { title: "Coffee Shop Sunday", src: song(4) }, stats: { collabs: 52, rooms: 2 },
  },
  {
    ...PEOPLE.ariaVex, handle: "@ariavex", role: "vocalist", city: "Bengaluru", genres: ["Alt R&B", "Indie"],
    bio: "Singer-songwriter with a guitar and a lot of voice notes.",
    lookingFor: ["producer"], need: "A producer to turn acoustic demos into full tracks.",
    remote: true, sample: { title: "Voice note demo", src: song(7) }, stats: { collabs: 3, rooms: 11 },
  },
  {
    id: "u-alif", name: "Alif", avatar: avatar(IMG.alif), handle: "@alif", role: "playback", city: "Delhi",
    genres: ["Sufi", "Qawwali fusion"],
    bio: "Sufi vocals over modern production. Live and studio.",
    lookingFor: ["producer", "host"], need: "Stages for a Sufi-fusion live set.",
    remote: false, sample: { title: "Beyond the veil", src: song(8) }, stats: { collabs: 11, rooms: 7 },
  },
  {
    ...PEOPLE.nasEcho, handle: "@nasecho", role: "host", city: "Mumbai", genres: ["Hip-hop", "Open mic"],
    bio: "Runs a monthly open mic in Bandra and the Golden Era cypher.",
    lookingFor: ["rapper", "vocalist"], need: "Performers for the next open mic, 10 slots.",
    remote: false, stats: { collabs: 0, rooms: 63 },
  },
  {
    ...PEOPLE.dCypher, handle: "@dcypher", role: "producer", city: "Mumbai", genres: ["Drill", "Trap"],
    bio: "Prod. Metro. 808s, slides, and a lot of reverb.",
    lookingFor: ["rapper", "playback"], need: "A hook singer for a drill crossover.",
    remote: true, sample: { title: "Phantom Tollbooth", src: song(5) }, stats: { collabs: 19, rooms: 14 },
  },
];

export const findArtist = (id: string) => ARTISTS.find((a) => a.id === id);

/* ---------- Connection requests ----------
 * Kept in memory for instant UI, mirrored to Firestore when signed in via a
 * sync hook the auth provider installs (keeps this file free of Firebase). */

export type RequestDetails = { intent: string; message: string };
type RequestSync = { save: (id: string, d: RequestDetails) => void; remove: (id: string) => void };
let requestSync: RequestSync | null = null;
export const setRequestSync = (s: RequestSync | null) => (requestSync = s);
const lastDetails = new Map<string, RequestDetails>();

let requested = new Set<string>();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function useConnections() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => requested,
  );
}

export function sendRequest(id: string, details?: RequestDetails) {
  if (details) lastDetails.set(id, details);
  requested = new Set(requested).add(id);
  emit();
  const d = details ?? lastDetails.get(id);
  if (d) requestSync?.save(id, d);
}

export function cancelRequest(id: string) {
  const n = new Set(requested);
  n.delete(id);
  requested = n;
  emit();
  requestSync?.remove(id);
}

/** Replace the whole set, e.g. with the signed-in user's saved requests. */
export function replaceRequests(ids: string[]) {
  requested = new Set(ids);
  emit();
}

/* ---------- the signed-in user's collab status (drives matching) ---------- */

export interface MeProfile {
  role: Role;
  city: City;
  lookingFor: Role[];
}

let me: MeProfile = { role: "rapper", city: "Delhi", lookingFor: ["producer", "playback"] };
const meListeners = new Set<() => void>();

export function useMeProfile() {
  return useSyncExternalStore(
    (cb) => {
      meListeners.add(cb);
      return () => meListeners.delete(cb);
    },
    () => me,
  );
}

export function setMeProfile(next: MeProfile) {
  me = next;
  meListeners.forEach((l) => l());
}

export function scoreFor(a: Artist, p: MeProfile) {
  let s = 0;
  if (p.lookingFor.includes(a.role)) s += 2; // they are what I need
  if (a.lookingFor.includes(p.role)) s += 2; // they need what I am
  if (a.city === p.city) s += 1;
  return s;
}

export function matchLabelFor(a: Artist, p: MeProfile) {
  const needsMe = a.lookingFor.includes(p.role);
  const iNeed = p.lookingFor.includes(a.role);
  const me = ROLE_LABEL[p.role].toLowerCase();
  if (needsMe && iNeed) return `Mutual fit: looking for a ${me}`;
  if (needsMe) return `Looking for a ${me} like you`;
  return undefined;
}
