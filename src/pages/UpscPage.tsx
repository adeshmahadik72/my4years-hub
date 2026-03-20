import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { upscSubjects } from "@/data/academicData";

const UpscPage = () => (
  <div className="container py-10">
    <div className="animate-reveal-up">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Dashboard
      </Link>
      <h1 className="mt-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl" style={{ lineHeight: "1.15" }}>
        UPSC Preparation
      </h1>
      <p className="mt-2 text-muted-foreground">Comprehensive resources for civil services examination</p>
    </div>

    <div className="mt-8 grid gap-3 sm:grid-cols-2 stagger-children">
      {upscSubjects.map((subject) => (
        <Link
          key={subject.id}
          to={`/upsc/${subject.id}`}
          className="group animate-reveal-up flex items-center justify-between rounded-xl border border-border/60 bg-card p-4 transition-all duration-200 hover:border-success/30 hover:shadow-lg hover:shadow-success/5 active:scale-[0.97]"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10 text-lg">{subject.icon}</span>
            <div>
              <span className="font-medium text-foreground">{subject.name}</span>
              <p className="text-xs text-muted-foreground">{subject.syllabus.length} topics</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
        </Link>
      ))}
    </div>
  </div>
);

export default UpscPage;
