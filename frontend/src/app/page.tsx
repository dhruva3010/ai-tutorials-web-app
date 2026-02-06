"use client";

import { modules } from "@/content/modules";
import { useProgress } from "@/hooks/useProgress";
import ModuleCard from "@/components/dashboard/ModuleCard";
import OverallProgress from "@/components/dashboard/OverallProgress";

export default function DashboardPage() {
  const { getModuleCompletion, loading } = useProgress();

  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const totalCompleted = modules.reduce(
    (sum, m) => sum + getModuleCompletion(m.slug, m.lessons.length).completed,
    0
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">AI Learning Platform</h1>
        <p className="text-muted-foreground mt-1">
          Master AI fundamentals through interactive lessons and hands-on exercises.
        </p>
      </div>

      <OverallProgress completedLessons={totalCompleted} totalLessons={totalLessons} />

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-48 rounded-xl border border-border bg-card animate-pulse"
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {modules.map((mod) => (
            <ModuleCard
              key={mod.slug}
              module={mod}
              completedLessons={
                getModuleCompletion(mod.slug, mod.lessons.length).completed
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
