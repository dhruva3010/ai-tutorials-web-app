export default function ModuleLoading() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
      {/* Back link + title */}
      <div>
        <div className="h-4 w-32 bg-muted rounded mb-4" />
        <div className="h-8 w-56 bg-muted rounded mb-2" />
        <div className="h-4 w-80 bg-muted rounded" />
      </div>

      {/* Progress card */}
      <div className="h-16 w-full bg-muted rounded-xl" />

      {/* Lesson list */}
      <div className="space-y-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-[72px] w-full bg-muted rounded-xl" />
        ))}
      </div>
    </div>
  );
}
