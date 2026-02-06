"use client";

import Link from "next/link";
import { Module } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import ProgressBar from "@/components/progress/ProgressBar";
import Badge from "@/components/ui/Badge";
import { Cpu, Database, BookOpen, MessageSquare } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Cpu: <Cpu className="h-8 w-8" />,
  Database: <Database className="h-8 w-8" />,
  BookOpen: <BookOpen className="h-8 w-8" />,
  MessageSquare: <MessageSquare className="h-8 w-8" />,
};

const colorMap: Record<string, string> = {
  indigo: "text-indigo-500",
  emerald: "text-emerald-500",
  amber: "text-amber-500",
  rose: "text-rose-500",
};

interface ModuleCardProps {
  module: Module;
  completedLessons: number;
}

export default function ModuleCard({ module, completedLessons }: ModuleCardProps) {
  const totalLessons = module.lessons.length;
  const percent = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

  return (
    <Link href={`/modules/${module.slug}`}>
      <Card className="h-full hover:shadow-md hover:border-primary/30 transition-all cursor-pointer">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className={colorMap[module.color] || "text-primary"}>
              {iconMap[module.icon] || <BookOpen className="h-8 w-8" />}
            </div>
            <Badge variant={percent === 100 ? "success" : percent > 0 ? "warning" : "outline"}>
              {completedLessons}/{totalLessons}
            </Badge>
          </div>
          <CardTitle className="mt-3">{module.title}</CardTitle>
          <CardDescription>{module.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <ProgressBar value={percent} showLabel size="sm" />
        </CardContent>
      </Card>
    </Link>
  );
}
