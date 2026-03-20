import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, BookOpen, Landmark } from "lucide-react";
import { yearData } from "@/data/academicData";

const icons: Record<string, string> = {
  "first-year": "1",
  "second-year": "2",
  "third-year": "3",
  "fourth-year": "4",
};

const Dashboard = () => {
  const cards = [
    ...yearData.map((y) => ({
      id: y.id,
      label: y.label,
      description: y.description,
      icon: icons[y.id],
      path: `/${y.id}`,
      accent: "primary",
    })),
    {
      id: "gate",
      label: "GATE Preparation",
      description: "Structured prep for GATE CS exam",
      icon: "G",
      path: "/gate",
      accent: "info",
    },
    {
      id: "upsc",
      label: "UPSC Preparation",
      description: "Resources for civil services exam",
      icon: "U",
      path: "/upsc",
      accent: "success",
    },
  ];

  return (
    <div className="container py-12 md:py-16">
      <div className="animate-reveal-up">
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl" style={{ lineHeight: "1.1" }}>
          Welcome to My4Years
        </h1>
        <p className="mt-3 max-w-xl text-pretty text-base text-muted-foreground">
          Your complete academic companion for BTech Computer Science. Access notes, videos, practice problems, and exam prep — all in one place.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 stagger-children">
        {cards.map((card) => (
          <Link
            key={card.id}
            to={card.path}
            className="group animate-reveal-up rounded-xl border border-border/60 bg-card p-5 transition-all duration-200 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 active:scale-[0.97]"
          >
            <div className="flex items-start justify-between">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold ${
                  card.accent === "info"
                    ? "bg-info/15 text-info"
                    : card.accent === "success"
                    ? "bg-success/15 text-success"
                    : "bg-primary/15 text-primary"
                }`}
              >
                {card.icon}
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-foreground">{card.label}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{card.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
