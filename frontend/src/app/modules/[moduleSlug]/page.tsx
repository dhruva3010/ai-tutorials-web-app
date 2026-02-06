"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getModule } from "@/content/modules";
import { useProgress } from "@/hooks/useProgress";
import { Card, CardContent } from "@/components/ui/Card";
import ProgressBar from "@/components/progress/ProgressBar";
import Badge from "@/components/ui/Badge";
import { ArrowLeft, CheckCircle2, Circle, ChevronRight } from "lucide-react";

export default function ModuleOverviewPage({
  params,
}: {
  params: Promise<{ moduleSlug: string }>;
}) {
  const { moduleSlug } = use(params);
  const mod = getModule(moduleSlug);
  const { isLessonCompleted, getModuleCompletion, loading } = useProgress();

  if (!mod) {
    notFound();
  }

  const { completed, total, percent } = getModuleCompletion(mod.slug, mod.lessons.length);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold">{mod.title}</h1>
        <p className="text-muted-foreground mt-1">{mod.description}</p>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Module Progress</span>
            <span className="text-sm text-muted-foreground">
              {completed}/{total} lessons
            </span>
          </div>
          <ProgressBar value={percent} />
        </CardContent>
      </Card>

      <div className="space-y-2">
        {mod.lessons.map((lesson, idx) => {
          const done = isLessonCompleted(mod.slug, lesson.slug);
          return (
            <Link key={lesson.slug} href={`/modules/${mod.slug}/${lesson.slug}`}>
              <Card className="hover:shadow-md hover:border-primary/30 transition-all cursor-pointer">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="flex-shrink-0">
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground font-mono">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-medium text-sm truncate">{lesson.title}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                      {lesson.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {done && <Badge variant="success">Complete</Badge>}
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
