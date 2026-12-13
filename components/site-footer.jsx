import Link from "next/link"
import { Mail, ArrowRight } from "lucide-react"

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

const usefulLinks = [
  { name: "About Me", href: "/about" },
  { name: "My Resume", href: "/resume" },
  { name: "My Certifications", href: "/certifications" },
  { name: "Blogs", href: "/blog" },
]

const serviceLinks = [
  { name: "Full-Stack Web Development", href: "/services" },
  { name: "Mobile App Development", href: "/services" },
  { name: "Data Pipeline Development", href: "/services" },
  { name: "Chatbot Development", href: "/services" },
  { name: "AI & Machine Learning", href: "/services" },
]

const socials = [
  { name: "GitHub", href: "https://github.com/charlicoder", Icon: Github, external: true },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/charlicoder", Icon: Linkedin, external: true },
  { name: "Email", href: "mailto:charlie@charlicoder.com", Icon: Mail },
]

export function SiteFooter() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-[#1c1d20] text-[#bbbbbc]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 pt-[70px] pb-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex size-10 items-center justify-center overflow-hidden rounded-full ring-[1.5px] ring-[#28e98c]">
                <img src="/brand-mark.svg" alt="" className="size-full object-cover" />
              </span>
              <span className="font-heading text-[22px] font-extrabold text-white">
                charli<span className="text-[#28e98c]">coder</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs">
              Python developer and AI solutions expert building web apps, data pipelines and intelligent chatbots.
            </p>
            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#28e98c] px-6 py-3.5 font-heading text-[15px] font-semibold leading-none text-[#1c1d20] transition-colors hover:bg-white"
            >
              Let&apos;s Talk
              <ArrowRight className="size-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
            </Link>
          </div>

          <div>
            <h4 className="mb-5 font-heading text-xl font-extrabold text-white">Useful Links</h4>
            <ul className="space-y-2.5">
              {usefulLinks.map((l) => (
                <li key={l.name} className="transition-all duration-300 hover:ml-1.5">
                  <Link href={l.href} className="transition-colors hover:text-[#28e98c]">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-heading text-xl font-extrabold text-white">Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((l) => (
                <li key={l.name} className="transition-all duration-300 hover:ml-1.5">
                  <Link href={l.href} className="transition-colors hover:text-[#28e98c]">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-heading text-xl font-extrabold text-white">Contact</h4>
            <a href="mailto:charlie@charlicoder.com" className="break-all transition-colors hover:text-[#28e98c]">
              charlie@charlicoder.com
            </a>
            <div className="mt-6 flex items-center gap-3 border-t-[1.5px] border-[#3a3a3c] pt-5">
              {socials.map(({ name, href, Icon, external }) => (
                <a
                  key={name}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex size-10 items-center justify-center rounded-full border-[1.5px] border-[rgba(102,102,102,0.24)] text-white transition-colors hover:border-[#28e98c] hover:bg-[#28e98c] hover:text-[#1c1d20]"
                >
                  <Icon className="size-4" />
                  <span className="sr-only">{name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t-[1.5px] border-[#3a3a3c] py-5 text-sm sm:flex-row">
          <p className="text-white">
            Copyright © {new Date().getFullYear()} <span className="text-[#28e98c]">charlicoder</span>. All rights reserved.
          </p>
          <Link href="/contact" className="text-white transition-colors hover:text-[#28e98c]">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  )
}
