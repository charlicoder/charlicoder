import Link from "next/link"
import { PageHeader, StarMark } from "@/components/page-header"
import {
  Code,
  Database,
  Bot,
  Brain,
  Globe,
  Zap,
  Smartphone,
  ArrowRight,
  Star,
  Quote,
  Search,
  PenTool,
  FlaskConical,
  Rocket,
} from "lucide-react"

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

const stepIcons = [Search, PenTool, FlaskConical, Rocket]

export default function ServicesPage() {
  const services = [
    {
      icon: Code,
      title: "Full-Stack Web Development",
      description:
        "Custom web applications built with modern technologies like Python, Django, FastAPI, React, and Next.js. From concept to deployment.",
      features: [
        "Responsive web applications",
        "RESTful API development",
        "Database design & optimization",
        "Third-party integrations",
        "Performance optimization",
        "Security implementation",
      ],
      technologies: ["Python", "Django", "FastAPI", "React", "Next.js", "PostgreSQL", "Docker"],
      pricing: "Starting at $5,000",
      timeline: "4-12 weeks",
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description:
        "Cross-platform iOS and Android apps built with React Native, with polished, intuitive interfaces, secure API backends and smooth performance through to App Store and Google Play release.",
      features: [
        "iOS & Android from one codebase",
        "Intuitive, responsive UI",
        "Secure backend & API integration",
        "Push notifications & offline support",
        "App Store & Google Play releases",
        "Maintenance & feature updates",
      ],
      technologies: ["React Native", "Expo", "TypeScript", "Node.js", "FastAPI", "Meta Cloud API"],
    },
    {
      icon: Database,
      title: "Data Pipeline Development",
      description:
        "Scalable data processing systems that handle millions of records efficiently. ETL processes, real-time streaming, and data warehousing.",
      features: [
        "ETL pipeline design",
        "Real-time data processing",
        "Data warehouse architecture",
        "API integrations",
        "Monitoring & alerting",
        "Performance tuning",
      ],
      technologies: ["Python", "Apache Kafka", "PostgreSQL", "Redis", "Docker", "AWS", "Pandas"],
      pricing: "Starting at $8,000",
      timeline: "6-16 weeks",
    },
    {
      icon: Bot,
      title: "Chatbot Development",
      description:
        "Intelligent conversational AI systems for customer support, lead generation, and process automation. Natural language understanding and multi-platform deployment.",
      features: [
        "Natural language processing",
        "Multi-platform deployment",
        "Integration with existing systems",
        "Analytics & reporting",
        "Continuous learning",
        "Custom training data",
      ],
      technologies: ["Python", "OpenAI API", "Langchain", "FastAPI", "React", "WebSocket", "NLP"],
      pricing: "Starting at $6,000",
      timeline: "4-10 weeks",
    },
    {
      icon: Brain,
      title: "AI & Machine Learning Solutions",
      description:
        "Custom AI applications including predictive analytics, recommendation systems, computer vision, and automated decision-making systems.",
      features: [
        "Predictive analytics",
        "Recommendation engines",
        "Computer vision",
        "Natural language processing",
        "Model deployment & monitoring",
        "Data preprocessing",
      ],
      technologies: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "OpenAI", "FastAPI", "Docker"],
      pricing: "Starting at $10,000",
      timeline: "8-20 weeks",
    },
    {
      icon: Globe,
      title: "API Development & Integration",
      description:
        "Robust RESTful and GraphQL APIs with comprehensive documentation. Third-party service integrations and microservices architecture.",
      features: [
        "RESTful API design",
        "GraphQL implementation",
        "API documentation",
        "Rate limiting & security",
        "Microservices architecture",
        "Third-party integrations",
      ],
      technologies: ["Python", "FastAPI", "Django REST", "GraphQL", "PostgreSQL", "Redis", "Docker"],
      pricing: "Starting at $4,000",
      timeline: "3-8 weeks",
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description:
        "Optimize existing applications for better performance, scalability, and cost efficiency. Database tuning, code optimization, and infrastructure improvements.",
      features: [
        "Code performance analysis",
        "Database optimization",
        "Caching strategies",
        "Load testing",
        "Infrastructure scaling",
        "Cost optimization",
      ],
      technologies: ["Python", "PostgreSQL", "Redis", "Docker", "Kubernetes", "Monitoring Tools"],
      pricing: "Starting at $3,000",
      timeline: "2-6 weeks",
    },
  ]

  const processSteps = [
    {
      step: "1",
      title: "Discovery & Planning",
      description: "We discuss your requirements, goals, and technical constraints to create a detailed project plan.",
    },
    {
      step: "2",
      title: "Design & Architecture",
      description: "I design the system architecture and create technical specifications for your approval.",
    },
    {
      step: "3",
      title: "Development & Testing",
      description: "Agile development with regular updates, thorough testing, and quality assurance.",
    },
    {
      step: "4",
      title: "Deployment & Support",
      description: "Smooth deployment to production with documentation and ongoing support options.",
    },
  ]

  const testimonials = [
    {
      name: "Ron Dyck",
      company: "Savvie Inc.",
      rating: 5,
      text: "Rashid was a great asset to our team. When thrown some very challenging problems, I found him to be very resourceful and hard working. I would highly recommend him.",
    },
    {
      name: "Iraj Islam",
      company: "CTO and Co-Founder of NewsCred.com",
      rating: 5,
      text: "Mamun is an intelligent, hard working and driven software engineer. During his time at NewsCred he was both a Software Engineer and a SQA Engineer. He contributed to feature development of various products and also made sure quality was maintained. We are grateful for his time at NewsCred and wish him a bright future as a successful Software Engineer.",
    },
  ]

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        title="My Services"
        subtitle="Comprehensive Python development services to help you build scalable, efficient, and innovative solutions for your business needs."
        className="mb-0 md:mb-0"
      />

      {/* Services list — dark band */}
      <section className="x-section-dark relative left-1/2 w-screen -translate-x-1/2 py-20 md:py-[100px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="x-section-title mb-10 text-center">
            <span className="x-tag-plain text-white">
              <StarMark />
              My Services
            </span>
            <h2>
              Quality <span>Services</span> I Offer
            </h2>
          </div>

          <div className="space-y-5">
            {services.map((service, index) => (
              <a
                key={service.title}
                href={`#${slugify(service.title)}`}
                className="group flex flex-col gap-4 overflow-hidden rounded-2xl border-[1.5px] border-[rgba(102,102,102,0.24)] p-6 transition-colors duration-400 hover:border-[#28e98c] md:flex-row md:items-center md:justify-between md:gap-10"
              >
                <div className="flex shrink-0 items-center gap-8 md:w-[360px] md:gap-12">
                  <span className="font-heading text-xl font-bold text-[#666]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className="font-heading text-xl font-extrabold text-white transition-colors group-hover:text-[#28e98c]">
                    {service.title}
                  </h4>
                </div>
                <p className="flex-1 text-[#bbbcbc]">{service.description}</p>
                <div className="relative flex shrink-0 items-center gap-4 transition-all duration-400 md:left-[110px] md:group-hover:left-0">
                  <span className="flex size-8 items-center justify-center rounded-full border-[1.5px] border-[#28e98c] text-[#28e98c] transition-colors group-hover:bg-[#28e98c] group-hover:text-[#1c1d20]">
                    <ArrowRight className="size-4 -rotate-45" />
                  </span>
                  <span className="whitespace-nowrap text-[#28e98c] transition-opacity md:opacity-0 md:group-hover:opacity-100">
                    Read More
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Service details — pricing-card style */}
      <section className="x-section-soft relative left-1/2 w-screen -translate-x-1/2 py-20 md:py-[100px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="x-section-title mb-4 text-center">
            <span className="x-tag-plain text-foreground">
              <StarMark />
              What&apos;s Included
            </span>
            <h2>
              Service <span>Details</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={service.title}
                  id={slugify(service.title)}
                  className={`${
                    index === services.length - 1 && services.length % 2 === 1
                      ? "md:col-span-2 md:mx-auto md:w-[calc(50%-12px)] lg:w-full "
                      : ""
                  }${
                    index === services.length - 1 && services.length % 3 === 1 ? "lg:col-[2/3] " : "lg:col-span-1 "
                  }group relative mt-8 flex scroll-mt-28 flex-col rounded-2xl border-[1.5px] border-transparent bg-card dark:bg-background px-8 py-10 transition-all duration-400 hover:-translate-y-[15px] hover:border-primary hover:bg-secondary`}
                >
                  <div className="mb-5 border-b border-[#dadada] pb-5 dark:border-border">
                    {index === 0 ? (
                      <span className="absolute top-3 right-3 rounded-full bg-foreground px-2 py-1 font-heading text-sm font-semibold leading-none text-background">
                        Most Requested
                      </span>
                    ) : null}
                    <div className="mb-5 flex size-14 items-center justify-center rounded-full border-[1.5px] border-primary bg-background transition-colors group-hover:bg-primary">
                      <Icon className="size-6 text-foreground group-hover:text-[#1c1d20]" />
                    </div>
                    <h4 className="font-heading text-xl font-extrabold text-foreground">{service.title}</h4>
                    <p className="mt-3">{service.description}</p>
                  </div>

                  <ul className="space-y-2.5">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5 text-foreground">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[#1c1d20]">
                          <ArrowRight className="size-3" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-background px-3 py-1 text-xs font-medium text-muted-foreground ring-1 ring-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="min-h-7 flex-1" />
                  <Link
                    href="/contact"
                    className="flex items-center justify-center gap-2 rounded-full border border-primary py-[18px] font-heading font-semibold leading-none text-foreground transition-colors hover:bg-primary hover:text-[#1c1d20]"
                  >
                    Get Started <ArrowRight className="size-4 -rotate-45" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process — "how it works" */}
      <section className="py-20 md:py-[100px]">
        <div className="mx-auto max-w-7xl">
          <div className="x-section-title mb-4 text-center">
            <span className="x-tag">
              <StarMark />
              How It Works
            </span>
            <h2>My Development Process</h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => {
              const Icon = stepIcons[index] || Rocket
              return (
                <div key={step.step} className="group mt-8 text-center">
                  <div className="relative mx-auto flex size-[90px] items-center justify-center rounded-full border-[1.5px] border-primary bg-background transition-colors duration-400 group-hover:bg-primary">
                    <Icon className="size-8 text-foreground group-hover:text-[#1c1d20]" />
                    <span className="absolute -top-1 -right-1 flex size-7 items-center justify-center rounded-full bg-foreground font-heading text-xs font-bold text-background">
                      {step.step.padStart(2, "0")}
                    </span>
                  </div>
                  <h4 className="mt-5 mb-2.5 font-heading text-xl font-extrabold text-foreground">{step.title}</h4>
                  <p className="mx-auto max-w-xs text-pretty">{step.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="x-section-soft relative left-1/2 w-screen -translate-x-1/2 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="x-section-title mb-4 text-center">
            <span className="x-tag-plain text-foreground">
              <StarMark />
              Testimonials
            </span>
            <h2>
              What People <span>Say</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="mt-8 flex flex-col rounded-2xl border-[1.5px] border-transparent bg-card dark:bg-background p-8 transition-colors duration-400 hover:border-primary"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="size-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <Quote className="size-9 fill-primary text-primary" />
                </div>
                <p className="mb-6 flex-1 text-pretty text-foreground/80">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="border-t-[1.5px] border-border pt-5">
                  <p className="font-heading text-lg font-extrabold text-foreground">{testimonial.name}</p>
                  <p className="text-sm">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — dark band */}
      <section className="x-section-dark relative left-1/2 -mb-12 w-screen -translate-x-1/2 border-b-[1.5px] border-[#3a3a3c] py-20 md:py-24">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6">
          <h6 className="mb-5 font-heading text-lg font-semibold text-[#bbbcbc]">
            Have a project in mind?{" "}
            <Link href="/contact" className="text-[#28e98c] underline underline-offset-4">
              Let&apos;s talk!
            </Link>
          </h6>
          <h2 className="text-balance font-heading text-4xl font-extrabold md:text-6xl">
            Ready to Start Your <span className="text-[#28e98c]">Project?</span>
          </h2>
          <p className="mt-6 max-w-2xl text-pretty text-lg">
            Let&apos;s discuss your requirements and see how I can help bring your ideas to life with cutting-edge Python
            solutions.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#28e98c] px-8 py-5 font-heading font-semibold leading-none text-[#1c1d20] transition-colors hover:bg-white"
            >
              Get Free Consultation
              <ArrowRight className="size-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-[#28e98c] px-8 py-5 font-heading font-semibold leading-none text-[#28e98c] transition-colors hover:bg-[#28e98c] hover:text-[#1c1d20]"
            >
              View My Experience
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
