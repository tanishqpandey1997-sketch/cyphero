import * as React from "react";
import { Link } from "react-router-dom";
import { CalendarClock, CheckCircle2, Clock } from "lucide-react";
import { PageHeader, Chip, ChipRow, SectionHeader, Tag } from "@/components/cc/primitives";
import { useToast } from "@/components/cc/toast";
import { GUIDES, SESSIONS, TOPIC_LABEL, useReadGuides, type Topic } from "@/data/guides";
import { cn } from "@/lib/utils";

export function LearnPage() {
  const toast = useToast();
  const read = useReadGuides();
  const [topic, setTopic] = React.useState<"all" | Topic>("all");
  const [reserved, setReserved] = React.useState<Set<string>>(new Set());

  const guides = GUIDES.filter((g) => topic === "all" || g.topic === topic);
  const [featured, ...rest] = guides;
  const doneCount = GUIDES.filter((g) => read.has(g.slug)).length;

  const toggleSeat = (id: string, title: string) => {
    const had = reserved.has(id);
    setReserved((s) => {
      const n = new Set(s);
      if (had) n.delete(id);
      else n.add(id);
      return n;
    });
    toast({
      message: had ? `Seat released for "${title}"` : `Seat saved for "${title}". We'll remind you.`,
      action: {
        label: "Undo",
        onClick: () =>
          setReserved((s) => {
            const n = new Set(s);
            if (had) n.add(id);
            else n.delete(id);
            return n;
          }),
      },
    });
  };

  return (
    <div className="page-container">
      <PageHeader
        title="Learn the business"
        description="Short, plain-language guides on money, rights, contracts and releasing. General information, not legal advice."
      />

      {/* progress: visibility of status */}
      <div className="mb-6">
        <div className="flex items-baseline justify-between text-caption text-fg-2 mb-2">
          <span>Your progress</span>
          <span className="tabular-nums">
            {doneCount} of {GUIDES.length} guides read
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Guides read"
          aria-valuemin={0}
          aria-valuemax={GUIDES.length}
          aria-valuenow={doneCount}
          className="h-1 rounded-pill bg-line overflow-hidden"
        >
          <div className="h-full bg-live transition-[width]" style={{ width: `${(doneCount / GUIDES.length) * 100}%` }} />
        </div>
      </div>

      <ChipRow label="Filter by topic">
        <Chip selected={topic === "all"} onClick={() => setTopic("all")}>All</Chip>
        {(Object.keys(TOPIC_LABEL) as Topic[]).map((t) => (
          <Chip key={t} selected={topic === t} onClick={() => setTopic(t)}>
            {TOPIC_LABEL[t]}
          </Chip>
        ))}
      </ChipRow>

      <div className="mt-6 grid gap-10 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_320px]">
        <section aria-label="Guides" className="min-w-0">
          {featured && (
            <Link
              to={`/learn/${featured.slug}`}
              className="block rounded-card bg-haze text-ink p-6 md:p-8 hover:bg-whiteout transition-colors"
            >
              <p className="eyebrow !text-live-deep">
                {TOPIC_LABEL[featured.topic]} · Start here
              </p>
              <h2 className="text-heading display-compressed mt-3">{featured.title}</h2>
              <p className="text-body text-[#4a4a4a] mt-2 max-w-lg">{featured.summary}</p>
              <p className="text-caption text-[#4a4a4a] mt-4 inline-flex items-center gap-1.5">
                <Clock size={14} aria-hidden /> {featured.minutes} min read
                {read.has(featured.slug) && (
                  <span className="ml-3 inline-flex items-center gap-1 text-live-deep">
                    <CheckCircle2 size={14} aria-hidden /> Read
                  </span>
                )}
              </p>
            </Link>
          )}

          <ul className="mt-3 divide-y divide-line border-y border-line">
            {rest.map((g) => {
              const done = read.has(g.slug);
              return (
                <li key={g.slug}>
                  <Link to={`/learn/${g.slug}`} className="flex items-center gap-4 py-4 group">
                    <span className="w-20 shrink-0 text-caption text-live">{TOPIC_LABEL[g.topic]}</span>
                    <span className="flex-1 min-w-0">
                      <span className={cn("block text-body font-medium group-hover:underline underline-offset-4", done && "text-fg-2")}>
                        {g.title}
                      </span>
                      <span className="block text-caption text-fg-3 truncate">{g.summary}</span>
                    </span>
                    {done ? (
                      <CheckCircle2 size={18} className="text-fg-2 shrink-0" aria-label="Read" />
                    ) : (
                      <span className="text-caption text-fg-3 shrink-0">{g.minutes} min</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <aside aria-labelledby="sessions-h">
          <SectionHeader id="sessions-h" title="Live sessions" description="Ask questions to people who've done it." />
          <ul className="space-y-3">
            {SESSIONS.map((s) => {
              const saved = reserved.has(s.id);
              return (
                <li key={s.id} className="rounded-card bg-raised border border-line p-card">
                  <div className="flex items-center justify-between gap-2">
                    <Tag>{TOPIC_LABEL[s.topic]}</Tag>
                    <span className="text-caption text-fg-2 inline-flex items-center gap-1">
                      <CalendarClock size={14} aria-hidden /> {s.when}
                    </span>
                  </div>
                  <p className="text-body font-medium mt-3">{s.title}</p>
                  <p className="text-caption text-fg-2">
                    {s.host} · {s.role}
                  </p>
                  <button
                    onClick={() => toggleSeat(s.id, s.title)}
                    aria-pressed={saved}
                    className={cn(
                      "mt-4 w-full h-tap rounded-button text-body font-medium border transition-colors",
                      saved ? "border-line text-fg-2 hover:text-fg" : "bg-whiteout text-ink border-whiteout hover:bg-haze",
                    )}
                  >
                    {saved ? "Seat saved · Cancel" : "Save a seat"}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
}
