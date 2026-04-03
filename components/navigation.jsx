"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Menu, X, Sparkles, User, Briefcase, BookOpen, Mail, FileText, Home } from "lucide-react"
import { cn } from "@/lib/utils"

const navigationItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "About Me", href: "/about", icon: User },
  { name: "My Resume", href: "/resume", icon: FileText },
  { name: "My Services", href: "/services", icon: Briefcase },
  { name: "Blogs", href: "/blog", icon: BookOpen },
  { name: "Contact Me", href: "/contact", icon: Mail },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/55 backdrop-blur-xl supports-[backdrop-filter]:bg-background/40">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-2.5 transition-transform active:scale-[0.99]"
          >
            <span className="relative flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 via-chart-2/15 to-chart-1/20 ring-1 ring-border/60 shadow-[0_0_28px_-8px_color-mix(in_oklch,var(--primary)_45%,transparent)] transition-all group-hover:shadow-[0_0_36px_-6px_color-mix(in_oklch,var(--chart-2)_50%,transparent)]">
              <Sparkles className="size-5 text-primary" aria-hidden />
            </span>
            <span className="bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-xl font-bold tracking-tight text-transparent">
              Charlie Coder
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navigationItems.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "relative rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {active ? (
                    <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/12 via-chart-2/10 to-transparent ring-1 ring-border/50" />
                  ) : null}
                  <span className="relative">{item.name}</span>
                  {active ? (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[var(--accent-start)] via-primary to-[var(--accent-end)]" />
                  ) : null}
                </Link>
              )
            })}
            <div className="ml-2 pl-2 border-l border-border/60">
              <ThemeToggle />
            </div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
              {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </Button>
          </div>
        </div>

        {isOpen ? (
          <div className="border-t border-border/60 pb-4 md:hidden">
            <div className="mt-3 space-y-1 rounded-2xl border border-border/60 bg-card/60 p-2 backdrop-blur-md">
              {navigationItems.map((item) => {
                const Icon = item.icon
                const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-gradient-to-r from-primary/15 to-transparent text-foreground ring-1 ring-border/50"
                        : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className="size-5 text-primary" />
                    {item.name}
                  </Link>
                )
              })}
            </div>
          </div>
        ) : null}
      </nav>
    </header>
  )
}
