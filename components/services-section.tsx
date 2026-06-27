import { Separator } from "@/components/ui/separator"
import { ArrowRight } from "lucide-react"

const modules = [
  {
    num: "01",
    title: "Foundations",
    description:
      "Master the building blocks — HTML semantics, CSS layout, JavaScript fundamentals, and how the web actually works under the hood.",
    items: ["HTML & Semantics", "CSS & Flexbox/Grid", "JS Fundamentals", "Browser & Dev Tools"],
  },
  {
    num: "02",
    title: "React & Next.js",
    description:
      "Build modern, reactive UIs with React 19 and ship production-grade applications using the Next.js App Router.",
    items: ["React 19 Patterns", "App Router & RSC", "Data Fetching", "Route Handlers"],
  },
  {
    num: "03",
    title: "Databases & Auth",
    description:
      "Design schemas, write efficient queries, and implement secure authentication flows that hold up in production.",
    items: ["SQL & PostgreSQL", "Drizzle ORM", "Auth with Sessions", "Row-level Security"],
  },
  {
    num: "04",
    title: "Deployment & DevOps",
    description:
      "Take your projects live with CI/CD pipelines, environment management, monitoring, and performance optimisation.",
    items: ["Vercel Deployments", "GitHub Actions", "Environment Vars", "Observability"],
  },
]

export function ServicesSection() {
  return (
    <section id="curriculum" className="border-t border-border py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">What You&apos;ll Learn</p>
          <h2 className="font-black text-5xl md:text-6xl uppercase text-foreground font-sans leading-none text-balance">
            Curriculum
          </h2>
        </div>

        {/* Modules list */}
        <div className="flex flex-col">
          {modules.map((module, i) => (
            <div key={module.num}>
              <div className="group py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start cursor-pointer hover:bg-accent/50 transition-colors -mx-6 px-6">
                {/* Number + Title */}
                <div className="md:col-span-4 flex items-start gap-6">
                  <span className="text-xs font-mono text-muted-foreground mt-1 shrink-0">{module.num}</span>
                  <h3 className="font-black text-2xl md:text-3xl uppercase text-foreground font-sans leading-tight">
                    {module.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="md:col-span-4 text-sm text-muted-foreground leading-relaxed">
                  {module.description}
                </p>

                {/* Items + Arrow */}
                <div className="md:col-span-4 flex items-start justify-between gap-4">
                  <ul className="flex flex-col gap-1">
                    {module.items.map((item) => (
                      <li key={item} className="text-xs text-muted-foreground flex items-center gap-2">
                        <span className="w-1 h-1 bg-muted-foreground rounded-full shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="shrink-0 size-8 border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-colors mt-1">
                    <ArrowRight size={12} />
                  </div>
                </div>
              </div>
              {i < modules.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
