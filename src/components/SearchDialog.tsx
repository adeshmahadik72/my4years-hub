import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { yearData, gateSubjects, upscSubjects } from "@/data/academicData";
import { Search } from "lucide-react";

interface SearchItem {
  label: string;
  path: string;
  category: string;
}

const allItems: SearchItem[] = [
  ...yearData.flatMap((y) => [
    { label: y.label, path: `/${y.id}`, category: "Academic" },
    ...y.subjects.map((s) => ({
      label: s.name,
      path: `/${y.id}/${s.id}`,
      category: y.label,
    })),
  ]),
  { label: "GATE Preparation", path: "/gate", category: "Exam Prep" },
  ...gateSubjects.map((s) => ({
    label: s.name,
    path: `/gate/${s.id}`,
    category: "GATE",
  })),
  { label: "UPSC Preparation", path: "/upsc", category: "Exam Prep" },
  ...upscSubjects.map((s) => ({
    label: s.name,
    path: `/upsc/${s.id}`,
    category: "UPSC",
  })),
];

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SearchDialog = ({ open, onOpenChange }: Props) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const filtered = query.trim()
    ? allItems.filter(
        (item) =>
          item.label.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      )
    : allItems.slice(0, 8);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]" onClick={() => onOpenChange(false)}>
      <div className="fixed inset-0 bg-background/70 backdrop-blur-sm animate-fade-in" />
      <div
        className="relative z-10 w-full max-w-lg rounded-xl border border-border/60 bg-card shadow-2xl animate-reveal-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border/60 px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search subjects, resources..."
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
          />
        </div>
        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">No results found</p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  onOpenChange(false);
                  setQuery("");
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-secondary active:scale-[0.98]"
              >
                <span className="text-foreground">{item.label}</span>
                <span className="text-xs text-muted-foreground">{item.category}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchDialog;
