import Link from "next/link"
import { COURSES } from "@/lib/courses-data"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"] as const

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="border-b border-border">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <Badge variant="outline" className="mb-4">All Courses</Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground text-balance">
              Browse every course
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl leading-relaxed">
              Hands-on courses taught by industry engineers. Learn at your own pace and build things that matter.
            </p>
          </div>
        </section>

        {/* Filters + Grid */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          {/* Level filter chips */}
          <div className="flex flex-wrap gap-2 mb-10">
            {LEVELS.map((level) => (
              <span
                key={level}
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border border-border text-muted-foreground cursor-default select-none"
              >
                {level}
              </span>
            ))}
          </div>

          {/* Stats bar */}
          <div className="flex items-center gap-6 mb-8">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{COURSES.length}</span> courses
            </p>
            <Separator orientation="vertical" className="h-4" />
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                {COURSES.reduce((s, c) => s + c.students, 0).toLocaleString()}
              </span>{" "}
              students enrolled
            </p>
          </div>

          {/* Course grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px border border-border bg-border">
            {COURSES.map((course) => (
              <Link
                key={course.id}
                href={`/courses/${course.slug}`}
                className="group bg-background p-6 flex flex-col gap-4 hover:bg-accent transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <Badge variant="secondary" className="text-xs shrink-0">
                    {course.level}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{course.duration}</span>
                </div>

                <div className="flex flex-col gap-1.5 flex-1">
                  <h2 className="font-bold text-lg text-foreground leading-tight group-hover:underline underline-offset-4">
                    {course.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{course.tagline}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {course.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded border border-border text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Separator />

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{course.instructor}</span>
                  <span>
                    {course.lessons} lessons &middot; {course.students.toLocaleString()} students
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
