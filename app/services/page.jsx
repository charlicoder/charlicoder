import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/page-header"
import {
  Code,
  Database,
  Bot,
  Brain,
  Globe,
  Zap,
  Users,
  CheckCircle,
  ArrowRight,
  Star,
} from "lucide-react"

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
      <div className="mx-auto max-w-7xl">
        <PageHeader
          title="My Services"
          subtitle="Comprehensive Python development services to help you build scalable, efficient, and innovative solutions for your business needs."
        />

        {/* Services Grid */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card
                  key={index}
                  className="border-border/60 bg-card/55 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_60px_-40px_color-mix(in_oklch,var(--primary)_28%,transparent)]"
                >
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="rounded-xl bg-gradient-to-br from-primary/15 via-chart-2/10 to-transparent p-3 ring-1 ring-border/60">
                        <Icon className="size-8 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">

                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-3">Key Features:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 shrink-0 text-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-3">Technologies:</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button asChild className="w-full">
                      <Link href="/contact">
                        Get Started <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Process */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">My Development Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <Card
                key={index}
                className="border-border/60 bg-card/55 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_60px_-40px_color-mix(in_oklch,var(--primary)_28%,transparent)]"
              >
                <CardContent className="p-6">
                  <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-chart-2 text-lg font-bold text-primary-foreground shadow-lg">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm text-pretty">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Testimonials</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="border-border/60 bg-card/55 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_60px_-40px_color-mix(in_oklch,var(--primary)_28%,transparent)]"
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="size-4 fill-primary/25 text-primary" />
                    ))}
                  </div>
                  <p className="mb-4 text-pretty italic text-muted-foreground">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="mx-auto max-w-4xl overflow-hidden border-border/40 bg-gradient-to-br from-primary via-chart-1 to-chart-2 text-primary-foreground shadow-[0_28px_80px_-40px_color-mix(in_oklch,var(--primary)_45%,transparent)]">
            <CardContent className="p-12">
              <Users className="h-16 w-16 mx-auto mb-6 opacity-90" />
              <h2 className="text-3xl font-bold mb-6 text-balance">Ready to Start Your Project?</h2>
              <p className="text-xl mb-8 opacity-90 text-pretty">
                Let&apos;s discuss your requirements and see how I can help bring your ideas to life with cutting-edge Python
                solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/contact">Get Free Consultation</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                >
                  <Link href="/resume">View My Experience</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
