"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { modules } from "@/content/modules";
import { Brain, X, BookOpen, Cpu, Database, MessageSquare, LayoutDashboard } from "lucide-react";

const moduleIcons: Record<string, React.ReactNode> = {
  "ai-fundamentals": <Cpu className="h-4 w-4" />,
  rag: <Database className="h-4 w-4" />,
  "local-llm": <BookOpen className="h-4 w-4" />,
  "prompt-engineering": <MessageSquare className="h-4 w-4" />,
};

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-screen w-64 border-r border-border bg-sidebar-bg transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-14 items-center justify-between px-4 border-b border-border">
          <Link href="/" className="flex items-center gap-2" onClick={onClose}>
            <Brain className="h-6 w-6 text-primary" />
            <span className="font-bold text-base">AI Learning</span>
          </Link>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded hover:bg-accent"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100vh-3.5rem)]">
          <Link
            href="/"
            onClick={onClose}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname === "/"
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>

          <div className="pt-4">
            <p className="px-3 pb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Modules
            </p>
            {modules.map((mod) => (
              <div key={mod.slug}>
                <Link
                  href={`/modules/${mod.slug}`}
                  onClick={onClose}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    pathname.startsWith(`/modules/${mod.slug}`)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  {moduleIcons[mod.slug] || <BookOpen className="h-4 w-4" />}
                  {mod.title}
                </Link>
              </div>
            ))}
          </div>
        </nav>
      </aside>
    </>
  );
}
