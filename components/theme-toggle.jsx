"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Moon, Sun, Monitor } from "lucide-react"
import { cn } from "@/lib/utils"

export function ThemeToggle({ className }) {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const cycle = () => {
    if (theme === "light") setTheme("dark")
    else if (theme === "dark") setTheme("system")
    else setTheme("light")
  }

  const Icon = !mounted ? Monitor : theme === "dark" ? Moon : theme === "light" ? Sun : Monitor
  const label =
    !mounted ? "Theme" : theme === "system" ? `System (${resolvedTheme})` : theme === "dark" ? "Dark" : "Light"

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border/60 bg-background/40 backdrop-blur-md transition-all hover:bg-muted/80 hover:shadow-[0_0_24px_-4px_var(--color-ring)]",
        className
      )}
      onClick={cycle}
      aria-label={`Color theme: ${label}. Click to cycle.`}
      title={label}
    >
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-chart-2/15 opacity-0 transition-opacity group-hover:opacity-100" />
      <Icon className="relative z-10 size-[1.1rem] text-foreground" />
    </Button>
  )
}
