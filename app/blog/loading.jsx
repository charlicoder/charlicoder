export default function Loading() {
  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <div className="x-breadcrumb relative left-1/2 -mt-12 mb-14 w-screen -translate-x-1/2 md:mb-20">
        <div className="mx-auto flex max-w-5xl animate-pulse flex-col items-center px-4 pt-20 pb-16 md:pt-28 md:pb-20">
          <div className="mb-5 h-14 w-full max-w-md rounded-lg bg-muted" />
          <div className="h-4 w-40 rounded bg-muted" />
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl animate-pulse grid-cols-1 gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div className="order-2 space-y-8 lg:order-1">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-52 rounded-2xl bg-muted" />
          ))}
        </div>
        <div className="order-1 space-y-8 lg:order-2 lg:ml-5">
          {[1, 2].map((i) => (
            <div key={i} className="overflow-hidden rounded-2xl border-[1.5px] border-border">
              <div className="aspect-[16/9] bg-muted" />
              <div className="space-y-3 p-8">
                <div className="h-4 w-1/3 rounded bg-muted" />
                <div className="h-7 w-5/6 rounded bg-muted" />
                <div className="h-3 w-full rounded bg-muted/70" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
