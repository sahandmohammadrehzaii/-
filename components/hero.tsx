import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-14 overflow-hidden">
      {/* Grid lines decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-border opacity-40" />
        <div className="absolute left-3/4 top-0 bottom-0 w-px bg-border opacity-40" />
        <div className="absolute top-1/3 left-0 right-0 h-px bg-border opacity-40" />
        <div className="absolute top-2/3 left-0 right-0 h-px bg-border opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        {/* Badge */}
        <div className="mb-8">
          <Badge variant="outline" className="text-xs tracking-widest uppercase rounded-none border-border text-muted-foreground px-3 py-1">
            New Cohort — September 2025
          </Badge>
        </div>

        {/* Headline */}
        <div className="max-w-5xl">
          <h1 className="font-sans font-black text-[clamp(3rem,10vw,9rem)] leading-none tracking-tight text-foreground text-balance uppercase">
            Build
            <br />
            <span className="text-outline">
              Real
            </span>{" "}
            Skills.
          </h1>
        </div>

        {/* Subtext */}
        <p className="mt-10 max-w-xl text-base leading-relaxed text-muted-foreground font-sans">
          Structured, project-driven courses for developers and designers who want to go from
          beginner to production-ready — without the fluff.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap gap-4 items-center">
          <Button
            render={<Link href="/courses" />}
            size="lg"
            className="text-xs tracking-widest uppercase rounded-none px-8 h-12"
          >
            Browse Courses
            <ArrowRight size={14} data-icon="inline-end" />
          </Button>
          <Button
            render={<Link href="/#curriculum" />}
            variant="outline"
            size="lg"
            className="text-xs tracking-widest uppercase rounded-none px-8 h-12 border-border text-foreground hover:bg-secondary"
          >
            View Curriculum
          </Button>
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px border border-border">
          {[
            { num: "12,400+", label: "Students" },
            { num: "48", label: "Lessons" },
            { num: "4.9", label: "Rating" },
            { num: "100%", label: "Project-based" },
          ].map((stat) => (
            <div key={stat.label} className="bg-card px-6 py-8 flex flex-col gap-1">
              <span className="font-black text-4xl md:text-5xl text-foreground font-sans leading-none">
                {stat.num}
              </span>
              <span className="text-xs tracking-widest uppercase text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
