import "./globals.css"
import { GoogleTagManager } from "@next/third-parties/google"
import Navigation from "@/components/navigation"
import { SiteBackground } from "@/components/site-background"
import { SiteFooter } from "@/components/site-footer"
import { ThemeProvider } from "@/components/theme-provider"
import { Suspense } from "react"
import { Inter, Manrope, JetBrains_Mono } from "next/font/google"
import { cn } from "@/lib/utils"

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const heading = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading-face",
  display: "swap",
})

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata = {
  title: "Charlie Coder - Senior Full-Stack & Agentic AI Engineer",
  description:
    "Professional Python developer with 16+ years of experience in full-stack web applications, data pipelines, chatbots, and AI-driven solutions.",
  icons: { icon: "/brand-mark.svg", shortcut: "/brand-mark.svg" },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={cn(sans.variable, heading.variable, mono.variable)} data-scroll-behavior="smooth" suppressHydrationWarning>
      {process.env.NODE_ENV === "production" && <GoogleTagManager gtmId="GTM-MR3FLPW4" />}
      <body className="flex min-h-dvh flex-col font-sans antialiased" suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SiteBackground />
          <Suspense fallback={<div className="h-16 w-full animate-pulse bg-muted/30" />}>
            <Navigation />
          </Suspense>
          <main className="relative z-10 flex-1">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  )
}
