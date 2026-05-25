import Link from "next/link"
import { Github, Linkedin, Mail } from "lucide-react"

const socialLinks = [
  { href: "https://github.com/Purvravani0587", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com/in/ravani-purv", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:purvravani0587@gmail.com", icon: Mail, label: "Email" },
]

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Ravani Purv. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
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
        </div>

        <p className="text-xs text-muted-foreground/60 text-center mt-8">
          Built with Next.js, Tailwind CSS, and deployed on Vercel.
        </p>
      </div>
    </footer>
  )
}
