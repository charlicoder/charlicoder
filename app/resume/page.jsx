import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/page-header";
import {
    Download,
    Mail,
    Phone,
    MapPin,
    Globe,
    Calendar,
    Award,
    GraduationCap,
    Briefcase,
    Code,
    Star,
} from "lucide-react";

function Github({ className }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
    )
}

function Linkedin({ className }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
    )
}
import Link from "next/link";

export default function ResumePage() {
    const personalInfo = {
        name: "K Md Mamunur Rashid",
        title: "Senior Python Developer & Agentic AI Developer",
        email: "contact@charlicoder.com",
        phone: "+97451235119",
        location: "Doha, Qatar",
        website: "charlicoder.com",
        github: "github.com/charlicoder",
        linkedin: "linkedin.com/in/charlicoder",
    };

    const summary =
        "Software engineer with 16+ years of experience building web applications, mobile products, cloud systems, and AI-driven solutions. Developed UshSpa in React Native and published it for Apple and Android, built ushwellness.com for spa service vouchers, and delivered internal React and Next.js tools for finance, customer service, and appointment booking. Experienced with AWS infrastructure and continuing to deepen my agentic AI knowledge with Claude, Codex, Muse, and Antigravity.";

    const experience = [
        {
            title: "Mobile & Full Stack Developer",
            company: "Ushwellness",
            location: "Project work",
            period: "Recent Project Work",
            achievements: [
                "Developed UshSpa, a cross-platform spa services mobile app in React Native, and published it on the Apple App Store and Google Play.",
                "Integrated the app with secure backend APIs for service discovery, bookings and customer accounts.",
                "Built ushwellness.com for online spa voucher purchases and internal React/Next.js tools for finance, customer service and appointment booking.",
            ],
            technologies: [
                "React Native",
                "iOS",
                "Android",
                "React",
                "Next.js",
                "AWS",
                "Kong API Gateway",
            ],
        },
        {
            title: "Senior Full Stack Developer",
            company: "Vraxa",
            location: "Full time",
            period: "July 2025 - Continue",
            achievements: [
                "Developing a rental application similar to Airbnb, tailored for the Gulf region.",
                "Incorporating innovative features to enhance user experience and compliance.",
                "Utilizing a modern tech stack for scalable and efficient deployment.",
            ],
            technologies: [
                "Next.js",
                "FastAPI",
                "AWS SQS",
                "AWS SNS",
                "API Gateway",
                "AWS RDS",
                "Docker",
            ],
        },
        {
            title: "Full Stack Python Developer",
            company: "Cloud Custom Solutions",
            location: "Arizona (Remote, Part time)",
            period: "Aug 2024 - Apr 2025",
            achievements: [
                "Modernized a legacy system from Python 3.6/Django 2 to Python 3.12/Django 5.1, enhancing security and performance.",
                "Boosted system scalability by replacing Google Tasks with a Celery + Redis architecture for robust asynchronous processing.",
                "Designed and implemented an Agentic AI-powered RAG chatbot using LangChain, LangGraph, and ChromaDB.",
                "Led development of AI-driven marketing automation tools by orchestrating LangChain, LangGraph, and n8n.",
            ],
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
            title: "Senior Software Engineer",
            company: "Savvie International Corp",
            location: "Canada (Remote, Contract)",
            period: "Apr 2024 - Aug 2024",
            achievements: [
                "Optimized and automated ETL pipelines using Snowflake Snowpark and AWS, significantly improving data processing speed.",
                "Engineered a high-performance vector-based semantic search system using FastAPI and Pinecone, dramatically improving product discovery.",
                "Developed robust machine learning models for product classification with high accuracy using TensorFlow and Keras.",
                "Designed and deployed scalable, cloud-native architectures on AWS, ensuring high availability for real-time workloads.",
            ],
            technologies: [
                "Snowflake Snowpark",
                "AWS",
                "ECS",
                "FastAPI",
                "Pinecone",
                "Sentence-Transformers",
                "TensorFlow",
                "Keras",
                "Scikit-learn",
                "Celery",
                "Redis",
            ],
        },
        {
            title: "Senior Software Engineer",
            company: "W3Engineers Ltd",
            location: "Dhaka",
            period: "Apr 2023 - Mar 2024",
            achievements: [
                "Designed and optimized large-scale ETL pipelines using Python and PySpark for fast, reliable data ingestion.",
                "Led full-cycle development of Django applications, building high-performance APIs with Django REST Framework.",
                "Engineered resilient cloud-native architectures using Kubernetes and Docker, delivering seamless CI/CD pipelines.",
                "Developed a machine learning-powered cost prediction system to provide accurate forecasting and business insights.",
            ],
            technologies: [
                "Python",
                "PySpark",
                "Pandas",
                "Django",
                "DRF",
                "Celery",
                "Redis",
                "Kubernetes",
                "Docker",
                "AWS",
                "LangChain",
            ],
        },
        {
            title: "Senior Software Engineer (Lead) & DevOps",
            company: "EkkBaz",
            location: "Dhaka",
            period: "Apr 2022 - Dec 2022",
            achievements: [
                "Contributed as a core developer to a B2B marketplace startup, streamlining inventory management and digital financing.",
                "Led the migration of legacy APIs to a modern Python/Django REST framework, improving system scalability and performance.",
                "Designed and implemented robust RESTful APIs to ensure seamless integration between frontend and backend systems.",
                "Optimized data architecture by integrating both SQL (AWS RDS) and NoSQL databases for high-volume data handling.",
            ],
            technologies: [
                "Python",
                "Django (DRF)",
                "React",
                "RabbitMQ",
                "AWS",
                "API Gateway",
                "RDS",
                "EC2",
                "Node.js",
            ],
        },
        {
            title: "Full Stack Web Developer",
            company: "Cloud Custom Solutions",
            location: "Arizona (Remote, Full Time)",
            period: "Jan 2019 - Feb 2021",
            achievements: [
                "Architected and developed a seamless B2B procurement system to enhance supplier-buyer collaboration.",
                "Engineered a high-performance matchmaking platform, leveraging intelligent algorithms to optimize user pairing.",
                "Built a robust multi-level marketing (MLM) platform, automating complex referral structures and payout mechanisms.",
                "Contributed to a mission-critical geospatial intelligence platform for the US Army using Django and PostGIS.",
            ],
            technologies: [
                "Python",
                "Django",
                "React",
                "Elasticsearch",
                "PostgreSQL",
                "Redis",
                "Celery",
                "Twilio",
                "AWS",
                "PostGIS",
            ],
        },
        {
            title: "Full Stack Web Developer",
            company: "Scom.ca (Paul Kudla)",
            location: "Ontario, Canada (Remote, Full Time)",
            period: "May 2014 - Sep 2017",
            achievements: [
                "Delivered custom business solutions for high-profile clients including Premier Elevator and Volvo Trucks North America.",
                "Developed systems for product and inventory management, invoicing, procurement, sales, and driver scheduling.",
                "Designed and implemented a stock and supply management system for iMeter24.",
                "Developed a real-time digital meter interface for live readings, remote control, and automated invoicing.",
            ],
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
            title: "Python Django Developer",
            company: "Supreme Supports Pty Ltd",
            location: "Dhaka",
            period: "Sep 2013 - Apr 2014",
            achievements: [
                "Developed complex features and implemented automated testing to ensure high code quality and reliability.",
                "Played a key role in resolving critical geospatial issues for a US Army location-based application.",
                "Utilized PostGIS to troubleshoot and rebuild a previously broken system, significantly enhancing data accuracy and performance.",
            ],
            technologies: ["Python", "Django", "PostGIS"],
        },
        {
            title: "Software Engineer",
            company: "PubliSeek",
            location: "Dubai (Remote, Full Time)",
            period: "Apr 2013 - Aug 2013",
            achievements: [
                "Developed a robust and scalable web application with a strong focus on seamless user experience and efficient data management.",
                "Designed and implemented custom features and integrated third-party APIs tailored to business needs.",
                "Streamlined operational workflows and enhanced the company's digital presence.",
            ],
            technologies: ["Python", "Django"],
        },
        {
            title: "Software Engineer",
            company: "NewsCred Inc",
            location: "Dhaka",
            period: "Jan 2012 - Mar 2013",
            achievements: [
                "Developed and enhanced CMS and control panel systems using Python, Django, and PostgreSQL.",
                "Championed and successfully integrated Behavior Driven Development (BDD) into the development workflow.",
                "Utilized Selenium, Lettuce, and Cucumber to implement BDD, leading to improved test coverage and early bug detection.",
            ],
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
            title: "Web Developer",
            company: "Kazi IT Center Ltd",
            location: "Dhaka",
            period: "Sep 2011 - Dec 2011",
            achievements: [
                "Contributed to the development and maintenance of client websites for atoztasks.com.",
                "Provided effective troubleshooting and issue resolution to ensure optimal application performance and stability.",
            ],
            technologies: ["Python", "Django", "Bootstrap", "PostgreSQL"],
        },
        {
            title: "Assistant Network Engineer",
            company: "Onecall Solutions Limited",
            location: "Dhaka",
            period: "May 2008 - Jun 2009",
            achievements: [
                "Provided timely and effective technical support and troubleshooting to network users, minimizing downtime.",
                "Delivered procedural guidance and training to ensure proper use of network resources.",
                "Maintained strict confidentiality and security of sensitive network data.",
            ],
            technologies: [],
        },
    ];

    const skills = [
        {
            category: "Programming Languages",
            items: ["Python", "JavaScript", "TypeScript", "SQL", "Bash", "Solidity"],
            level: 95,
        },
        {
            category: "Web Frameworks",
            items: ["Django", "FastAPI", "React", "Next.js"],
            level: 90,
        },
        {
            category: "Databases",
            items: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "Elasticsearch", "FAISS", "Chroma", "QDrant"],
            level: 85,
        },
        {
            category: "Cloud & DevOps",
            items: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"],
            level: 80,
        },
        {
            category: "AI & ML",
            items: [
                "Scikit-learn",
                "OpenAI API",
                "LangGraph",
                "LangChain",
                "HuggingFace",
                "LLAMA3",
                "CrewAI",
                "AutoGen"
            ],
            level: 85,
        },
        {
            category: "Data Engineering",
            items: ["SnowFlake", "Pandas", "NumPy", "ETL", "Data Pipelines"],
            level: 90,
        },
    ];

    const education = [
        {
            degree: "Master of Science in Computer Science & Engineering",
            school: "Noth South University",
            location: "Dhaka, Bangladesh",
            period: "2008 - 2010",
            details:
                "Thesis not completed. 30 credit out of 36 credits is done",
        },
        {
            degree: "Bachelor of Science in Physics",
            school: "National University of Bangladesh",
            location: "Gazipur, Bangladesh",
            period: "2000 - 2004",
            details: "BSc honors in Physics",
        },
        {
            degree: "Diploma On Software Engineering",
            school: "Shahjalal University of Science and Technology",
            location: "Sylhet, Bangladesh",
            period: "2006 - 2007",
            details: "One Year Diploma On Software Engineering",
        },
        {
            degree: "Diploma On Computer Networking",
            school: "Shahjalal University of Science and Technology",
            location: "Sylhet, Bangladesh",
            period: "2004 - 2005",
            details: "One Year Diploma Training on CCNA Certification sponsorded by CISCO",
        },
    ];

    const certifications = [
        {
            name: "Introduction to LangGraph",
            issuer: "LangChain Academy",
            year: "2025",
        },
        {
            name: "Agentic AI with LangGraph, CrewAI, AutoGen and BeeAI",
            issuer: "Coursera",
            year: "2025",
        },
        {
            name: "Architecting Solutions on AWS",
            issuer: "Coursera",
            year: "2024",
        },
        {
            name: "Generative AI Advance Fine-Tuning for LLMs",
            issuer: "Coursera",
            year: "2025",
        },
        {
            name: "Generative AI: Prompt Engineering Basics",
            issuer: "Coursera",
            year: "2025",
        },
        {
            name: "Generative AI and LLMs: Architecture and Data Preparation",
            issuer: "Coursera",
            year: "2025",
        },
    ];

    const projects = [
        { name: "UshSpa Mobile App", description: "Developed a spa services app in React Native for Apple and Android.", technologies: ["React Native", "iOS", "Android"], impact: "Published in the Apple App Store and Google Play Store." },
        { name: "Ushwellness Voucher Website", description: "Developed ushwellness.com so customers can buy vouchers for spa services.", technologies: ["React", "Next.js"], impact: "Online purchase of spa service vouchers." },
        { name: "Ushwellness Internal Applications", description: "Developed internal web applications for finance, customer service, and appointment booking.", technologies: ["React", "Next.js", "AWS EC2", "SQS", "RDS", "ElastiCache", "EventBridge", "S3", "Lambda", "Nginx", "Kong API Gateway"], impact: "Supports day-to-day business operations." },
        {
            name: "Agentic AI-Powered RAG Chatbot",
            description: "Designed and implemented a highly responsive RAG-based conversational system for LinkFusion using an agentic architecture to handle complex user queries and tasks seamlessly.",
            technologies: [
                "Python",
                "LangChain",
                "LangGraph",
                "ChromaDB",
                "AWS SQS",
                "Twilio"
            ],
            impact: "Delivered a scalable, multi-channel conversational AI that significantly improved user engagement and automated complex interactions.",
        },
        {
            name: "High-Performance Semantic Search System",
            description: "Engineered a vector-based semantic search engine from the ground up to power a more intuitive and accurate product discovery experience, moving beyond keyword limitations.",
            technologies: [
                "FastAPI",
                "Pinecone",
                "Sentence-Transformers",
                "Python",
                "AWS"
            ],
            impact: "Dramatically improved product discovery relevance and user experience, leading to higher engagement and conversion rates.",
        },
        {
            name: "Mission-Critical Geospatial Intelligence Platform",
            description: "Contributed to a vital geospatial platform for the US Army, utilizing Django and PostGIS to process, visualize, and analyze spatial data for operational planning.",
            technologies: [
                "Python",
                "Django",
                "PostGIS",
                "PostgreSQL"
            ],
            impact: "Enhanced analysis, decision-making, and operational readiness for defense use cases by enabling powerful spatial data insights.",
        },
        {
            name: "AI-Driven Marketing Automation Tools",
            description: "Currently leading the development of intelligent marketing tools by orchestrating LangChain, LangGraph, and n8n to automate complex campaign workflows from start to finish.",
            technologies: [
                "Python",
                "LangChain",
                "LangGraph",
                "n8n",
                "Celery",
                "Redis"
            ],
            impact: "Automating campaign workflows and enabling real-time intelligent decision-making to significantly enhance customer engagement and marketing ROI.",
        },
        {
            name: "Scalable Rental Application (Gulf Region)",
            description: "Leading the development of a modern rental application, similar to Airbnb, specifically tailored for the Gulf region with a focus on user experience and regulatory compliance.",
            technologies: [
                "Next.js",
                "FastAPI",
                "Python",
                "Docker",
                "AWS (SQS, SNS, RDS)"
            ],
            impact: "Building a scalable, feature-rich platform designed to capture a niche market by addressing unique regional needs and enhancing user trust.",
        }
    ]

    return (
        <div className="min-h-screen bg-background px-4 py-12 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <div className="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
                    <PageHeader align="left" className="mb-0 sm:max-w-2xl" title="Resume" subtitle="Professional experience and qualifications." />
                    <Button size="lg" className="flex w-fit items-center gap-2">
                        <Download className="h-4 w-4" />
                        <Link target="_blank" href={"/Resume_Of_K_Md_Mamunur_Rashid_2025_v3.pdf"}>
                            Download PDF
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Personal Info & Skills */}
                    <div className="space-y-6">
                        {/* Personal Information */}
                        <Card className="border-border/60 bg-card/55 backdrop-blur-md">
                            <CardHeader className="text-center">
                                <div className="w-32 h-32 mx-auto mb-4">
                                    <img
                                        src="/mamun_pic.jpeg"
                                        alt="Charlie Coder"
                                        className="w-full h-full rounded-full object-cover border-4 border-primary"
                                    />
                                </div>
                                <CardTitle className="text-xl">
                                    {personalInfo.name}
                                </CardTitle>
                                <p className="text-muted-foreground text-sm">
                                    {personalInfo.title}
                                </p>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-center gap-2 text-sm">
                                    <Mail className="h-4 w-4 text-primary" />
                                    <a
                                        href={`mailto:${personalInfo.email}`}
                                        className="text-muted-foreground hover:text-foreground"
                                    >
                                        {personalInfo.email}
                                    </a>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Phone className="h-4 w-4 text-primary" />
                                    <a
                                        href={`tel:${personalInfo.phone}`}
                                        className="text-muted-foreground hover:text-foreground"
                                    >
                                        {personalInfo.phone}
                                    </a>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <MapPin className="h-4 w-4 text-primary" />
                                    <span className="text-muted-foreground">
                                        {personalInfo.location}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Globe className="h-4 w-4 text-primary" />
                                    <a
                                        href={`https://${personalInfo.website}`}
                                        className="text-muted-foreground hover:text-foreground"
                                    >
                                        {personalInfo.website}
                                    </a>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Github className="h-4 w-4 text-primary" />
                                    <a
                                        href={`https://${personalInfo.github}`}
                                        className="text-muted-foreground hover:text-foreground"
                                    >
                                        {personalInfo.github}
                                    </a>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Linkedin className="h-4 w-4 text-primary" />
                                    <a
                                        href={`https://${personalInfo.linkedin}`}
                                        className="text-muted-foreground hover:text-foreground"
                                    >
                                        {personalInfo.linkedin}
                                    </a>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Skills */}
                        <Card className="border-border/60 bg-card/55 backdrop-blur-md">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Code className="h-5 w-5 text-primary" />
                                    Technical Skills
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {skills.map((skillGroup, index) => (
                                    <div key={index}>
                                        <div className="flex items-center justify-between mb-2">
                                            <h4 className="text-sm font-medium text-foreground">
                                                {skillGroup.category}
                                            </h4>
                                            <span className="text-xs text-muted-foreground">
                                                {skillGroup.level}%
                                            </span>
                                        </div>
                                        <Progress
                                            value={skillGroup.level}
                                            className="h-2 mb-2"
                                        />
                                        <div className="flex flex-wrap gap-1">
                                            {skillGroup.items.map((skill) => (
                                                <Badge
                                                    key={skill}
                                                    variant="secondary"
                                                    className="text-xs"
                                                >
                                                    {skill}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>

                        {/* Certifications */}
                        <Card className="border-border/60 bg-card/55 backdrop-blur-md">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Award className="h-5 w-5 text-primary" />
                                    Certifications
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {certifications.map((cert, index) => (
                                    <div
                                        key={index}
                                        className="border-l-2 border-primary pl-3"
                                    >
                                        <h4 className="text-sm font-medium text-foreground">
                                            {cert.name}
                                        </h4>
                                        <p className="text-xs text-muted-foreground">
                                            {cert.issuer}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {cert.year}
                                        </p>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column - Experience & Education */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Professional Summary */}
                        <Card className="border-border/60 bg-card/55 backdrop-blur-md">
                            <CardHeader>
                                <CardTitle>Professional Summary</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground leading-relaxed">
                                    {summary}
                                </p>
                            </CardContent>
                        </Card>

                        {/* Experience */}
                        <Card className="border-border/60 bg-card/55 backdrop-blur-md">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Briefcase className="h-5 w-5 text-primary" />
                                    Professional Experience
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {experience.map((job, index) => (
                                    <div
                                        key={index}
                                        className="border-l-2 border-primary pl-6 relative"
                                    >
                                        <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full"></div>
                                        <div className="mb-2">
                                            <h3 className="text-lg font-semibold text-foreground">
                                                {job.title}
                                            </h3>
                                            <p className="text-primary font-medium">
                                                {job.company}
                                            </p>
                                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-3 w-3" />
                                                    {job.period}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <MapPin className="h-3 w-3" />
                                                    {job.location}
                                                </span>
                                            </div>
                                        </div>
                                        <ul className="space-y-1 mb-3">
                                            {job.achievements.map(
                                                (achievement, idx) => (
                                                    <li
                                                        key={idx}
                                                        className="text-sm text-muted-foreground flex items-start gap-2"
                                                    >
                                                        <Star className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                                                        {achievement}
                                                    </li>
                                                )
                                            )}
                                        </ul>
                                        <div className="flex flex-wrap gap-1">
                                            {job.technologies.map((tech) => (
                                                <Badge
                                                    key={tech}
                                                    variant="outline"
                                                    className="text-xs"
                                                >
                                                    {tech}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>

                        {/* Key Projects */}
                        <Card className="border-border/60 bg-card/55 backdrop-blur-md">
                            <CardHeader>
                                <CardTitle>Key Projects</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {projects.map((project, index) => (
                                    <div
                                        key={index}
                                        className="border border-border rounded-lg p-4"
                                    >
                                        <h3 className="text-lg font-semibold text-foreground mb-2">
                                            {project.name}
                                        </h3>
                                        <p className="text-muted-foreground text-sm mb-3">
                                            {project.description}
                                        </p>
                                        <div className="flex flex-wrap gap-1 mb-2">
                                            {project.technologies.map(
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
                                        <p className="text-primary text-sm font-medium">
                                            Impact: {project.impact}
                                        </p>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>

                        {/* Education */}
                        <Card className="border-border/60 bg-card/55 backdrop-blur-md">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <GraduationCap className="h-5 w-5 text-primary" />
                                    Education
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {education.map((edu, index) => (
                                    <div
                                        key={index}
                                        className="border-l-2 border-primary pl-6 relative"
                                    >
                                        <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full"></div>
                                        <h3 className="text-lg font-semibold text-foreground">
                                            {edu.degree}
                                        </h3>
                                        <p className="text-primary font-medium">
                                            {edu.school}
                                        </p>
                                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                                            <span className="flex items-center gap-1">
                                                <Calendar className="h-3 w-3" />
                                                {edu.period}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <MapPin className="h-3 w-3" />
                                                {edu.location}
                                            </span>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            {edu.details}
                                        </p>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Footer CTA */}
                <Card className="mt-12 border-border/60 bg-muted/50 backdrop-blur-md">
                    <CardContent className="p-8 text-center">
                        <h2 className="text-2xl font-bold text-foreground mb-4">
                            Interested in Working Together?
                        </h2>
                        <p className="text-muted-foreground mb-6 text-pretty">
                            I&apos;m always open to discussing new opportunities and
                            challenging projects. Let&apos;s connect and see how I
                            can help bring your ideas to life.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button asChild>
                                <a href="/contact">Get In Touch</a>
                            </Button>
                            <Button asChild variant="outline">
                                <a href="/services">View My Services</a>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
