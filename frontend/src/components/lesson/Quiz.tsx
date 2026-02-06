"use client";

import { useState } from "react";
import { QuizQuestion } from "@/lib/types";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { CheckCircle2, XCircle, HelpCircle } from "lucide-react";

interface QuizProps {
  questions: QuizQuestion[];
  onSubmit: (answers: Record<string, number>, correct: number, total: number, score: number) => void;
  previousScore?: number | null;
}

export default function Quiz({ questions, onSubmit, previousScore }: QuizProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = () => {
    const res: Record<string, boolean> = {};
    let correct = 0;
    questions.forEach((q) => {
      const isCorrect = answers[q.id] === q.correctIndex;
      res[q.id] = isCorrect;
      if (isCorrect) correct++;
    });
    setResults(res);
    setSubmitted(true);
    const score = questions.length > 0 ? correct / questions.length : 0;
    onSubmit(answers, correct, questions.length, score);
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
    setResults({});
  };

  const allAnswered = questions.every((q) => answers[q.id] !== undefined);
  const correctCount = Object.values(results).filter(Boolean).length;
  const score = questions.length > 0 ? correctCount / questions.length : 0;
  const passed = score >= 0.7;

  return (
    <Card className="mt-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" />
            Knowledge Check
          </CardTitle>
          {previousScore !== null && previousScore !== undefined && !submitted && (
            <Badge variant={previousScore >= 0.7 ? "success" : "outline"}>
              Best: {Math.round(previousScore * 100)}%
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {questions.map((q, qi) => (
          <div key={q.id} className="space-y-3">
            <p className="font-medium text-sm">
              {qi + 1}. {q.question}
            </p>
            <div className="space-y-2">
              {q.options.map((opt, oi) => {
                const selected = answers[q.id] === oi;
                const isCorrect = q.correctIndex === oi;
                let borderColor = "border-border";
                let bg = "";

                if (submitted) {
                  if (isCorrect) {
                    borderColor = "border-success";
                    bg = "bg-success/5";
                  } else if (selected && !isCorrect) {
                    borderColor = "border-danger";
                    bg = "bg-danger/5";
                  }
                } else if (selected) {
                  borderColor = "border-primary";
                  bg = "bg-primary/5";
                }

                return (
                  <button
                    key={oi}
                    onClick={() => handleSelect(q.id, oi)}
                    disabled={submitted}
                    className={cn(
                      "w-full text-left rounded-lg border p-3 text-sm transition-all",
                      borderColor,
                      bg,
                      !submitted && "hover:border-primary/50 cursor-pointer",
                      submitted && "cursor-default"
                    )}
                  >
                    <div className="flex items-start gap-2">
                      <span className="flex-shrink-0 font-mono text-xs text-muted-foreground mt-0.5">
                        {String.fromCharCode(65 + oi)}.
                      </span>
                      <span>{opt}</span>
                      {submitted && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0 ml-auto mt-0.5" />
                      )}
                      {submitted && selected && !isCorrect && (
                        <XCircle className="h-4 w-4 text-danger flex-shrink-0 ml-auto mt-0.5" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p
                className={cn(
                  "text-xs pl-6",
                  results[q.id] ? "text-success" : "text-muted-foreground"
                )}
              >
                {q.explanation}
              </p>
            )}
          </div>
        ))}

        {submitted ? (
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div>
              <p className="font-medium">
                Score: {correctCount}/{questions.length} (
                {Math.round(score * 100)}%)
              </p>
              <p className={cn("text-sm", passed ? "text-success" : "text-danger")}>
                {passed ? "Passed! Great job!" : "Not quite. You need 70% to pass."}
              </p>
            </div>
            <Button variant="secondary" onClick={handleRetry}>
              Try Again
            </Button>
          </div>
        ) : (
          <Button onClick={handleSubmit} disabled={!allAnswered} className="w-full">
            Submit Answers
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
