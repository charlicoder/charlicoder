export function SiteBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base wash */}
      <div className="absolute inset-0 bg-background" />
      {/* Soft aurora blobs */}
      <div className="animate-aurora absolute -left-1/4 top-[-20%] h-[55vh] w-[55vh] rounded-full bg-[radial-gradient(circle_at_center,var(--glow-a),transparent_65%)] opacity-70 blur-3xl dark:opacity-50" />
      <div className="animate-aurora-reverse absolute -right-1/4 top-[10%] h-[50vh] w-[50vh] rounded-full bg-[radial-gradient(circle_at_center,var(--glow-b),transparent_65%)] opacity-60 blur-3xl [animation-delay:-8s] dark:opacity-45" />
      <div className="animate-aurora absolute bottom-[-15%] left-1/3 h-[45vh] w-[45vh] rounded-full bg-[radial-gradient(circle_at_center,var(--glow-c),transparent_65%)] opacity-55 blur-3xl [animation-delay:-14s] dark:opacity-40" />
      {/* Grid + noise */}
      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.22]"
        style={{
          backgroundImage: `
            linear-gradient(to right, color-mix(in oklch, var(--foreground) 6%, transparent) 1px, transparent 1px),
            linear-gradient(to bottom, color-mix(in oklch, var(--foreground) 6%, transparent) 1px, transparent 1px)
          `,
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 50% 0%, black 0%, transparent 72%)",
        }}
      />
      <div className="animate-shimmer absolute inset-0 opacity-30 dark:opacity-20" />
    </div>
  )
}
