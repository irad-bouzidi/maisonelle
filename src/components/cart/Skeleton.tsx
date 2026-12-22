export function ListSkeleton({ rows = 2 }: { rows?: number }) {
  return (
    <div aria-busy="true" aria-label="Loading" className="flex flex-col gap-5">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex animate-pulse gap-4">
          <div className="aspect-[4/5] w-24 rounded-card bg-surface" />
          <div className="flex flex-1 flex-col gap-3 py-2">
            <div className="h-4 w-1/2 rounded bg-surface" />
            <div className="h-3 w-1/4 rounded bg-surface" />
            <div className="h-9 w-32 rounded bg-surface" />
          </div>
        </div>
      ))}
    </div>
  );
}
