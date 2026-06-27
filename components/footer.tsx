import Link from "next/link"
import { Separator } from "@/components/ui/separator"

const footerLinks: Record<string, { label: string; href: string }[]> = {
  Courses: [
    { label: "Full-Stack Next.js", href: "/courses/full-stack-nextjs" },
    { label: "UI Engineering", href: "/courses/ui-engineering" },
    { label: "React Patterns", href: "/courses/react-patterns" },
    { label: "API Design", href: "/courses/api-design" },
  ],
  Learn: [
    { label: "All Courses", href: "/courses" },
    { label: "Curriculum", href: "/#curriculum" },
    { label: "Instructors", href: "/#instructors" },
    { label: "FAQ", href: "/#faq" },
  ],
  Account: [
    { label: "Sign up", href: "/signup" },
    { label: "Sign in", href: "/login" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Profile", href: "/profile" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 flex flex-col gap-4">
            <span className="font-bold text-sm tracking-widest uppercase text-foreground font-sans">
              Learn.
            </span>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              Project-driven courses for developers and designers who want to ship real things.
            </p>
            <p className="text-xs text-muted-foreground">Remote — Worldwide</p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group} className="md:col-span-2 col-span-1 flex flex-col gap-4">
              <p className="text-xs tracking-widest uppercase text-muted-foreground font-semibold">{group}</p>
              <ul className="flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Learn. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="/legal/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="/legal/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
