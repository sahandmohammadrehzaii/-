import { Badge } from "@/components/ui/badge"

const pillars = [
  { title: "Project-first", body: "Every concept is immediately applied in a real project. No slides without code." },
  { title: "Senior-led", body: "Instructors are working engineers and designers — not just teachers." },
  { title: "Community", body: "Private cohort Discord, code reviews, and weekly live sessions included." },
]

const instructors = [
  { name: "Alex Chen", role: "Lead Instructor", specialty: "Full-Stack" },
  { name: "Mara Silva", role: "Curriculum Lead", specialty: "React & Next.js" },
  { name: "Jin Park", role: "Instructor", specialty: "Backend & APIs" },
  { name: "Sana Okafor", role: "Instructor", specialty: "UI Engineering" },
]

export function AboutSection() {
  return (
    <section id="instructors" className="border-t border-border py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Two-column intro */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
          <div>
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">Why Learn Here</p>
            <h2 className="font-black text-5xl md:text-6xl uppercase text-foreground font-sans leading-none text-balance">
              Built by Practitioners.
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-6">
            <p className="text-base leading-relaxed text-muted-foreground">
              Every course is created by engineers who ship real products daily. We don&apos;t teach
              theory — we teach the exact workflows, tools, and patterns used in professional teams.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Our cohort model keeps class sizes small so you get genuine feedback on your code,
              not just automated grading.
            </p>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border mb-px">
          {pillars.map((v) => (
            <div key={v.title} className="bg-background p-8 flex flex-col gap-4">
              <h3 className="font-black text-xl uppercase text-foreground font-sans">{v.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>

        {/* Instructors */}
        <div className="mt-20">
          <p className="text-xs tracking-widest uppercase text-muted-foreground mb-8">Instructors</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
            {instructors.map((member) => (
              <div key={member.name} className="bg-background p-6 flex flex-col gap-3">
                {/* Avatar placeholder */}
                <div className="size-16 bg-secondary border border-border" />
                <div>
                  <p className="font-semibold text-sm text-foreground">{member.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{member.role}</p>
                </div>
                <Badge variant="outline" className="w-fit text-xs rounded-none border-border text-muted-foreground tracking-widest uppercase">
                  {member.specialty}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
