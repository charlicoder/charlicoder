import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Code, Database, Brain, Mail, Sparkles, Plug, Cloud, Smartphone } from "lucide-react"
import { StarMark } from "@/components/page-header"
import { cn } from "@/lib/utils"

function Github({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function Linkedin({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function QualityServiceCard({ service, className }) {
  const Icon = service.icon
  return (
    <div
      className={cn(
        "group flex flex-col items-center rounded-2xl border-[1.5px] border-border bg-muted p-[30px] text-center transition-all duration-400 hover:border-primary hover:bg-secondary",
        className
      )}
    >
      <div className="mx-auto mb-5 flex size-[70px] items-center justify-center rounded-full border-[1.5px] border-primary text-primary transition-colors duration-400 group-hover:bg-primary group-hover:text-[#1c1d20]">
        <Icon className="size-7" strokeWidth={1.75} />
      </div>
      <h4 className="mb-2.5 font-heading text-2xl leading-tight font-extrabold text-foreground transition-colors group-hover:text-primary">
        <Link href="/services">{service.title}</Link>
      </h4>
      <p className="text-pretty">{service.description}</p>
    </div>
  )
}

export default function HomePage() {
  const skills = [
    "Python",
    "Django",
    "FastAPI",
    "Nodejs",
    "Solidity",
    "React",
    "React Native",
    "Next.js",
    "PostgreSQL",
    "MongoDB",
    "Chroma",
    "Qdrant",
    "FAISS",
    "Redis",
    "Docker",
    "AWS",
    "Machine Learning",
    "Data Pipelines",
    "Chatbots",
    "LangGraph",
    "CrewAI",
    "AutoGen",
    "Meta Cloud API",
  ]

  const qualityServices = [
    {
      icon: Code,
      title: "Full-Stack Web Development",
      description:
        "End-to-end web applications built with Python, Django, FastAPI, React and Next.js, engineered for performance, security and long-term maintainability.",
    },
    {
      icon: Plug,
      title: "API Development & Integration",
      description:
        "Well-documented REST and GraphQL APIs, microservices and third-party integrations that connect your products, payments and business systems reliably.",
    },
    {
      icon: Brain,
      title: "Agentic AI & LLM Solutions",
      description:
        "Production-ready AI agents, RAG pipelines and intelligent chatbots built with LangGraph, CrewAI, AutoGen and vector databases such as Qdrant, Chroma and FAISS. Designed to automate real workflows while keeping people in control of key decisions.",
      featured: true,
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description:
        "Cross-platform iOS and Android apps built with React Native, featuring intuitive interfaces, secure backend integration and smooth performance from first build to store release.",
    },
    {
      icon: Database,
      title: "Data Engineering & Pipelines",
      description:
        "Scalable ETL and real-time data pipelines using Python, Kafka, Redis and PostgreSQL that turn high-volume data into dependable business insight.",
    },
    {
      icon: Cloud,
      title: "Cloud Architecture & DevOps",
      description:
        "Secure, cost-efficient AWS infrastructure with Docker, Kubernetes and CI/CD pipelines for smooth deployments and confident scaling.",
    },
  ]

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklch,var(--primary)_18%,transparent),transparent_55%)]" />
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <div className="mb-8 flex justify-center">
              <div className="relative">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-chart-2/50 via-primary/40 to-chart-1/50 opacity-80 blur-xl" />
                <img
                  src="/mamun_bal_pic.jpg"
                  alt="Charlie Coder - Professional Developer"
                  className="relative size-48 rounded-full border-4 border-border object-cover shadow-[0_0_0_1px_color-mix(in_oklch,var(--foreground)_10%,transparent)] ring-4 ring-primary/25"
                />
              </div>
            </div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/50 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-md">
              <Sparkles className="size-3.5 text-primary" />
              Python · AI Engineering · Full-Stack
            </div>
            <h1 className="font-heading text-balance bg-gradient-to-br from-foreground via-foreground to-primary bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-6xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-1 bg-clip-text text-transparent">
                Khondoker Md Mamunur Rashid
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
              Python &amp; JavaScript developer with <span className="font-semibold text-foreground">16+ years of experience</span> building
              scalable full-stack web applications, data pipelines, agentic chatbots and AI-driven automation, backed by hands-on
              expertise in the cloud, server and network infrastructure that keeps them secure and reliable in production.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="rounded-2xl bg-gradient-to-r from-primary to-chart-2 px-8 text-primary-foreground shadow-[0_18px_50px_-18px_color-mix(in_oklch,var(--primary)_55%,transparent)] transition-all hover:brightness-110 hover:shadow-[0_22px_60px_-16px_color-mix(in_oklch,var(--chart-2)_45%,transparent)]"
              >
                <Link href="/services">
                  View My Services <ArrowRight className="ml-2 size-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-2xl border-border/70 bg-card/40 backdrop-blur-md">
                <Link href="/contact">Get In Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-muted/35 px-4 py-16 backdrop-blur-sm sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Technologies &amp; Skills
          </h2>
          <div className="flex flex-wrap justify-center gap-2.5">
            {skills.map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="rounded-full border border-border/50 bg-card/60 px-4 py-2 text-sm font-medium shadow-sm backdrop-blur-md transition-transform hover:-translate-y-0.5"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 md:py-[100px] lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="x-section-title mb-2 text-center">
            <span className="x-tag">
              <StarMark />
              My Services
            </span>
            <h2>My Quality Services</h2>
          </div>
          <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Left: web + APIs */}
            <div className="contents lg:flex lg:flex-col">
              {[qualityServices[0], qualityServices[1]].map((service) => (
                <QualityServiceCard key={service.title} service={service} className="mt-[30px] flex-1 justify-center" />
              ))}
            </div>
            {/* Middle: featured AI card over mobile, staggered like the reference's tall centre card */}
            <div className="contents lg:flex lg:flex-col">
              <QualityServiceCard
                service={qualityServices[2]}
                className="mt-[30px] justify-center md:col-span-2 lg:col-span-1 lg:flex-[1.35]"
              />
              <QualityServiceCard
                service={qualityServices[3]}
                className="mt-[30px] justify-center md:col-span-2 lg:col-span-1 lg:flex-1"
              />
            </div>
            {/* Right: data + cloud */}
            <div className="contents lg:flex lg:flex-col">
              {[qualityServices[4], qualityServices[5]].map((service) => (
                <QualityServiceCard key={service.title} service={service} className="mt-[30px] flex-1 justify-center" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-muted/25 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">A practical AI workflow blueprint</div>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">From busywork to <span className="text-primary">business flow</span></h2>
            <p className="mt-4 text-pretty text-muted-foreground">A useful agent connects the right information and tools, then leaves important decisions with the people who own the work.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "A request arrives", "A customer question, booking change, or finance task enters the workflow."],
              ["02", "The agent gathers context", "Relevant details are brought together from approved business systems."],
              ["03", "A person reviews", "Sensitive choices stay visible and can require a human decision."],
              ["04", "Work moves forward", "Connected tools are updated and the right people are notified."],
            ].map(([number, title, description]) => (
              <Card key={number} className="border-border/60 bg-card/70 shadow-sm">
                <CardContent className="p-5">
                  <div className="mb-5 flex items-center justify-between"><span className="font-mono text-xs text-muted-foreground">{number}</span><span className="size-2 rounded-full bg-chart-2" /></div>
                  <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-muted-foreground">Designed around real workflows, existing systems, and clear human oversight.</p>
        </div>
      </section>

      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-primary via-chart-1 to-chart-2 opacity-95" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_0%,white_0%,transparent_55%)] opacity-15" />
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-heading text-balance text-3xl font-bold text-primary-foreground md:text-4xl">
            Ready to Build Something Amazing?
          </h2>
          <p className="mt-5 text-pretty text-xl text-primary-foreground/90">
            Let&apos;s discuss your project and see how I can help bring your ideas to life with cutting-edge technology.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" variant="secondary" className="rounded-2xl shadow-lg">
              <Link href="/contact">Start a Project</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-2xl border-primary-foreground/35 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href="/resume">View Resume</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
