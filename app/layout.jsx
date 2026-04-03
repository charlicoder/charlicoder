import "./globals.css"
import Navigation from "@/components/navigation"
import { Suspense } from "react"
import { Geist } from "next/font/google"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

export const metadata = {
  title: "Charlie Coder - Python Developer & AI Solutions Expert",
  description:
    "Professional Python developer with 14+ years of experience in full-stack web applications, data pipelines, chatbots, and AI-driven solutions.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className="font-sans">
        <Suspense fallback={<div>Loading...</div>}>
          <Navigation />
          <main className="min-h-screen">{children}</main>
        </Suspense>
      </body>
    </html>
  )
}
