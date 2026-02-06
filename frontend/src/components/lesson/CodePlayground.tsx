"use client";

import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Copy, Check, Play } from "lucide-react";
import Button from "@/components/ui/Button";

interface CodePlaygroundProps {
  code: string;
  language?: string;
  title?: string;
}

export default function CodePlayground({
  code,
  language = "python",
  title,
}: CodePlaygroundProps) {
  const [value, setValue] = useState(code);
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [value]);

  return (
    <div className="rounded-lg border border-border overflow-hidden my-4">
      <div className="flex items-center justify-between bg-muted px-3 py-2 border-b border-border">
        <div className="flex items-center gap-2">
          <Play className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs font-medium text-muted-foreground">
            {title || `${language} playground`}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-7 px-2 text-xs"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 mr-1" />
          ) : (
            <Copy className="h-3.5 w-3.5 mr-1" />
          )}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={cn(
          "w-full bg-[#1e293b] text-[#e2e8f0] font-mono text-sm p-4 focus:outline-none resize-y min-h-[120px]",
          "leading-relaxed"
        )}
        spellCheck={false}
        rows={Math.max(4, value.split("\n").length)}
      />
      <div className="bg-muted px-3 py-1.5 border-t border-border">
        <p className="text-[10px] text-muted-foreground">
          Edit the code above and copy to run locally. This is a code editor, not a runtime.
        </p>
      </div>
    </div>
  );
}
