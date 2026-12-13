import Link from "next/link"
import { PageHeader } from "@/components/page-header"
import { Clock, ArrowRight, Search } from "lucide-react"

export default function BlogPage() {
  // Sample blog posts data
  const blogPosts = [
    {
      id: 1,
      title: "Building Scalable Data Pipelines with Python and Apache Kafka",
      excerpt:
        "Learn how to design and implement robust data processing systems that can handle millions of records per day using Python, Apache Kafka, and modern streaming technologies.",
      content: "Full article content would go here...",
      author: "Charlie Coder",
      publishDate: "2024-01-15",
      readTime: "8 min read",
      tags: ["Python", "Data Engineering", "Apache Kafka", "Streaming"],
      featured: true,
      image: "/blog-data-pipelines.jpg",
    },
    {
      id: 2,
      title: "Creating Intelligent Chatbots with OpenAI and FastAPI",
      excerpt:
        "A comprehensive guide to building conversational AI systems that can understand context, maintain conversation flow, and integrate with existing business systems.",
      content: "Full article content would go here...",
      author: "Charlie Coder",
      publishDate: "2024-01-08",
      readTime: "12 min read",
      tags: ["AI", "Chatbots", "OpenAI", "FastAPI", "NLP"],
      featured: false,
      image: "/blog-chatbots.jpg",
    },
    {
      id: 3,
      title: "Optimizing Django Applications for High Performance",
      excerpt:
        "Practical techniques for improving Django application performance, including database optimization, caching strategies, and code profiling.",
      content: "Full article content would go here...",
      author: "Charlie Coder",
      publishDate: "2024-01-01",
      readTime: "10 min read",
      tags: ["Django", "Performance", "Optimization", "Python"],
      featured: false,
      image: "/blog-django-optimization.jpg",
    },
    {
      id: 4,
      title: "Machine Learning Model Deployment with Docker and Kubernetes",
      excerpt:
        "Step-by-step guide to containerizing and deploying machine learning models in production environments using Docker and Kubernetes.",
      content: "Full article content would go here...",
      author: "Charlie Coder",
      publishDate: "2023-12-20",
      readTime: "15 min read",
      tags: ["Machine Learning", "Docker", "Kubernetes", "MLOps"],
      featured: false,
      image: "/blog-ml-deployment.jpg",
    },
    {
      id: 5,
      title: "Building RESTful APIs with FastAPI: Best Practices",
      excerpt:
        "Explore advanced FastAPI features and learn best practices for building robust, scalable, and well-documented REST APIs.",
      content: "Full article content would go here...",
      author: "Charlie Coder",
      publishDate: "2023-12-10",
      readTime: "7 min read",
      tags: ["FastAPI", "REST API", "Python", "Web Development"],
      featured: false,
      image: "/blog-fastapi-best-practices.jpg",
    },
    {
      id: 6,
      title: "Real-time Data Processing with Python and Redis",
      excerpt:
        "Learn how to implement real-time data processing systems using Python and Redis for high-throughput applications.",
      content: "Full article content would go here...",
      author: "Charlie Coder",
      publishDate: "2023-11-25",
      readTime: "9 min read",
      tags: ["Python", "Redis", "Real-time", "Data Processing"],
      featured: false,
      image: "/blog-redis-realtime.jpg",
    },
  ]

  const featuredPost = blogPosts.find((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

  const allTags = [...new Set(blogPosts.flatMap((post) => post.tags))]

  // Sidebar categories: each post's lead tag, with how many posts carry it.
  const categories = [...new Set(blogPosts.map((post) => post.tags[0]))].map((name) => ({
    name,
    count: blogPosts.filter((post) => post.tags.includes(name)).length,
  }))

  const orderedPosts = featuredPost ? [featuredPost, ...regularPosts] : regularPosts
  const recentPosts = [...blogPosts].sort((a, b) => b.publishDate.localeCompare(a.publishDate)).slice(0, 3)

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        title="Technical Blog"
        subtitle="Insights, tutorials, and best practices from 14+ years of Python development, data engineering, and AI implementation."
      />

      <div className="mx-auto max-w-7xl pb-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          {/* Sidebar */}
          <aside className="order-2 space-y-8 lg:order-1">
            <div className="rounded-2xl bg-muted p-8">
              <h3 className="mb-6 border-b-[1.5px] border-border pb-4 font-heading text-[26px] font-extrabold text-foreground">
                Search Here
              </h3>
              <form action="#" className="relative" role="search">
                <input
                  type="text"
                  placeholder="Search articles..."
                  aria-label="Search articles"
                  className="w-full rounded-lg bg-background py-4 pr-16 pl-5 text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="absolute top-2 right-2 flex size-11 items-center justify-center rounded-full bg-primary text-[#1c1d20] transition-colors duration-400 hover:bg-foreground hover:text-background"
                >
                  <Search className="size-[18px]" />
                </button>
              </form>
            </div>

            <div className="rounded-2xl bg-muted p-8">
              <h3 className="mb-6 border-b-[1.5px] border-border pb-4 font-heading text-[26px] font-extrabold text-foreground">
                Categories
              </h3>
              <ul className="space-y-5">
                {categories.map((cat) => (
                  <li
                    key={cat.name}
                    className="flex items-center justify-between rounded-lg border-[1.2px] border-transparent bg-background p-4 font-heading font-semibold text-foreground transition-colors duration-400 hover:border-primary hover:bg-secondary"
                  >
                    <span>{cat.name}</span>
                    <span>({String(cat.count).padStart(2, "0")})</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-muted p-8">
              <h3 className="mb-6 border-b-[1.5px] border-border pb-4 font-heading text-[26px] font-extrabold text-foreground">
                Recent Post
              </h3>
              <div className="space-y-5">
                {recentPosts.map((post) => (
                  <div key={post.id} className="flex items-center gap-4">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt=""
                      className="size-[84px] shrink-0 rounded-lg object-cover"
                    />
                    <div>
                      <h6 className="font-heading text-base leading-snug font-bold text-foreground transition-colors hover:text-primary">
                        <Link href={`/blog/${post.id}`}>{post.title}</Link>
                      </h6>
                      <span className="mt-1 block text-sm">{formatDate(post.publishDate)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-muted p-8">
              <h3 className="mb-6 border-b-[1.5px] border-border pb-4 font-heading text-[26px] font-extrabold text-foreground">
                Tags
              </h3>
              <div className="flex flex-wrap gap-x-1.5 gap-y-2.5">
                {allTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border-[1.2px] border-transparent bg-background px-4 py-2 text-sm leading-none transition-colors duration-400 hover:border-primary hover:bg-primary hover:text-[#1c1d20]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#1c1d20] p-8 text-[#bbbcbc]">
              <h3 className="mb-6 border-b-[1.5px] border-[#3a3a3c] pb-4 font-heading text-[26px] font-extrabold text-white">
                Stay Updated
              </h3>
              <p className="mb-5 text-pretty">
                Get the latest articles on Python development, AI, and data engineering delivered to your inbox.
              </p>
              <form action="#" className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  aria-label="Email address"
                  className="w-full rounded-lg bg-white/5 px-5 py-4 text-white outline-none ring-1 ring-white/10 placeholder:text-[#888] focus:ring-[#28e98c]"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#28e98c] py-4 font-heading font-semibold text-[#1c1d20] transition-colors hover:bg-white"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </aside>

          {/* Posts */}
          <div className="order-1 space-y-8 lg:order-2 lg:ml-5">
            {orderedPosts.map((post) => (
              <article key={post.id} className="rounded-2xl border-[1.5px] border-border">
                <Link href={`/blog/${post.id}`} className="block overflow-hidden rounded-t-2xl">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="aspect-[16/9] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </Link>
                <div className="px-6 pt-5 pb-8 sm:px-[38px]">
                  <ul className="mb-2.5 flex flex-wrap items-center gap-x-6 gap-y-1 text-[15px]">
                    <li className="text-primary">{post.tags[0]}</li>
                    <li className="flex items-center gap-1.5">
                      <span className="size-[5px] rounded-full bg-muted-foreground" />
                      {formatDate(post.publishDate)}
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Clock className="size-4" />
                      {post.readTime}
                    </li>
                    {post.featured ? (
                      <li className="rounded-full bg-foreground px-2.5 py-0.5 font-heading text-xs font-semibold text-background">
                        Featured
                      </li>
                    ) : null}
                  </ul>
                  <h3 className="mb-2.5 font-heading text-2xl leading-tight font-extrabold text-balance text-foreground transition-colors hover:text-primary md:text-[32px]">
                    <Link href={`/blog/${post.id}`}>{post.title}</Link>
                  </h3>
                  <p className="mb-3 text-pretty">{post.excerpt}</p>
                  <Link href={`/blog/${post.id}`} className="group mt-1.5 inline-flex items-center gap-3">
                    <span className="x-circle-btn">
                      <ArrowRight className="size-4" />
                    </span>
                    <span className="font-heading font-semibold text-foreground">Read More</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
