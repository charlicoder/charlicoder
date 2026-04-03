import { cn } from "@/lib/utils"

export function PageHeader({ title, subtitle, className, align = "center" }) {
  const isLeft = align === "left"
  return (
    <div className={cn("mb-12 md:mb-16", isLeft ? "text-left" : "text-center", className)}>
      <div className={cn("mb-5 flex", isLeft ? "justify-start" : "justify-center")}>
        <span className="h-1 w-20 rounded-full bg-gradient-to-r from-[var(--accent-start)] via-primary to-[var(--accent-end)] shadow-[0_0_28px_color-mix(in_oklch,var(--primary)_55%,transparent)]" />
      </div>
      <h1 className="font-heading text-4xl font-bold tracking-tight text-balance text-foreground md:text-5xl">
        {title}
      </h1>
      {subtitle ? (
        <p
          className={cn(
            "mt-4 max-w-3xl text-pretty text-lg text-muted-foreground md:text-xl",
            isLeft ? "" : "mx-auto"
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}
