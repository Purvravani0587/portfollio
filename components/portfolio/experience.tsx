import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    period: "Feb 2024 — Present",
    title: "Freelance Flutter Developer",
    company: "Client Projects",
    companyUrl: "#",
    description:
      "Working with various clients to deliver high-quality mobile applications. Focus on understanding client needs, delivering impactful solutions, and maintaining strong communication throughout the development process. Projects span healthcare, fitness, and business management domains.",
    technologies: ["Flutter", "Dart", "Firebase", "Supabase", "REST APIs", "Payment Gateways"],
  },
  {
    period: "Feb 2022 — Feb 2024",
    title: "Senior Flutter Developer",
    company: "Mobile Development",
    companyUrl: "#",
    description:
      "Designed and built advanced mobile applications using Flutter and Dart. Led architecture discussions and implemented clean, modular, and scalable app structures. Optimized apps for performance, memory, and battery usage. Guided and mentored junior developers, ensuring best practices in mobile development.",
    technologies: ["Flutter", "Dart", "Firebase", "REST APIs", "CI/CD", "Code Reviews"],
  },
  {
    period: "Feb 2021 — Feb 2022",
    title: "Junior Flutter Developer",
    company: "Mobile Development",
    companyUrl: "#",
    description:
      "Assisted in developing mobile apps using native (Java) and cross-platform frameworks (Flutter). Implemented UI components and integrated APIs and backend services. Wrote clean, maintainable, and well-documented code. Collaborated with teams on feature planning and sprint execution.",
    technologies: ["Flutter", "Dart", "Java", "REST APIs", "Unit Testing", "QA"],
  },
  {
    period: "2019 — Feb 2021",
    title: "Mobile App Developer",
    company: "Early Career",
    companyUrl: "#",
    description:
      "Started my journey in mobile development, learning fundamentals of app architecture and user interface design. Worked on various projects to build a strong foundation in mobile development principles and best practices.",
    technologies: ["Java", "Android SDK", "XML Layouts", "SQLite", "Git"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-primary mb-12">
          Experience
        </h2>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group grid md:grid-cols-[200px_1fr] gap-4 md:gap-8 p-6 -mx-6 rounded-lg hover:bg-card/50 transition-colors"
            >
              <div className="text-sm text-muted-foreground font-medium">
                {exp.period}
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {exp.title} ·{" "}
                    <Link
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center hover:underline"
                    >
                      {exp.company}
                      <ArrowUpRight className="ml-1 h-4 w-4" />
                    </Link>
                  </h3>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="bg-primary/10 text-primary border-0 hover:bg-primary/20"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
