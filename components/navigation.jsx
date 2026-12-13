"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ThemeToggle } from "@/components/theme-toggle"
import { Menu, X, User, Briefcase, BookOpen, Mail, FileText, Home, Award, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const navigationItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "About Me", href: "/about", icon: User },
  { name: "My Resume", href: "/resume", icon: FileText },
  { name: "My Certifications", href: "/certifications", icon: Award },
  { name: "My Services", href: "/services", icon: Briefcase },
  { name: "Blogs", href: "/blog", icon: BookOpen },
  { name: "Contact Me", href: "/contact", icon: Mail },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const isActive = (href) => pathname === href || (href !== "/" && pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-50 border-b-[1.5px] border-border/70 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <nav className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex h-[68px] items-center justify-between gap-4 sm:h-[76px] sm:gap-6">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5" onClick={() => setIsOpen(false)}>
            <span className="relative flex size-10 items-center justify-center overflow-hidden rounded-full ring-[1.5px] ring-primary">
              <img src="/brand-mark.svg" alt="" className="size-full object-cover" />
            </span>
            <span className="font-heading text-xl font-extrabold tracking-tight text-foreground sm:text-[22px]">
              charli<span className="text-primary">coder</span>
            </span>
          </Link>

          <div className="hidden items-center gap-6 xl:flex 2xl:gap-8">
            {navigationItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap py-5 text-sm font-semibold uppercase tracking-[0.5px] transition-colors duration-300 2xl:text-[15px]",
                    active ? "text-primary" : "text-foreground hover:text-primary"
                  )}
                >
                  {item.name}
                  {active ? (
                    <span className="absolute inset-x-0 bottom-3 mx-auto h-[2px] w-5 rounded-full bg-primary" />
                  ) : null}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/contact"
              className="group hidden items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-heading text-[15px] font-semibold leading-none text-primary-foreground transition-colors hover:bg-foreground hover:text-background 2xl:inline-flex"
            >
              Let&apos;s Talk
              <ArrowRight className="size-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              className="flex size-[46px] items-center justify-center rounded-full bg-foreground text-background transition-colors hover:bg-primary hover:text-primary-foreground xl:hidden"
            >
              {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {isOpen ? (
          <div className="pb-5 xl:hidden">
            <div className="overflow-hidden rounded-2xl border-t-[6px] border-primary bg-[#1c1d20] p-3 shadow-[0_4px_25px_rgba(0,0,0,0.06)]">
              {navigationItems.map((item) => {
                const Icon = item.icon
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-semibold uppercase tracking-[0.5px] transition-colors",
                      active ? "text-primary" : "text-white hover:text-primary"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className="size-[18px] text-primary" />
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
