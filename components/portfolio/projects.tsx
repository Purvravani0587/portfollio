import { ArrowUpRight, Github, ExternalLink } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    title: "Life360 - Live Location Sharing",
    description:
      "A comprehensive location tracking app with background location updates, route history, geo-fencing with smart alerts, and push notifications. Users can create custom zones and receive instant notifications when entering or exiting designated areas. Features secure login with multiple user roles and optional admin dashboard.",
    image: "/placeholder-project-1.svg",
    technologies: ["Flutter", "Dart", "Firebase", "Geo-fencing", "Push Notifications"],
    liveUrl: "https://play.google.com/store/apps/details?id=com.life360.android.safetymapd",
    githubUrl: "#",
    featured: true,
  },
  {
    title: "Truemeds - Healthcare App",
    description:
      "A comprehensive healthcare solution with 1.5+ lakh medicines, up to 72% guaranteed savings. Available PAN-India covering 1000+ cities including Mumbai, Delhi, Kolkata, Chennai, Surat, Ahmedabad, and Pune. Serves over 18k pin codes with quality assurance, medicine delivery notifications, and 24x7 availability.",
    image: "/placeholder-project-2.svg",
    technologies: ["Flutter", "Dart", "Firebase", "REST APIs", "Payment Gateway"],
    liveUrl: "https://play.google.com/store/apps/details?id=com.intellihealth.truemeds&pcampaignid=web_share",
    githubUrl: "#",
    featured: true,
  },
  {
    title: "MyFitnessPal - Fitness Tracker",
    description:
      "A fitness tracking application for nutrition, calories, and macros tracking. Supports personal and professional health tracking, meal planning, and seamless integration into larger fitness or coaching programs. Helps users achieve their fitness goals with comprehensive data tracking.",
    image: "/placeholder-project-3.svg",
    technologies: ["Flutter", "Dart", "SQLite", "Health APIs", "Charts"],
    liveUrl: "#",
    githubUrl: "https://github.com/Purvravani0587/workout_tracking",
    featured: true,
  },
  {
    title: "Account Manager",
    description:
      "A software application for tracking and managing financial transactions, income, and expenses. Features categorization, reporting, and backup/restore capabilities. Can be used for personal or business finances, simplifying accounting tasks and offering insights into spending habits.",
    image: "/placeholder-project-4.svg",
    technologies: ["Flutter", "Dart", "Firebase", "Charts", "PDF Export"],
    liveUrl: "https://play.google.com/store/apps/details?id=com.zlinksoft.accountmanager&pcampaignid=web_share",
    githubUrl: "#",
    featured: true,
  },
  {
    title: "Math Puzzle",
    description:
      "A math puzzle app involving logical reasoning, pattern recognition, and creative problem-solving. Features range from simple arithmetic puzzles to complex problems, designed to challenge users and improve mathematical thinking skills.",
    image: "/placeholder-project-5.svg",
    technologies: ["Flutter", "Dart", "State Management", "Animations"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-primary mb-12">
          Projects
        </h2>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group grid md:grid-cols-2 gap-6 md:gap-10 items-center"
            >
              {/* Project Image */}
              <div
                className={`relative aspect-video rounded-lg overflow-hidden bg-card border border-border ${
                  index % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl font-bold text-primary/30">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover opacity-0"
                />
              </div>

              {/* Project Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <Link
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <Github className="h-5 w-5" />
                    </Link>
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label={`View ${project.title} live`}
                    >
                      <ExternalLink className="h-5 w-5" />
                    </Link>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="bg-primary/10 text-primary border-0 hover:bg-primary/20"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium text-foreground hover:text-primary transition-colors pt-2"
                >
                  View Project
                  <ArrowUpRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
