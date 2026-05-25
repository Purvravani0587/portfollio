import { Github, Linkedin, Mail, FileText } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const socialLinks = [
  { href: "https://github.com/Purvravani0587", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com/in/ravani-purv", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:purvravani0587@gmail.com", icon: Mail, label: "Email" },
]

export function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20 pb-16 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Name & Navigation */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-4">
                Ravani Purv
              </h1>
              <p className="text-xl md:text-2xl text-primary font-medium">
                Flutter Developer
              </p>
              <p className="text-lg text-muted-foreground mt-3 max-w-md">
                Building beautiful, performant mobile experiences with 5+ years of expertise in Flutter development.
              </p>
            </div>

            {/* Quick Nav */}
            <nav className="space-y-3">
              {["About", "Experience", "Projects", "Education"].map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="flex items-center gap-4 group"
                >
                  <span className="w-8 h-px bg-muted-foreground group-hover:w-16 group-hover:bg-primary transition-all duration-300" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">
                    {item}
                  </span>
                </Link>
              ))}
            </nav>

            {/* Social Links */}
            <div className="flex items-center gap-5 pt-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>

            {/* Resume Button */}
            <Button asChild variant="outline" className="w-fit">
              <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileText className="mr-2 h-4 w-4" />
                Download Resume
              </Link>
            </Button>
          </div>

          {/* Right Column - Bio */}
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Hi there! I&apos;m a passionate Flutter developer with experience in building smart, 
              scalable, and high-performance mobile apps for both Android and iOS. I collaborate 
              with businesses of all sizes to create visually appealing and responsive digital 
              experiences, from the initial concept to the final deployment.
            </p>
            <p>
              <span className="text-primary font-medium">What I Bring:</span> Cross-platform Development 
              with fast, bug-free apps from a single codebase. Custom UI/UX with pixel-perfect interfaces. 
              Backend Integration with Firebase, Supabase, REST APIs. Power features like push notifications, 
              payment gateways, and real-time updates.
            </p>
            <p>
              I hold a B.Tech in AI &amp; ML from Vidhyadeep University, Surat, and have certifications 
              in Technology Job Simulation and Data Analytics from Deloitte. I&apos;ve also received the 
              &quot;Engineering Excellence&quot; Award for outstanding contributions to project innovation.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
