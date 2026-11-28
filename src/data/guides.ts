import { useSyncExternalStore } from "react";

export type Topic = "money" | "rights" | "contracts" | "release" | "live";

export const TOPIC_LABEL: Record<Topic, string> = {
  money: "Money",
  rights: "Rights",
  contracts: "Contracts",
  release: "Release",
  live: "Live",
};

export interface Guide {
  slug: string;
  topic: Topic;
  title: string;
  summary: string;
  minutes: number;
  sections: { heading: string; body: string[] }[];
  takeaway: string;
}

export const GUIDES: Guide[] = [
  {
    slug: "how-royalties-reach-you",
    topic: "money",
    title: "How royalties actually reach you",
    summary: "Every song earns from two sides. Most new artists only collect one.",
    minutes: 8,
    sections: [
      {
        heading: "Every track is two copyrights",
        body: [
          "The composition is the song itself: lyrics and melody, owned by the writers and their publisher.",
          "The master is the specific recording, usually owned by whoever paid for it: you, or your label.",
          "Each side earns separately, and each is collected by different people.",
        ],
      },
      {
        heading: "Master royalties",
        body: [
          "When your track streams, the platform pays the master owner. If you release through a distributor, that money lands in your distributor account.",
          "This is the side most independent artists already see.",
        ],
      },
      {
        heading: "Composition royalties",
        body: [
          "Public performance and broadcast of the song earns writer and publisher royalties. In India these are collected by IPRS, the copyright society for authors, composers and publishers.",
          "If you write songs and haven't registered your works with a society, you are probably leaving this money uncollected.",
        ],
      },
      {
        heading: "Performer royalties",
        body: [
          "Singers and performers can also earn when their recorded performances are used commercially. In India, ISRA collects performer royalties for singers, and PPL licenses public use of sound recordings for their owners.",
        ],
      },
    ],
    takeaway: "Release through a distributor for master income, and register your songs with a collecting society for the writing side.",
  },
  {
    slug: "label-deal-red-flags",
    topic: "contracts",
    title: "Red flags in your first label deal",
    summary: "The clauses to slow down on before you sign anything.",
    minutes: 12,
    sections: [
      {
        heading: "Ownership of masters, forever",
        body: [
          "Many deals transfer your masters to the label permanently. Ask whether rights revert to you after a set number of years.",
        ],
      },
      {
        heading: "Recoupment",
        body: [
          "An advance isn't free money. The label usually earns it back from your share of royalties first. Ask exactly which costs are recoupable: recording, videos, marketing, tour support.",
          "Watch for cross-collateralisation, where losses on one release are recovered from another's earnings.",
        ],
      },
      {
        heading: "Options and term",
        body: [
          "A deal for one album can carry options for several more, and those options are usually the label's choice, not yours.",
        ],
      },
      {
        heading: "360 clauses",
        body: [
          "Some deals take a share of income beyond recordings: shows, merch, brand deals. Know which of your income streams are included.",
        ],
      },
      {
        heading: "Audit rights",
        body: ["You should have the right to check the label's accounting of your royalties. If it's missing, ask for it."],
      },
    ],
    takeaway: "Never sign on the day you're handed a contract. Get it read by a music lawyer, even a single paid consultation.",
  },
  {
    slug: "distribution-basics",
    topic: "release",
    title: "Distribution: getting on Spotify and JioSaavn",
    summary: "What a distributor does, and how far ahead to plan a release.",
    minutes: 6,
    sections: [
      {
        heading: "You need a distributor",
        body: [
          "Streaming platforms don't take uploads directly from most artists. A distributor delivers your release to them and collects your master royalties.",
          "Compare them on fees (yearly versus per-release), the percentage they keep, and how quickly they pay out.",
        ],
      },
      {
        heading: "Codes your release needs",
        body: [
          "Each recording gets an ISRC, and each release gets a UPC. Most distributors issue both for you.",
        ],
      },
      {
        heading: "Plan at least three to four weeks ahead",
        body: [
          "Delivery and review can take days to weeks. Uploading early also gives you time to pitch.",
          "On Spotify, you can pitch one unreleased song to editors through Spotify for Artists. Spotify asks for at least seven days before release; more is better.",
        ],
      },
      {
        heading: "Get the metadata right",
        body: ["Spell every credit the same way every time: artist names, featured artists, writers, producers. Mismatches split your profile and your royalties."],
      },
    ],
    takeaway: "Pick a distributor, upload a month out, pitch early, and keep your credits consistent.",
  },
  {
    slug: "who-owns-the-beat",
    topic: "rights",
    title: "Who owns the beat after a collab?",
    summary: "Leases, exclusives and splits, without the drama later.",
    minutes: 7,
    sections: [
      {
        heading: "Lease versus exclusive",
        body: [
          "A lease lets you release a song on the beat within limits, such as a stream cap. The producer keeps ownership and can lease it to others.",
          "An exclusive usually means nobody else can license it from then on, but the producer often still keeps a writer share.",
        ],
      },
      {
        heading: "The producer is usually a writer",
        body: ["The beat is part of the composition. Expect the producer to hold a share of the publishing, and credit them properly."],
      },
      {
        heading: "Samples change everything",
        body: ["If the beat uses a sample, someone has to clear it before a commercial release. Ask the producer up front."],
      },
    ],
    takeaway: "Know what licence you hold, credit the producer, and confirm samples are cleared before you release.",
  },
  {
    slug: "split-sheets",
    topic: "rights",
    title: "Split sheets: settle it before the session ends",
    summary: "A one-page agreement that saves friendships and royalties.",
    minutes: 5,
    sections: [
      {
        heading: "What a split sheet is",
        body: ["A short document everyone in the session signs, stating who wrote what share of the song."],
      },
      {
        heading: "What to include",
        body: [
          "Song title and date, every contributor's legal name and role, each person's percentage (adding up to 100), their publisher or society if they have one, and signatures.",
        ],
      },
      {
        heading: "When to do it",
        body: ["Before everyone leaves the session. Memories change once a song starts earning."],
      },
    ],
    takeaway: "No split sheet, no release. Make it a habit at every session.",
  },
  {
    slug: "first-live-show",
    topic: "live",
    title: "Booking and playing your first show",
    summary: "From open mic to a paid set, without getting burned.",
    minutes: 6,
    sections: [
      {
        heading: "Start where the room is friendly",
        body: ["Open mics and cyphers are rehearsal with an audience. Use them to tighten a short set before you pitch venues."],
      },
      {
        heading: "Bring a simple tech rider",
        body: ["List what you need: number of mics, how you'll play your tracks, monitor needs. Send it before the day."],
      },
      {
        heading: "Agree the money in writing",
        body: ["Fee, door split or free show, plus set length and arrival time. A message thread counts, as long as it's clear."],
      },
    ],
    takeaway: "Rehearse in rooms, send a rider, and confirm terms in writing before you show up.",
  },
];

export const findGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);

export interface Session {
  id: string;
  title: string;
  host: string;
  role: string;
  when: string;
  topic: Topic;
}

export const SESSIONS: Session[] = [
  { id: "w1", title: "Reading your first contract, line by line", host: "Riya Menon", role: "Music lawyer", when: "Thu, 7:00 PM", topic: "contracts" },
  { id: "w2", title: "Mixing vocals at home on a budget", host: "Lofi Ghost", role: "Mix engineer", when: "Sat, 5:00 PM", topic: "release" },
  { id: "w3", title: "Getting booked: how promoters pick acts", host: "Nas Echo", role: "Open mic host", when: "Sun, 6:30 PM", topic: "live" },
];

/* ---------- read progress, kept in this browser only ---------- */

const KEY = "cc-read-guides";
let read: Set<string> = (() => {
  try {
    return new Set<string>(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
  } catch {
    return new Set<string>();
  }
})();
const listeners = new Set<() => void>();

export function useReadGuides() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => read,
  );
}

type ReadSync = (slugs: string[]) => void;
let readSync: ReadSync | null = null;
export const setReadSync = (s: ReadSync | null) => (readSync = s);

/** Merge progress saved to the account with progress made in this browser. */
export function mergeRead(slugs: string[]) {
  read = new Set([...read, ...slugs]);
  try {
    localStorage.setItem(KEY, JSON.stringify([...read]));
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((l) => l());
}

export function setGuideRead(slug: string, isRead: boolean) {
  const n = new Set(read);
  if (isRead) n.add(slug);
  else n.delete(slug);
  read = n;
  try {
    localStorage.setItem(KEY, JSON.stringify([...n]));
  } catch {
    /* storage unavailable: progress lasts for this visit only */
  }
  listeners.forEach((l) => l());
  readSync?.([...n]);
}
