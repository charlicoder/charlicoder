import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { Award, Building2, CalendarDays, ExternalLink, BadgeCheck } from "lucide-react"
import { certifications } from "@/lib/certifications"

export const metadata = {
  title: "Professional Certifications",
  description: "Verified professional certifications in generative AI, LLMs, agent frameworks and cloud architecture.",
}

export default function CertificationsPage() {
  const issuers = [...new Set(certifications.map((c) => c.issuer))]
  const years = [...new Set(certifications.map((c) => c.year))].sort((a, b) => b - a)

  const stats = [
    { label: "Certifications", value: certifications.length, icon: Award },
    { label: "Issuers", value: issuers.length, icon: Building2 },
    { label: "Years active", value: `${years[years.length - 1]}–${years[0]}`, icon: CalendarDays },
  ]

  const groups = issuers.map((issuer) => ({
    issuer,
    items: certifications
      .filter((c) => c.issuer === issuer)
      .sort((a, b) => b.year - a.year),
  }))

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <PageHeader
          title="Professional Certifications"
          subtitle="Verified credentials in generative AI, LLM engineering, agent frameworks and cloud architecture."
        />

        <div className="mx-auto mb-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map(({ label, value, icon: Icon }) => (
            <Card key={label} className="border-border/60 bg-card/55 text-center backdrop-blur-md">
              <CardContent className="p-5">
                <Icon className="mx-auto mb-2 h-6 w-6 text-secondary" />
                <p className="text-2xl font-bold text-foreground">{value}</p>
                <p className="text-sm text-muted-foreground">{label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {groups.map(({ issuer, items }) => (
          <section key={issuer} className="mb-16">
            <div className="mb-6 flex items-center gap-3">
              <h2 className="text-2xl font-bold text-foreground">{issuer}</h2>
              <Badge variant="secondary">{items.length}</Badge>
              <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((cert) => (
                <Card
                  key={cert.title}
                  className="group flex flex-col border-border/60 bg-card/55 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_60px_-40px_color-mix(in_oklch,var(--primary)_28%,transparent)]"
                >
                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="relative mb-4 aspect-video overflow-hidden rounded-lg bg-muted">
                      <img
                        src={cert.image}
                        alt={`${cert.title} certificate`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <Badge className="absolute right-2 top-2 h-6 gap-1 bg-background/80 text-foreground backdrop-blur">
                        <BadgeCheck className="text-primary" />
                        {cert.year}
                      </Badge>
                    </div>
                    <h3 className="text-lg font-semibold leading-tight text-balance text-foreground">
                      {cert.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-pretty text-muted-foreground">
                      {cert.description}
                    </p>
                    <Button variant="outline" size="sm" className="mt-4 w-full bg-transparent" asChild>
                      <a
                        href={cert.verificationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Verify Certificate
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
