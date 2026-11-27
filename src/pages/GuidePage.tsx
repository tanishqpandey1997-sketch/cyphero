import { Link, useParams } from "react-router-dom";
import { CheckCircle2, ChevronLeft, Clock } from "lucide-react";
import { Button, EmptyState } from "@/components/cc/primitives";
import { GUIDES, TOPIC_LABEL, findGuide, setGuideRead, useReadGuides } from "@/data/guides";

export function GuidePage() {
  const { slug = "" } = useParams();
  const guide = findGuide(slug);
  const read = useReadGuides();

  if (!guide) {
    return (
      <div className="page-container pt-10">
        <EmptyState
          title="That guide isn't here"
          body="It may have moved. Every guide is listed in Learn."
          action={
            <Button asChild>
              <Link to="/learn">Go to Learn</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const isRead = read.has(guide.slug);
  const idx = GUIDES.findIndex((g) => g.slug === guide.slug);
  const next = GUIDES[(idx + 1) % GUIDES.length];

  return (
    <div className="page-container">
      <nav aria-label="Breadcrumb" className="pt-4">
        <Link
          to="/learn"
          className="inline-flex items-center gap-1 h-tap -ml-2 px-2 rounded-button text-body text-fg-2 hover:text-fg"
        >
          <ChevronLeft size={18} aria-hidden /> Learn
        </Link>
      </nav>

      <article className="max-w-2xl pb-10">
        <p className="eyebrow mt-4">{TOPIC_LABEL[guide.topic]}</p>
        <h1 className="text-heading md:text-heading-lg display-compressed mt-3">{guide.title}</h1>
        <p className="text-subheading text-fg-2 mt-4">{guide.summary}</p>
        <p className="text-caption text-fg-3 mt-4 inline-flex items-center gap-1.5">
          <Clock size={14} aria-hidden /> {guide.minutes} min read
        </p>

        <div className="mt-10 space-y-10">
          {guide.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-subheading font-medium">{s.heading}</h2>
              <div className="mt-3 space-y-3">
                {s.body.map((p, i) => (
                  <p key={i} className="text-body text-fg-2 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-card border-l-2 border-live bg-raised p-card">
          <p className="eyebrow">Takeaway</p>
          <p className="text-body mt-2">{guide.takeaway}</p>
        </div>

        <p className="text-caption text-fg-3 mt-6">
          General information to help you ask better questions. For a specific deal, talk to a music lawyer.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <Button
            variant={isRead ? "secondary" : "primary"}
            onClick={() => setGuideRead(guide.slug, !isRead)}
            aria-pressed={isRead}
          >
            <CheckCircle2 size={18} aria-hidden />
            {isRead ? "Marked as read · Undo" : "Mark as read"}
          </Button>
          {next && next.slug !== guide.slug && (
            <Button asChild variant="ghost">
              <Link to={`/learn/${next.slug}`}>Next: {next.title}</Link>
            </Button>
          )}
        </div>
      </article>
    </div>
  );
}
