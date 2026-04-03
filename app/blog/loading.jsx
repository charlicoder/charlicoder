export default function Loading() {
  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="mx-auto mb-12 h-3 w-24 rounded-full bg-muted md:mb-16" />
        <div className="mx-auto mb-4 h-10 max-w-lg rounded-lg bg-muted" />
        <div className="mx-auto mb-12 h-5 max-w-2xl rounded-lg bg-muted/70" />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-border/60 bg-card/40">
              <div className="aspect-video bg-muted/80" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-2/3 rounded bg-muted" />
                <div className="h-3 w-full rounded bg-muted/70" />
                <div className="h-3 w-5/6 rounded bg-muted/70" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
