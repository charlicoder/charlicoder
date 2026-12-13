import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PageHeader, StarMark } from "@/components/page-header";
import { certifications } from "@/lib/certifications";
import {
    Calendar,
    MapPin,
    Award,
    Users,
    Code2,
    Database,
    Zap,
    ExternalLink,
    Brain,
    Smartphone,
    Server,
    ArrowRight,
} from "lucide-react";

export default function AboutPage() {
    const coreExpertise = [
        { icon: Code2, title: "Full-Stack Engineering", detail: "Python, Django, FastAPI, Node.js, React, Next.js" },
        { icon: Smartphone, title: "Mobile Applications", detail: "Cross-platform iOS & Android apps with React Native" },
        { icon: Brain, title: "AI Engineering", detail: "LLM agents, RAG chatbots, semantic search, evaluation" },
        { icon: Database, title: "Data Engineering", detail: "ETL automation and analytics at scale" },
        { icon: Server, title: "Cloud, DevOps & Networks", detail: "AWS, Docker, Kubernetes, CI/CD, server administration" },
    ];

    const story = [
        "My career began in network engineering and systems administration, where I managed web, VoIP and database servers, secured network infrastructure and supported on-site and remote teams. That foundation still shapes how I build software today: with a clear understanding of the environments it runs in and an uncompromising focus on security, reliability and performance.",
        "On the backend, I specialize in Python (Django, Django REST Framework, FastAPI and Celery) and Node.js, architecting microservices, RESTful APIs and event-driven systems that scale with the business. On the frontend, I craft responsive, user-centered experiences with React, Next.js and React Native, from customer-facing web platforms to mobile apps published on the App Store and Google Play.",
        "Today my focus is AI engineering: LLM-powered agents, retrieval-augmented chatbots, semantic search and intelligent workflow automation built with LangChain, LangGraph, AutoGen, Hugging Face and modern vector databases. I treat AI as engineering rather than experimentation, pairing test-driven development with rigorous evaluation, monitoring and debugging so every agent is accurate, consistent and ready for production. This work is underpinned by solid data engineering experience in ETL automation and analytics with PostgreSQL, MongoDB, Snowflake and Pandas.",
        "I deploy with Docker, Kubernetes, AWS and CI/CD pipelines, and use AI-assisted development tools such as Claude, Cursor and Antigravity to deliver faster without compromising quality. Most recently, I built the UshSpa mobile app, the ushwellness.com voucher platform and a suite of internal finance, customer-service and booking tools. Whether working independently or within cross-functional teams, my goal is always the same: secure, scalable and maintainable solutions that create measurable value.",
    ];

    const timeline = [
        {
            year: "Recent Project Work",
            title: "Mobile, Web & Internal Business Applications",
            company: "Ushwellness",
            description:
                "Developed UshSpa in React Native and published it for Android and Apple users; built ushwellness.com for spa service vouchers; and created internal React/Next.js applications for finance, customer service, and appointment booking. The platform uses AWS EC2, SQS, RDS, ElastiCache, EventBridge, S3, Lambda, Nginx, and Kong API Gateway.",
            technologies: ["React Native", "React", "Next.js", "AWS", "Kong API Gateway"],
        },
        {
            year: "July 2025 - Continue",
            title: "Senior Full Stack Developer",
            company: "Vraxa (Full time)",
            description:
                "Developing a rental application similar to Airbnb, tailored for the Gulf region, incorporating innovative features to enhance user experience and compliance.",
            technologies: [
                "Next.js",
                "FastAPI",
                "AWS (SQS, SNS, API Gateway, RDS)",
                "Docker",
            ],
        },
        {
            year: "Aug 2024 - Apr 2025",
            title: "Full Stack Python Developer",
            company: "Cloud Custom Solutions, Arizona (Remote, Part time)",
            description:
                "Modernized a mission-critical legacy system and boosted system scalability by replacing Google Tasks with a Celery + Redis architecture. Designed and implemented an Agentic AI-powered chatbot and am currently leading the development of AI-driven marketing automation tools.",
            technologies: [
                "Python",
                "Django",
                "Celery",
                "Redis",
                "LangChain",
                "LangGraph",
                "ChromaDB",
                "AWS SQS",
                "Twilio",
                "n8n",
            ],
        },
        {
            year: "Apr 2024 - Aug 2024",
            title: "Senior Software Engineer",
            company: "Savvie International Corp, Canada (Remote, Contract)",
            description:
                "Optimized and automated ETL pipelines, engineered a high-performance vector-based semantic search system, developed robust machine learning models for product classification, and designed scalable, cloud-native architectures on AWS.",
            technologies: [
                "Snowflake Snowpark",
                "AWS Batch",
                "S3",
                "ECS",
                "CloudFormation",
                "FastAPI",
                "Pinecone",
                "Sentence-Transformers",
                "TensorFlow",
                "Keras",
                "Scikit-learn",
                "NumPy",
                "Pandas",
                "Celery",
                "Redis",
            ],
        },
        {
            year: "Apr 2023 - Mar 2024",
            title: "Senior Software Engineer",
            company: "W3Engineers Ltd, Dhaka",
            description:
                "Designed and optimized large-scale ETL pipelines, led full-cycle development of Django-based applications, modernized complex legacy codebases, engineered resilient cloud-native architectures, and developed a machine learning–powered cost prediction system.",
            technologies: [
                "Python",
                "NumPy",
                "Pandas",
                "PyArrow",
                "PySpark",
                "Django REST Framework",
                "Celery",
                "Redis",
                "Kubernetes",
                "Docker",
                "AWS",
                "Scikit-learn",
                "LangChain",
            ],
        },
        {
            year: "Apr 2022 - Dec 2022",
            title: "Senior Software Engineer (Lead) & DevOps",
            company: "EkkBaz, Dhaka",
            description:
                "Contributed as a core developer to a B2B marketplace startup, led the migration of legacy APIs, designed and implemented robust RESTful APIs, and optimized data architecture using both SQL and NoSQL databases.",
            technologies: [
                "Python",
                "Django (DRF)",
                "React",
                "RabbitMQ",
                "AWS (API Gateway, RDS, EC2, ELB, S3)",
                "Node.js",
            ],
        },
        {
            year: "Jan 2019 - Feb 2021",
            title: "Full Stack Web Developer",
            company: "Cloud Custom Solutions, Arizona (Remote, Full Time)",
            description:
                "Collaborated on designing and delivering innovative, scalable web applications including a B2B procurement system, a matchmaking platform, an MLM marketing application, and a mission-critical geospatial intelligence platform for the US Army.",
            technologies: [
                "Python",
                "Django",
                "React",
                "Elasticsearch",
                "PostgreSQL",
                "Redis",
                "Celery",
                "Twilio",
                "AWS Cloud Infrastructure",
                "PostGIS",
            ],
        },
        {
            year: "May 2014 - Sep 2017",
            title: "Full Stack Web Developer",
            company:
                "Scom.ca (Paul Kudla), Ontario, Canada (Remote, Full Time)",
            description:
                "Delivered multiple custom business solutions for high-profile clients including Premier Elevator and Volvo Trucks. Designed and implemented a stock and supply management system and a real-time digital meter interface.",
            technologies: [
                "Python",
                "Django",
                "PostgreSQL",
                "Bootstrap",
                "jQuery",
                "Angular",
                "Elasticsearch",
            ],
        },
        {
            year: "Sep 2013 - Apr 2014",
            title: "Python Django Developer",
            company: "Supreme Supports Pty Ltd, Dhaka",
            description:
                "Developed complex features, implemented automated testing, and played a key role in resolving critical geospatial issues for a mission-critical, location-based application for the US Army using PostGIS.",
            technologies: ["Python", "Django", "PostGIS"],
        },
        {
            year: "Apr 2013 - Aug 2013",
            title: "Software Engineer",
            company: "PubliSeek, Dubai (Remote, Full Time)",
            description:
                "Developed a robust and scalable web application, designed and implemented custom features, integrated third-party services and APIs, and applied best practices to ensure application security, performance, and scalability.",
            technologies: ["Django"],
        },
        {
            year: "Jan 2012 - Mar 2013",
            title: "Software Engineer",
            company: "NewsCred Inc, Dhaka",
            description:
                "Developed and enhanced CMS and control panel systems, championed the adoption of Behavior Driven Development (BDD), and effectively utilized tools such as Selenium, Lettuce, and Cucumber.",
            technologies: [
                "Python",
                "Django",
                "PostgreSQL",
                "Selenium",
                "Lettuce",
                "Cucumber",
            ],
        },
        {
            year: "Sep 2011 - Dec 2011",
            title: "Web Developer",
            company: "Kazi IT Center Ltd, Dhaka",
            description:
                "Contributed to the development and maintenance of client websites, providing effective troubleshooting and issue resolution across web applications.",
            technologies: ["Python", "Django", "Bootstrap", "PostgreSQL"],
        },
        {
            year: "May 2008 - Jun 2009",
            title: "Assistant Network Engineer",
            company: "Onecall Solutions Limited, Dhaka",
            description:
                "Provided timely and effective technical support and troubleshooting to network users, delivered procedural guidance and training, and maintained strict confidentiality and security of sensitive information and network data.",
            technologies: [],
        },
    ];

    const achievements = [
        {
            icon: Award,
            title: "20+ Projects Delivered",
            description:
                "Successfully completed over 20 projects ranging from small web apps to enterprise-scale systems",
        },
        {
            icon: Users,
            title: "Team Leadership",
            description:
                "Led and mentored teams of 5-15 developers across multiple projects and organizations",
        },
        {
            icon: Code2,
            title: "Open Source Contributor",
            description:
                "Active contributor to Python ecosystem with several popular libraries and tools",
        },
        {
            icon: Zap,
            title: "Performance Optimization",
            description:
                "Specialized in optimizing applications for high performance and scalability",
        },
    ];

    const recentProjects = [
        {
            index: "01",
            type: "MOBILE PRODUCT",
            title: "UshSpa",
            description: "A spa services app developed with React Native and published for both Apple and Android users.",
            stack: ["React Native", "App Store", "Google Play"],
            icon: Code2,
        },
        {
            index: "02",
            type: "VOUCHER COMMERCE",
            title: "ushwellness.com",
            description: "A customer-facing website for discovering and purchasing spa service vouchers.",
            stack: ["React", "Next.js", "Web"],
            icon: ExternalLink,
        },
        {
            index: "03",
            type: "BUSINESS OPERATIONS",
            title: "Internal applications",
            description: "Web tools for finance, customer service, and appointment booking, connected to the company’s cloud platform.",
            stack: ["React", "Next.js", "AWS", "Nginx", "Kong API Gateway"],
            icon: Database,
        },
    ];

    const expertise = [
        {
            category: "Backend Development",
            skills: [
                "Python",
                "Django",
                "FastAPI",
                "Flask",
                "Node.js",
                "RESTful APIs",
                "GraphQL",
            ],
        },
        {
            category: "Frontend Development",
            skills: [
                "React",
                "Next.js",
                "TypeScript",
                "HTML5",
                "CSS3",
                "Tailwind CSS",
            ],
        },
        {
            category: "Data & AI",
            skills: [
                "Machine Learning",
                "TensorFlow",
                "PyTorch",
                "Data Pipelines",
                "ETL",
                "Pandas",
                "Snowflake",
            ],
        },
        {
            category: "Databases",
            skills: [
                "PostgreSQL",
                "MongoDB",
                "Redis",
                "MySQL",
                "Elasticsearch",
                "FIASS",
                "Chroma",
                "Qdrant",
            ],
        },
        {
            category: "DevOps & Cloud",
            skills: [
                "Docker",
                "Kubernetes",
                "AWS",
                "CI/CD",
                "Terraform",
                "Monitoring",
            ],
        },
        {
            category: "Chatbots & AI Agnets",
            skills: [
                "Conversational AI",
                "OpenAI API",
                "Langchain",
                "LangGraph",
                "CrewAI",
                "Autogen",
                "Claude",
                "Codex",
                "Muse",
                "Antigravity",
            ],
        },
    ];

    return (
        <div className="about-page min-h-screen px-4 py-12 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <PageHeader
                    className="about-page-header"
                    title="About Me"
                    subtitle="Python & JavaScript developer with 16+ years of experience building web and mobile products, AI agents, data pipelines and cloud platforms. Based in Doha and available for company and project work."
                />

                <div className="mb-10 -mt-4 text-center">
                    <a
                        href="#professional-certifications"
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                    >
                        <Award className="h-4 w-4" />
                        View Professional Certifications
                    </a>
                </div>

                <section className="about-recent mb-20">
                    <div className="about-section-heading">
                        <div>
                            <p className="about-kicker">RECENT PRODUCT WORK · USHWELLNESS</p>
                            <h2>Three connected experiences.<br /><span>One better customer journey.</span></h2>
                        </div>
                        <p>I developed products for customers and the teams supporting them, from mobile spa discovery to internal business workflows.</p>
                    </div>
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                        {recentProjects.map((project) => {
                            const Icon = project.icon;
                            return (
                                <Card key={project.index} className="about-project-card border-border/60 bg-card/70 backdrop-blur-md">
                                    <CardContent className="p-6">
                                        <div className="mb-7 flex items-center justify-between">
                                            <span className="font-mono text-xs text-muted-foreground">{project.index} / 03</span>
                                            <span className="about-project-icon"><Icon className="h-5 w-5" /></span>
                                        </div>
                                        <p className="about-kicker">{project.type}</p>
                                        <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">{project.title}</h3>
                                        <p className="mt-3 min-h-14 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                                        <div className="mt-5 flex flex-wrap gap-2">
                                            {project.stack.map((item) => <Badge key={item} variant="secondary" className="rounded-full px-3 py-1 text-[11px]">{item}</Badge>)}
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                    <div className="about-platform-note mt-5 rounded-2xl border border-border/60 bg-muted/35 px-5 py-4">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-primary">PLATFORM TOOLKIT</span>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">AWS EC2 · SQS · RDS · ElastiCache · EventBridge · S3 · Lambda · Nginx · Kong API Gateway</p>
                    </div>
                </section>

                {/* About Me & My Journey */}
                <section className="mb-24">
                    <div className="-mx-2 overflow-hidden rounded-3xl border-[1.5px] border-border bg-muted sm:mx-0">
                        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                            {/* Left: heading, lead and core expertise */}
                            <div className="border-b-[1.5px] border-border p-6 sm:p-8 md:p-12 lg:border-r-[1.5px] lg:border-b-0">
                                <span className="x-tag">
                                    <StarMark />
                                    About Me
                                </span>
                                <h2 className="mt-5 font-heading text-[30px] leading-[1.15] font-extrabold text-foreground sm:text-[34px] md:text-[44px]">
                                    Building intelligent software for <span className="text-primary">16+ years</span>
                                </h2>
                                <p className="mt-6 font-heading text-xl leading-relaxed font-semibold text-foreground/90 md:text-[22px]">
                                    I design and deliver production-grade software that solves real business problems, combining
                                    full-stack engineering with deep expertise in AI, data and infrastructure.
                                </p>

                                <ul className="mt-8 space-y-3">
                                    {coreExpertise.map(({ icon: Icon, title, detail }) => (
                                        <li
                                            key={title}
                                            className="group flex items-center gap-4 rounded-2xl border-[1.5px] border-transparent bg-background p-4 transition-colors duration-400 hover:border-primary hover:bg-secondary"
                                        >
                                            <span className="flex size-12 shrink-0 items-center justify-center rounded-full border-[1.5px] border-primary text-primary transition-colors duration-400 group-hover:bg-primary group-hover:text-[#1c1d20]">
                                                <Icon className="size-5" />
                                            </span>
                                            <span>
                                                <span className="block font-heading text-base font-extrabold text-foreground">{title}</span>
                                                <span className="block text-sm text-muted-foreground">{detail}</span>
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-8 flex flex-wrap gap-3">
                                    <Link
                                        href="/contact"
                                        className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-heading font-semibold leading-none text-[#1c1d20] transition-colors hover:bg-foreground hover:text-background"
                                    >
                                        Let&apos;s Talk
                                        <ArrowRight className="size-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
                                    </Link>
                                    <Link
                                        href="/resume"
                                        className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-primary px-7 py-4 font-heading font-semibold leading-none text-foreground transition-colors hover:bg-primary hover:text-[#1c1d20]"
                                    >
                                        View Resume
                                    </Link>
                                </div>
                            </div>

                            {/* Right: story */}
                            <div className="p-6 sm:p-8 md:p-12">
                                <h3 className="mb-6 flex items-center gap-3 font-heading text-2xl font-extrabold text-foreground">
                                    <span className="h-[2px] w-10 rounded-full bg-primary" />
                                    My Journey
                                </h3>
                                <div className="about-story space-y-6">
                                    {story.map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Timeline */}
                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
                        Professional Timeline
                    </h2>
                    <div className="space-y-8">
                        {timeline.map((item, index) => (
                            <Card
                                key={index}
                                className="mx-auto max-w-4xl border-border/60 bg-card/55 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_60px_-40px_color-mix(in_oklch,var(--primary)_28%,transparent)]"
                            >
                                <CardContent className="p-8">
                                    <div className="flex flex-col md:flex-row md:items-start gap-6">
                                        <div className="md:w-1/4">
                                            <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                                                <Calendar className="h-4 w-4" />
                                                {item.year}
                                            </div>
                                            <div className="flex items-center gap-2 text-muted-foreground text-sm">
                                                <MapPin className="h-4 w-4" />
                                                {item.company}
                                            </div>
                                        </div>
                                        <div className="md:w-3/4">
                                            <h3 className="text-xl font-semibold text-foreground mb-3">
                                                {item.title}
                                            </h3>
                                            <p className="text-muted-foreground mb-4 leading-relaxed">
                                                {item.description}
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {item.technologies.map(
                                                    (tech) => (
                                                        <Badge
                                                            key={tech}
                                                            variant="secondary"
                                                            className="text-xs"
                                                        >
                                                            {tech}
                                                        </Badge>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Professional Certifications */}
                <section id="professional-certifications" className="mb-20 scroll-mt-24">
                    <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
                        <a
                            href="#professional-certifications"
                            className="hover:text-primary transition-colors"
                        >
                            Professional Certifications
                        </a>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {certifications.map((cert, index) => (
                            <Card
                                key={index}
                                className="group border-border/60 bg-card/55 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_60px_-40px_color-mix(in_oklch,var(--primary)_28%,transparent)]"
                            >
                                <CardContent className="p-6">
                                    <div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
                                        <img
                                            src={
                                                cert.image || "/placeholder.svg"
                                            }
                                            alt={`${cert.title} Certificate`}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <h3 className="text-lg font-semibold text-foreground text-balance leading-tight">
                                            {cert.title}
                                        </h3>
                                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                                            <span className="font-medium">
                                                {cert.issuer}
                                            </span>
                                            <Badge variant="secondary">
                                                {cert.year}
                                            </Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground text-pretty">
                                            {cert.description}
                                        </p>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="w-full group-hover:bg-primary group-hover:text-secondary-foreground transition-colors bg-transparent"
                                            asChild
                                        >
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
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Key Achievements */}
                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
                        Key Achievements
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {achievements.map((achievement, index) => {
                            const Icon = achievement.icon;
                            return (
                                <Card
                                    key={index}
                                    className="border-border/60 bg-card/55 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_60px_-40px_color-mix(in_oklch,var(--primary)_28%,transparent)]"
                                >
                                    <CardContent className="p-6">
                                        <Icon className="h-12 w-12 text-primary mx-auto mb-4" />
                                        <h3 className="text-lg font-semibold text-foreground mb-3">
                                            {achievement.title}
                                        </h3>
                                        <p className="text-muted-foreground text-sm text-pretty">
                                            {achievement.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </section>

                {/* Technical Expertise */}
                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
                        Technical Expertise
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {expertise.map((area, index) => (
                            <Card
                                key={index}
                                className="border-border/60 bg-card/55 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_60px_-40px_color-mix(in_oklch,var(--primary)_28%,transparent)]"
                            >
                                <CardHeader>
                                    <CardTitle className="text-lg text-primary">
                                        {area.category}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex flex-wrap gap-2">
                                        {area.skills.map((skill) => (
                                            <Badge
                                                key={skill}
                                                variant="outline"
                                                className="text-xs"
                                            >
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Personal Touch */}
                <section>
                    <Card className="mx-auto max-w-4xl border-border/60 bg-muted/50 backdrop-blur-md">
                        <CardContent className="p-8 text-center">
                            <h2 className="text-2xl font-bold text-foreground mb-4">
                                Beyond Code
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                When I&apos;m not coding, you&apos;ll find me exploring
                                the latest developments in AI and machine
                                learning, contributing to open-source projects,
                                or sharing knowledge through technical writing
                                and mentoring. I believe in continuous learning
                                and staying curious about emerging technologies
                                that can solve real-world problems.
                            </p>
                        </CardContent>
                    </Card>
                </section>
            </div>
        </div>
    );
}
