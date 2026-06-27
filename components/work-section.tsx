import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, Clock, BookOpen } from "lucide-react"

const courses = [
  {
    id: "01",
    title: "Full-Stack Web Dev",
    category: "Development",
    duration: "12 weeks",
    lessons: "48 lessons",
    description: "Go from zero to shipping full-stack applications with Next.js, TypeScript, and PostgreSQL.",
    tags: ["Next.js", "TypeScript"],
    wide: true,
    level: "Beginner",
  },
  {
    id: "02",
    title: "UI Engineering",
    category: "Design & Code",
    duration: "8 weeks",
    lessons: "32 lessons",
    description: "Build pixel-perfect, accessible interfaces using Tailwind CSS and shadcn/ui components.",
    tags: ["Tailwind", "shadcn"],
    wide: false,
    level: "Intermediate",
  },
  {
    id: "03",
    title: "React Patterns",
    category: "Frontend",
    duration: "6 weeks",
    lessons: "24 lessons",
    description: "Master advanced React patterns, performance optimisation, and scalable state management.",
    tags: ["React", "Performance"],
    wide: false,
    level: "Advanced",
  },
  {
    id: "04",
    title: "API Design & Backend",
    category: "Backend",
    duration: "10 weeks",
    lessons: "40 lessons",
    description: "Design robust REST and tRPC APIs, implement auth, and deploy to production with confidence.",
    tags: ["Node.js", "Auth"],
    wide: true,
    level: "Intermediate",
  },
]

export function WorkSection() {
  return (
    <section id="courses" className="border-t border-border py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="flex items-end justify-between mb-16 gap-4">
          <div>
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">What We Offer</p>
            <h2 className="font-black text-5xl md:text-6xl uppercase text-foreground font-sans leading-none text-balance">
              Courses
            </h2>
          </div>
          <span className="text-xs tracking-widest uppercase text-muted-foreground hidden md:block">
            4 tracks available
          </span>
        </div>

        {/* Course grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {courses.map((course) => (
            <article
              key={course.id}
              className={`group bg-background hover:bg-card transition-colors p-8 flex flex-col gap-6 cursor-pointer ${
                course.wide ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono text-muted-foreground">{course.id}</span>
                  <span className="text-xs tracking-widest uppercase text-muted-foreground">{course.category}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="text-xs rounded-none border-border text-muted-foreground tracking-widest uppercase">
                    {course.level}
                  </Badge>
                  <div className="size-7 border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-colors">
                    <ArrowUpRight size={12} />
                  </div>
                </div>
              </div>

              {/* Course visual placeholder */}
              <div className={`bg-secondary border border-border ${course.wide ? "h-64 md:h-80" : "h-48"} w-full`} />

              <div className="flex items-end justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h3 className="font-black text-3xl md:text-4xl uppercase text-foreground font-sans leading-none">
                    {course.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-md">{course.description}</p>
                  <div className="flex items-center gap-5 mt-1">
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock size={11} />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <BookOpen size={11} />
                      {course.lessons}
                    </span>
                  </div>
                </div>
                <div className="hidden md:flex flex-wrap gap-2 justify-end shrink-0">
                  {course.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="text-xs tracking-widest uppercase rounded-none border-border text-muted-foreground"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
