import { Button } from "@/components/ui/button"
import { ArrowUpRight } from "lucide-react"

export function ContactSection() {
  return (
    <section className="border-t border-border bg-primary text-primary-foreground py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-12">
          {/* Text */}
          <div className="max-w-2xl">
            <p className="text-xs tracking-widest uppercase text-primary-foreground/50 mb-6">
              Next Cohort — September 2025
            </p>
            <h2 className="font-black text-[clamp(3rem,8vw,7rem)] uppercase leading-none font-sans text-balance text-primary-foreground">
              Start
              <br />
              Learning.
            </h2>
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-4">
            <Button
              size="lg"
              variant="outline"
              className="text-xs tracking-widest uppercase rounded-none px-8 h-12 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              Enroll Now
              <ArrowUpRight size={14} data-icon="inline-end" />
            </Button>
            <p className="text-xs text-primary-foreground/50 text-center">
              hello@learn.dev
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
