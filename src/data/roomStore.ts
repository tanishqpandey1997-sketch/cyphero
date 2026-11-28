import { useSyncExternalStore } from "react";
import { ME_AVATAR } from "./images";
import { ROOMS, PEOPLE, type CypherRoom, type RoomFormat } from "./rooms";

/* In-memory store so a hosted room actually appears in the list and can be
   opened. Swap for the real backend later; components only use the hooks. */

let rooms: CypherRoom[] = [...ROOMS];
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

/** The current user as rooms see them. Updated in place when someone signs in. */
export const ME = { id: "u-me", name: "You", avatar: ME_AVATAR };
export function setMe(name: string) {
  ME.name = name;
}

export function useRooms() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => rooms,
  );
}

export function createRoom(input: { title: string; format: RoomFormat; bars: number | null; beatIndex: number }) {
  const beatSource = ROOMS[input.beatIndex % ROOMS.length].beat;
  const id = `${input.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}-${Date.now().toString(36)}`;
  const room: CypherRoom = {
    id,
    title: input.title,
    host: { ...ME, handle: "@tanishq", verified: false },
    description: "Fresh room. Request the mic to get in the rotation.",
    format: input.format,
    tags: [],
    listeners: 1,
    barsPerTurn: input.bars,
    secondsPerTurn: input.bars === 16 ? 60 : input.bars === 8 ? 30 : null,
    beat: beatSource,
    onMic: ME,
    currentBar: 0,
    queue: [PEOPLE.queenMic],
    startedMinutesAgo: 0,
  };
  rooms = [room, ...rooms];
  emit();
  return room;
}

export function removeRoom(id: string) {
  rooms = rooms.filter((r) => r.id !== id);
  emit();
}
