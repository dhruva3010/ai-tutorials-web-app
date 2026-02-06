"use client";

import { Card, CardContent } from "@/components/ui/Card";
import ProgressBar from "@/components/progress/ProgressBar";
import { Trophy } from "lucide-react";

interface OverallProgressProps {
  completedLessons: number;
  totalLessons: number;
}

export default function OverallProgress({ completedLessons, totalLessons }: OverallProgressProps) {
  const percent = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

  return (
    <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-primary/10 p-3">
            <Trophy className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold">Overall Progress</h2>
            <p className="text-sm text-muted-foreground">
              {completedLessons} of {totalLessons} lessons completed
            </p>
            <ProgressBar value={percent} showLabel className="mt-2" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
