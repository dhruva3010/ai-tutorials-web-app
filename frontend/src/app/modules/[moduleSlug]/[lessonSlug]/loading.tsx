export default function LessonLoading() {
  return (
    <div className="max-w-4xl mx-auto animate-pulse">
      {/* Back link */}
      <div className="mb-6">
        <div className="h-4 w-32 bg-muted rounded mb-4" />
        <div className="h-8 w-72 bg-muted rounded mb-2" />
        <div className="h-4 w-96 bg-muted rounded" />
      </div>

      {/* Content skeleton */}
      <div className="space-y-4">
        <div className="h-4 w-full bg-muted rounded" />
        <div className="h-4 w-5/6 bg-muted rounded" />
        <div className="h-4 w-4/6 bg-muted rounded" />
        <div className="h-6 w-48 bg-muted rounded mt-8" />
        <div className="h-4 w-full bg-muted rounded" />
        <div className="h-4 w-5/6 bg-muted rounded" />
        <div className="h-32 w-full bg-muted rounded-lg mt-4" />
        <div className="h-4 w-full bg-muted rounded mt-4" />
        <div className="h-4 w-3/4 bg-muted rounded" />
        <div className="h-6 w-40 bg-muted rounded mt-8" />
        <div className="h-4 w-full bg-muted rounded" />
        <div className="h-4 w-5/6 bg-muted rounded" />
        <div className="h-32 w-full bg-muted rounded-lg mt-4" />
      </div>
    </div>
  );
}
