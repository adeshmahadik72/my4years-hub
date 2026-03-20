import { Link } from "react-router-dom";
import { useBookmarks } from "@/hooks/useBookmarks";
import { ArrowLeft, ArrowRight, Bookmark } from "lucide-react";
import { yearData, gateSubjects, upscSubjects } from "@/data/academicData";

const BookmarksPage = () => {
  const { bookmarks, toggle } = useBookmarks();

  const getLabel = (id: string): string => {
    const parts = id.split("/");
    if (parts[0] === "gate") {
      return gateSubjects.find((s) => s.id === parts[1])?.name || id;
    }
    if (parts[0] === "upsc") {
      return upscSubjects.find((s) => s.id === parts[1])?.name || id;
    }
    const year = yearData.find((y) => y.id === parts[0]);
    const subject = year?.subjects.find((s) => s.id === parts[1]);
    return subject?.name || id;
  };

  return (
    <div className="container py-10">
      <div className="animate-reveal-up">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> Dashboard
        </Link>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-foreground" style={{ lineHeight: "1.15" }}>
          Bookmarks
        </h1>
        <p className="mt-2 text-muted-foreground">Your saved subjects and resources</p>
      </div>

      <div className="mt-8">
        {bookmarks.length === 0 ? (
          <div className="animate-reveal-up rounded-xl border border-border/40 bg-card py-16 text-center">
            <Bookmark className="mx-auto h-8 w-8 text-muted-foreground/50" />
            <p className="mt-3 text-sm text-muted-foreground">No bookmarks yet. Start exploring and save your favorites!</p>
            <Link to="/" className="mt-4 inline-block text-sm text-primary hover:underline">Browse subjects</Link>
          </div>
        ) : (
          <div className="space-y-2 stagger-children">
            {bookmarks.map((id) => (
              <div key={id} className="animate-reveal-up flex items-center gap-2">
                <Link
                  to={`/${id}`}
                  className="group flex flex-1 items-center justify-between rounded-xl border border-border/60 bg-card p-4 transition-colors hover:border-primary/30 active:scale-[0.98]"
                >
                  <span className="font-medium text-foreground">{getLabel(id)}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </Link>
                <button
                  onClick={() => toggle(id)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-primary transition-colors hover:bg-secondary active:scale-[0.95]"
                >
                  <Bookmark className="h-4 w-4 fill-current" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookmarksPage;
