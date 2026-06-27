"use client"

import { notFound, useRouter } from "next/navigation"
import { use } from "react"
import Link from "next/link"
import { getCourseBySlug } from "@/lib/courses-data"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const course = getCourseBySlug(slug)
  const { user, enrollCourse } = useAuth()
  const router = useRouter()

  if (!course) notFound()

  const isEnrolled = user?.enrolledCourses.includes(course.id) ?? false

  function handleEnroll() {
    if (!user) {
      router.push("/login")
      return
    }
    enrollCourse(course.id)
    router.push("/dashboard")
  }

  const totalLessons = course.modules.reduce((s, m) => s + m.lessons.length, 0)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border">
          <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-[1fr_320px] gap-10 items-start">
            {/* Left */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Link href="/courses" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Courses
                </Link>
                <span className="text-muted-foreground">/</span>
                <span className="text-sm text-foreground">{course.title}</span>
              </div>

              <Badge variant="outline" className="mb-4">{course.level}</Badge>
              <h1 className="text-4xl font-bold tracking-tight text-foreground text-balance leading-tight">
                {course.title}
              </h1>
              <p className="mt-3 text-lg text-muted-foreground leading-relaxed">{course.tagline}</p>

              <div className="flex flex-wrap gap-6 mt-6 text-sm text-muted-foreground">
                <span>
                  <span className="font-semibold text-foreground">{course.duration}</span> total
                </span>
                <span>
                  <span className="font-semibold text-foreground">{totalLessons}</span> lessons
                </span>
                <span>
                  <span className="font-semibold text-foreground">{course.students.toLocaleString()}</span> students
                </span>
                <span>
                  <span className="font-semibold text-foreground">{course.rating}</span> / 5.0 rating
                </span>
              </div>

              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border">
                <div className="size-9 rounded-full bg-foreground text-background flex items-center justify-center text-sm font-bold shrink-0">
                  {course.instructor.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{course.instructor}</p>
                  <p className="text-xs text-muted-foreground">{course.instructorTitle}</p>
                </div>
              </div>
            </div>

            {/* Right — Enroll card */}
            <div className="border border-border rounded-lg p-6 flex flex-col gap-5 bg-card">
              <div className="flex flex-wrap gap-1.5">
                {course.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded border border-border text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>

              <Separator />

              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                <li className="flex items-center justify-between">
                  <span>Duration</span>
                  <span className="font-medium text-foreground">{course.duration}</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Lessons</span>
                  <span className="font-medium text-foreground">{totalLessons}</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Level</span>
                  <span className="font-medium text-foreground">{course.level}</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Students</span>
                  <span className="font-medium text-foreground">{course.students.toLocaleString()}</span>
                </li>
              </ul>

              <Separator />

              {isEnrolled ? (
                <Button render={<Link href="/dashboard" />} className="w-full">
                  Go to dashboard
                </Button>
              ) : (
                <Button className="w-full" onClick={handleEnroll}>
                  {user ? "Enroll for free" : "Sign up to enroll"}
                </Button>
              )}

              {!user && (
                <p className="text-xs text-center text-muted-foreground">
                  Already have an account?{" "}
                  <Link href="/login" className="text-foreground underline underline-offset-4">
                    Sign in
                  </Link>
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Description */}
        <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-[1fr_320px] gap-10">
          <div>
            <h2 className="text-xl font-bold text-foreground mb-3">About this course</h2>
            <p className="text-muted-foreground leading-relaxed">{course.description}</p>

            <Separator className="my-8" />

            {/* Curriculum */}
            <h2 className="text-xl font-bold text-foreground mb-4">Curriculum</h2>
            <Accordion type="multiple" className="border border-border rounded-lg overflow-hidden divide-y divide-border">
              {course.modules.map((mod) => (
                <AccordionItem key={mod.id} value={mod.id} className="border-0">
                  <AccordionTrigger className="px-5 py-4 hover:bg-accent transition-colors text-left font-semibold text-sm">
                    {mod.title}
                    <span className="ml-auto mr-4 text-xs text-muted-foreground font-normal shrink-0">
                      {mod.lessons.length} lessons
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-0">
                    <ul className="divide-y divide-border border-t border-border">
                      {mod.lessons.map((lesson) => (
                        <li
                          key={lesson.id}
                          className="flex items-center justify-between px-5 py-3 text-sm text-muted-foreground"
                        >
                          <span>{lesson.title}</span>
                          <span className="text-xs shrink-0 ml-4">{lesson.duration}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
