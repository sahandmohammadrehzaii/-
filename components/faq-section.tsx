import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    q: "Do I need prior experience to enroll?",
    a: "Our Full-Stack Web Dev course is designed for complete beginners — no prior coding experience required. For React Patterns and API Design, a basic understanding of JavaScript is recommended. Each course page lists the prerequisites clearly.",
  },
  {
    q: "How much time do I need each week?",
    a: "Plan for 10–15 hours per week. This includes video lessons, readings, and project work. Cohorts run for a fixed duration but all lesson recordings remain accessible indefinitely after the cohort ends.",
  },
  {
    q: "Is there live interaction with instructors?",
    a: "Yes. Every cohort includes weekly live Q&A sessions, a private Discord community with instructor participation, and async code reviews on your project submissions.",
  },
  {
    q: "What do I get when I finish?",
    a: "A completion certificate, a portfolio-ready project you built throughout the course, and lifetime access to all course materials and community updates.",
  },
  {
    q: "What is the refund policy?",
    a: "We offer a full refund within the first 14 days of your cohort starting, no questions asked. If you are not satisfied after two weeks of genuine effort, we will also work with you on a partial refund.",
  },
  {
    q: "Can my employer pay for the course?",
    a: "Yes. We provide invoices suitable for expense reimbursement. Many of our students have their tuition covered by employer learning budgets. Contact us and we will send the paperwork you need.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="border-t border-border py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          {/* Heading */}
          <div className="md:col-span-4">
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">Questions</p>
            <h2 className="font-black text-5xl md:text-6xl uppercase text-foreground font-sans leading-none text-balance">
              FAQ
            </h2>
          </div>

          {/* Accordion */}
          <div className="md:col-span-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-border">
                  <AccordionTrigger className="text-sm font-semibold text-foreground uppercase tracking-wide text-left hover:no-underline py-6">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
