import { GraduationCap, Award, Languages, Code } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const education = [
  {
    degree: "Bachelor's of Technology (AI & ML)",
    institution: "Vidhyadeep University, Surat",
    period: "August 2024",
    score: "SGPA: 6.80",
  },
  {
    degree: "Higher Secondary School Certificate",
    institution: "JB and KARP Vidhya Sankul, Surat",
    period: "March 2022",
    score: "60.75%",
  },
  {
    degree: "Secondary School Certificate",
    institution: "JB and KARP Vidhya Sankul, Surat",
    period: "March 2020",
    score: "65.70%",
  },
]

const skills = [
  "Flutter",
  "Dart",
  "Firebase",
  "Supabase",
  "REST APIs",
  "State Management",
  "Provider",
  "GetX",
  "Java",
  "SQLite",
  "Push Notifications",
  "Payment Gateways",
  "UI/UX Design",
  "Git",
]

const certifications = [
  "Technology Job Simulation - Deloitte",
  "Data Analytics Job Simulation - Deloitte",
]

const languages = ["English", "Gujarati", "Hindi"]

export function Education() {
  return (
    <section id="education" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-primary mb-12">
          Education & Skills
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold text-foreground">Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="p-5 rounded-lg bg-card/50 border border-border hover:bg-card transition-colors"
                >
                  <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                  <p className="text-muted-foreground mt-1">{edu.institution}</p>
                  <div className="flex items-center justify-between mt-2 text-sm">
                    <span className="text-muted-foreground">{edu.period}</span>
                    <Badge variant="secondary" className="bg-primary/10 text-primary border-0">
                      {edu.score}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills & Certifications */}
          <div className="space-y-10">
            {/* Technical Skills */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Code className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-semibold text-foreground">Technical Skills</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="bg-card border border-border text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Award className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-semibold text-foreground">Certifications</h3>
              </div>
              <ul className="space-y-2">
                {certifications.map((cert, index) => (
                  <li key={index} className="text-muted-foreground flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {cert}
                  </li>
                ))}
              </ul>
            </div>

            {/* Languages */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Languages className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-semibold text-foreground">Languages</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <Badge
                    key={lang}
                    variant="outline"
                    className="border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                  >
                    {lang}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Award */}
            <div className="p-5 rounded-lg bg-primary/5 border border-primary/20">
              <div className="flex items-start gap-3">
                <Award className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-semibold text-foreground">Engineering Excellence Award</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Received for outstanding contributions to project innovation at Borcelle Technologies
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
