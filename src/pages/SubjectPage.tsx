import { useParams, Link } from "react-router-dom";
import { yearData } from "@/data/academicData";
import { ArrowLeft, ExternalLink, BookOpen, Play, Code2, PenTool, Bookmark } from "lucide-react";
import { useState } from "react";
import { useBookmarks } from "@/hooks/useBookmarks";
import type { Resource } from "@/data/academicData";

const tabs = [
  { key: "notes", label: "Notes", icon: BookOpen },
  { key: "watchlist", label: "Watchlist", icon: Play },
  { key: "practice", label: "Practice", icon: PenTool },
  { key: "code", label: "Code", icon: Code2 },
] as const;

type TabKey = (typeof tabs)[number]["key"];

const ResourceList = ({ resources, emptyMsg }: { resources: Resource[]; emptyMsg: string }) => {
  if (resources.length === 0)
    return <p className="py-8 text-center text-sm text-muted-foreground">{emptyMsg}</p>;
  return (
    <div className="space-y-2">
      {resources.map((r, i) => (
        <a
          key={i}
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-lg border border-border/40 bg-secondary/30 px-4 py-3 text-sm transition-colors hover:bg-secondary hover:border-border active:scale-[0.98]"
        >
          <span className="text-foreground">{r.title}</span>
          <ExternalLink className="h-3.5 w-3.5 flex-shrink-0 text-muted-foreground" />
        </a>
      ))}
    </div>
  );
};

const SubjectPage = () => {
  const { yearId, subjectId } = useParams();
  const [activeTab, setActiveTab] = useState<TabKey>("notes");
  const { toggle, isBookmarked } = useBookmarks();

  const year = yearData.find((y) => y.id === yearId);
  const subject = year?.subjects.find((s) => s.id === subjectId);

  if (!year || !subject) {
    return (
      <div className="container py-16 text-center">
        <p className="text-muted-foreground">Subject not found.</p>
        <Link to="/" className="mt-4 inline-block text-primary hover:underline">Go back</Link>
      </div>
    );
  }

  const bookmarkId = `${yearId}/${subjectId}`;
  const tabContent: Record<TabKey, Resource[]> = {
    notes: subject.notes,
    watchlist: subject.watchlist,
    practice: subject.practice,
    code: subject.code,
  };
  const emptyMessages: Record<TabKey, string> = {
    notes: "No notes available yet. Check back soon!",
    watchlist: "No videos added yet.",
    practice: "No practice resources yet.",
    code: "No code examples yet.",
  };

  return (
    <div className="container py-10">
      <div className="animate-reveal-up">
        <Link
          to={`/${yearId}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> {year.label}
        </Link>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-xl">
              {subject.icon}
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-foreground" style={{ lineHeight: "1.15" }}>
              {subject.name}
            </h1>
          </div>
          <button
            onClick={() => toggle(bookmarkId)}
            className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-secondary active:scale-[0.95]"
          >
            <Bookmark
              className={`h-4 w-4 ${isBookmarked(bookmarkId) ? "fill-primary text-primary" : "text-muted-foreground"}`}
            />
          </button>
        </div>
      </div>

      <div className="mt-8 animate-reveal-up" style={{ animationDelay: "100ms" }}>
        <div className="flex gap-1 rounded-lg border border-border/40 bg-secondary/30 p-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors active:scale-[0.97] ${
                  activeTab === tab.key
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          <ResourceList resources={tabContent[activeTab]} emptyMsg={emptyMessages[activeTab]} />
        </div>
      </div>
    </div>
  );
};

export default SubjectPage;
