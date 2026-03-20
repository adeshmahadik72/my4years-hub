import { useParams, Link } from "react-router-dom";
import { gateSubjects, upscSubjects } from "@/data/academicData";
import { ArrowLeft, ExternalLink, BookOpen, Play, PenTool, List, Bookmark } from "lucide-react";
import { useState } from "react";
import { useBookmarks } from "@/hooks/useBookmarks";
import type { Resource } from "@/data/academicData";

const tabs = [
  { key: "syllabus", label: "Syllabus", icon: List },
  { key: "videos", label: "Videos", icon: Play },
  { key: "notes", label: "Notes", icon: BookOpen },
  { key: "practice", label: "Practice", icon: PenTool },
] as const;

type TabKey = (typeof tabs)[number]["key"];

const PrepSubjectPage = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const location = window.location.pathname;
  const type = location.startsWith("/gate") ? "gate" : "upsc";
  const [activeTab, setActiveTab] = useState<TabKey>("syllabus");
  const { toggle, isBookmarked } = useBookmarks();

  const subjects = type === "gate" ? gateSubjects : upscSubjects;
  const subject = subjects.find((s) => s.id === subjectId);
  const backPath = type === "gate" ? "/gate" : "/upsc";
  const backLabel = type === "gate" ? "GATE Preparation" : "UPSC Preparation";
  const accentColor = type === "gate" ? "info" : "success";

  if (!subject) {
    return (
      <div className="container py-16 text-center">
        <p className="text-muted-foreground">Subject not found.</p>
        <Link to={backPath} className="mt-4 inline-block text-primary hover:underline">Go back</Link>
      </div>
    );
  }

  const bookmarkId = `${type}/${subjectId}`;

  return (
    <div className="container py-10">
      <div className="animate-reveal-up">
        <Link to={backPath} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> {backLabel}
        </Link>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className={`flex h-10 w-10 items-center justify-center rounded-lg bg-${accentColor}/10 text-xl`}>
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
            <Bookmark className={`h-4 w-4 ${isBookmarked(bookmarkId) ? "fill-primary text-primary" : "text-muted-foreground"}`} />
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
                  activeTab === tab.key ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          {activeTab === "syllabus" && (
            <div className="space-y-2">
              {subject.syllabus.map((topic, i) => (
                <div key={i} className="flex items-center gap-3 rounded-lg border border-border/40 bg-secondary/30 px-4 py-3 text-sm text-foreground">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-muted text-xs font-medium text-muted-foreground">
                    {i + 1}
                  </span>
                  {topic}
                </div>
              ))}
            </div>
          )}
          {activeTab === "videos" && <ResourceLinks resources={subject.videos} empty="No videos yet." />}
          {activeTab === "notes" && <ResourceLinks resources={subject.notes} empty="No notes yet." />}
          {activeTab === "practice" && <ResourceLinks resources={subject.practice} empty="No practice resources yet." />}
        </div>
      </div>
    </div>
  );
};

const ResourceLinks = ({ resources, empty }: { resources: Resource[]; empty: string }) => {
  if (resources.length === 0) return <p className="py-8 text-center text-sm text-muted-foreground">{empty}</p>;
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

export default PrepSubjectPage;
