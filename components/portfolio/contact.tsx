import { Mail, ArrowUpRight, Phone, MapPin } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Contact() {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-primary mb-12">
          Contact
        </h2>

        <div className="max-w-2xl space-y-8">
          <h3 className="text-4xl md:text-5xl font-bold text-foreground leading-tight text-balance">
            {"Let's work together"}
          </h3>

          <p className="text-lg text-muted-foreground leading-relaxed">
            I&apos;m currently open to new opportunities and collaborations. Whether you have 
            a mobile app project in mind, need Flutter development expertise, or just want to 
            discuss technology, I&apos;d love to hear from you.
          </p>

          <div className="space-y-4 text-muted-foreground">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary" />
              <span>+91 7265986754</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary" />
              <span>28 Laxmi Nagar Soc, Surat, Gujarat, India</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="group">
              <Link href="mailto:purvravani0587@gmail.com">
                <Mail className="mr-2 h-4 w-4" />
                Get in Touch
                <ArrowUpRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </Button>

            <Button variant="outline" asChild size="lg">
              <Link
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Resume
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
