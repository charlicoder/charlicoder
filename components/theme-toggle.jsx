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
        "group relative size-[46px] overflow-hidden rounded-full border-[1.5px] border-border bg-transparent transition-colors duration-300 hover:border-primary hover:bg-primary",
        className
      )}
      onClick={cycle}
      aria-label={`Color theme: ${label}. Click to cycle.`}
      title={label}
    >
      <Icon className="relative z-10 size-[1.1rem] text-foreground group-hover:text-[#1c1d20]" />
    </Button>
  )
}
