import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Plus } from "lucide-react";
import { CollabIcon, PadsIcon, RhymeBookIcon, SprayCanIcon, StageMicIcon } from "@/components/cc/icons";
import { SectionHeader } from "@/components/cc/primitives";
import { useDisplayName } from "@/auth/AuthProvider";
import { MarkerNote } from "@/components/cc/flavor";
import { RoomCard } from "@/components/cc/cards";
import { ArtistCard } from "@/components/cc/artist-card";
import { useRooms } from "@/data/roomStore";
import { useBeats } from "@/data/beatStore";
import { OPEN_MICS, FEED } from "@/data/catalog";
import { ARTISTS, ROLE_LABEL, useMeProfile, scoreFor, matchLabelFor } from "@/data/artists";
import { GUIDES, TOPIC_LABEL, useReadGuides } from "@/data/guides";

/*
 * Home answers one question, "what should I do next?", and nothing else.
 * Cognitive load budget: four sections, at most two cards per idea.
 * 1. Four quick actions, one per job
 * 2. Your two best collaborator matches
 * 3. What's live right now
 * 4. Your next guide
 * Everything else is summarised as one-line links (chunking), so the
 * detail lives on its own tab instead of competing for attention here.
 */
export function HomePage() {
  const name = useDisplayName();
  const me = useMeProfile();
  const rooms = useRooms();
  const beats = useBeats();
  const read = useReadGuides();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const matches = [...ARTISTS].sort((a, b) => scoreFor(b, me) - scoreFor(a, me)).slice(0, 2);
  const needMe = ARTISTS.filter((a) => a.lookingFor.includes(me.role)).length;
  const nextGuide = GUIDES.find((g) => !read.has(g.slug));
  const micsWithSlots = OPEN_MICS.filter((m) => m.slotsLeft > 0).length;

  const also = [
    { to: "/open-mics", icon: StageMicIcon, text: `${micsWithSlots} open mics have slots this week` },
    { to: "/beat-market", icon: PadsIcon, text: `${beats.filter((b) => !b.mine).length} beats open to license or trade` },
    { to: "/communities", icon: SprayCanIcon, text: `${FEED.length} new posts in your communities` },
  ];

  return (
    <div className="page-container">
      <header className="pt-6 md:pt-10 pb-6">
        <p className="text-body text-fg-2">
          {greeting}
          {name ? `, ${name.split(" ")[0]}` : ""}
        </p>
        <h1 className="text-heading md:text-heading-lg display-compressed mt-1">Your scene today</h1>
        <p className="text-body text-fg-2 mt-2">
          {needMe} artists need a {ROLE_LABEL[me.role].toLowerCase()}. {rooms.length} rooms are live.
        </p>
      </header>

      <section aria-label="Quick actions" className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-10">
        {[
          { to: "/collab", icon: CollabIcon, label: "Find collaborators" },
          { to: "/cypher-rooms?host=1", icon: Plus, label: "Host a room" },
          { to: "/open-mics", icon: StageMicIcon, label: "Book a stage" },
          { to: "/learn", icon: RhymeBookIcon, label: "Learn the business" },
        ].map((a) => (
          <Link
            key={a.label}
            to={a.to}
            className="halftone h-14 rounded-card bg-raised border border-line px-4 flex items-center gap-3 hover:border-line-strong transition-colors"
          >
            <a.icon size={20} className="shrink-0" aria-hidden />
            <span className="text-caption md:text-body font-medium leading-tight">{a.label}</span>
          </Link>
        ))}
      </section>

      <section aria-labelledby="match-h" className="mb-10">
        <SectionHeader id="match-h" title="Your best matches" to="/collab" linkLabel="See more" />
        <MarkerNote className="-mt-2 mb-3 ml-1">they need a {ROLE_LABEL[me.role].toLowerCase()} ↓</MarkerNote>
        <div className="grid gap-3 md:grid-cols-2">
          {matches.map((a) => (
            <ArtistCard key={a.id} artist={a} match={matchLabelFor(a, me)} />
          ))}
        </div>
      </section>

      <section aria-labelledby="live-h" className="mb-10">
        <SectionHeader id="live-h" title="Live now" to="/cypher-rooms" linkLabel="All rooms" />
        <div className="-mx-4 px-4 md:mx-0 md:px-0 flex gap-3 overflow-x-auto no-scrollbar snap-x md:grid md:grid-cols-3 md:overflow-visible">
          {rooms.slice(0, 3).map((r) => (
            <div key={r.id} className="snap-start">
              <RoomCard room={r} compact />
            </div>
          ))}
        </div>
      </section>

      {nextGuide && (
        <section aria-labelledby="learn-h" className="mb-10">
          <SectionHeader id="learn-h" title="Keep learning" to="/learn" linkLabel="All guides" />
          <Link
            to={`/learn/${nextGuide.slug}`}
            className="flex items-center gap-4 rounded-card bg-haze text-ink p-card hover:bg-whiteout transition-colors"
          >
            <RhymeBookIcon size={22} className="text-live-deep shrink-0" aria-hidden />
            <div className="flex-1 min-w-0">
              <p className="text-caption text-[#4a4a4a]">
                {TOPIC_LABEL[nextGuide.topic]} · {nextGuide.minutes} min read
              </p>
              <p className="text-body font-medium">{nextGuide.title}</p>
            </div>
            <ArrowRight size={18} aria-hidden />
          </Link>
        </section>
      )}

      <section aria-labelledby="also-h">
        <h2 id="also-h" className="text-subheading font-medium mb-2">
          Also happening
        </h2>
        <ul className="divide-y divide-line border-y border-line">
          {also.map((a) => (
            <li key={a.to}>
              <Link to={a.to} className="flex items-center gap-3 min-h-[56px] text-body text-fg-2 hover:text-fg">
                <a.icon size={18} className="shrink-0" aria-hidden />
                <span className="flex-1">{a.text}</span>
                <ChevronRight size={18} className="text-fg-3" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
