import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function StarMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("x-star", className)} fill="currentColor">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  )
}

function Breadcrumb({ title, center }) {
  return (
    <ul className={cn("flex items-center gap-2 text-base", center && "justify-center")}>
      <li>
        <Link href="/" className="text-[#868283] transition-colors hover:text-primary">
          Home
        </Link>
      </li>
      <li aria-hidden>
        <ChevronRight className="size-4 text-foreground" />
      </li>
      <li className="text-foreground" aria-current="page">
        {title}
      </li>
    </ul>
  )
}

export function PageHeader({ title, subtitle, className, align = "center", crumb }) {
  const isLeft = align === "left"

  if (isLeft) {
    return (
      <div className={cn("mb-12 md:mb-16 text-left", className)}>
        <span className="x-tag mb-4">
          <StarMark />
          {crumb || title}
        </span>
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-balance text-foreground md:text-5xl">
          {title}
        </h1>
        {subtitle ? <p className="mt-4 max-w-3xl text-pretty text-lg text-muted-foreground">{subtitle}</p> : null}
      </div>
    )
  }

  return (
    <div
      className={cn(
        "x-breadcrumb relative left-1/2 -mt-12 mb-14 w-screen -translate-x-1/2 md:mb-20",
        className
      )}
    >
      <StarMark className="absolute right-[18%] top-[30%] hidden size-7 animate-pulse md:block" />
      <div className="mx-auto max-w-5xl px-4 pt-20 pb-16 text-center sm:px-6 md:pt-28 md:pb-20">
        <h1 className="font-heading text-[42px] leading-[1.1] font-extrabold text-balance text-foreground md:text-[64px] md:leading-[80px]">
          {title}
        </h1>
        <div className="mt-4">
          <Breadcrumb title={crumb || title} center />
        </div>
        {subtitle ? (
          <p className="mx-auto mt-6 max-w-3xl text-pretty text-lg text-muted-foreground">{subtitle}</p>
        ) : null}
      </div>
    </div>
  )
}
