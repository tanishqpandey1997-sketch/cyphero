import { useSyncExternalStore } from "react";
import { BEATS, type Beat, type BeatGenre } from "./catalog";
import { ME_AVATAR, cover, IMG } from "./images";
import { ME } from "./roomStore";

/* In-memory beat listings, so a beat the user lists shows up in the market
   immediately. Swap for the real backend later; components only use the hooks. */

let beats: Beat[] = [...BEATS];
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function useBeats() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => beats,
  );
}

export interface NewBeatInput {
  title: string;
  genre: BeatGenre;
  bpm: number;
  musicalKey: string;
  priceInr: number;
  allowBarter: boolean;
  tags: string[];
  audioUrl: string;
  coverUrl?: string;
}

export function listBeat(input: NewBeatInput): Beat {
  const beat: Beat = {
    id: `mine-${Date.now().toString(36)}`,
    title: input.title,
    producer: ME.name,
    producerHandle: "@you",
    producerAvatar: ME_AVATAR,
    bpm: input.bpm,
    musicalKey: input.musicalKey,
    genre: input.genre,
    priceInr: input.priceInr,
    likes: 0,
    tags: input.tags,
    cover: input.coverUrl ?? cover(IMG.mixer),
    audioSrc: input.audioUrl,
    allowBarter: input.allowBarter,
    mine: true,
  };
  beats = [beat, ...beats];
  emit();
  return beat;
}

export function unlistBeat(id: string) {
  beats = beats.filter((b) => b.id !== id);
  emit();
}

export function relistBeat(beat: Beat) {
  beats = [beat, ...beats.filter((b) => b.id !== beat.id)];
  emit();
}
