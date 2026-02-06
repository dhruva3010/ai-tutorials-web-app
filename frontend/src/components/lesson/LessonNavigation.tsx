"use client";

import Link from "next/link";
import { Lesson } from "@/lib/types";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";

interface LessonNavigationProps {
  moduleSlug: string;
  prev?: Lesson;
  next?: Lesson;
}

export default function LessonNavigation({
  moduleSlug,
  prev,
  next,
}: LessonNavigationProps) {
  return (
    <div className="flex items-center justify-between pt-8 mt-8 border-t border-border">
      {prev ? (
        <Link href={`/modules/${moduleSlug}/${prev.slug}`}>
          <Button variant="ghost" size="sm">
            <ChevronLeft className="h-4 w-4 mr-1" />
            {prev.title}
          </Button>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link href={`/modules/${moduleSlug}/${next.slug}`}>
          <Button variant="ghost" size="sm">
            {next.title}
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </Link>
      ) : (
        <Link href={`/modules/${moduleSlug}`}>
          <Button variant="secondary" size="sm">
            Back to Module
          </Button>
        </Link>
      )}
    </div>
  );
}
