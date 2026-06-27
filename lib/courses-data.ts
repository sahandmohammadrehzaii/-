export type Lesson = {
  id: string
  title: string
  duration: string
}

export type Module = {
  id: string
  title: string
  lessons: Lesson[]
}

export type Course = {
  id: string
  slug: string
  title: string
  tagline: string
  description: string
  instructor: string
  instructorTitle: string
  level: "Beginner" | "Intermediate" | "Advanced"
  duration: string
  lessons: number
  students: number
  rating: number
  tags: string[]
  modules: Module[]
}

export const COURSES: Course[] = [
  {
    id: "1",
    slug: "full-stack-nextjs",
    title: "Full-Stack Next.js",
    tagline: "Build production-grade apps from scratch",
    description:
      "Master the complete Next.js App Router stack — server components, server actions, API routes, auth patterns, and deployment. You'll build three real-world projects by the end.",
    instructor: "Alex Morgan",
    instructorTitle: "Senior Engineer at Vercel",
    level: "Intermediate",
    duration: "18h 30m",
    lessons: 64,
    students: 4821,
    rating: 4.9,
    tags: ["Next.js", "React", "TypeScript", "Tailwind"],
    modules: [
      {
        id: "m1",
        title: "Getting Started",
        lessons: [
          { id: "l1", title: "Course overview & project setup", duration: "8m" },
          { id: "l2", title: "Next.js 16 fundamentals", duration: "14m" },
          { id: "l3", title: "File-based routing deep dive", duration: "18m" },
        ],
      },
      {
        id: "m2",
        title: "Server Components & Data Fetching",
        lessons: [
          { id: "l4", title: "React Server Components explained", duration: "22m" },
          { id: "l5", title: "Async components and Suspense", duration: "17m" },
          { id: "l6", title: "Fetching and caching strategies", duration: "25m" },
        ],
      },
      {
        id: "m3",
        title: "Server Actions & Mutations",
        lessons: [
          { id: "l7", title: "Intro to Server Actions", duration: "19m" },
          { id: "l8", title: "Forms with useActionState", duration: "21m" },
          { id: "l9", title: "Optimistic updates", duration: "16m" },
        ],
      },
      {
        id: "m4",
        title: "Authentication & Deployment",
        lessons: [
          { id: "l10", title: "Auth patterns with Better Auth", duration: "30m" },
          { id: "l11", title: "Middleware & protected routes", duration: "20m" },
          { id: "l12", title: "Deploying to Vercel", duration: "15m" },
        ],
      },
    ],
  },
  {
    id: "2",
    slug: "ui-engineering",
    title: "UI Engineering",
    tagline: "Design systems, components & accessibility",
    description:
      "Learn how to build robust, accessible design systems from the ground up using shadcn/ui, Tailwind CSS, and Radix primitives. Cover theming, variants, and component architecture.",
    instructor: "Priya Nair",
    instructorTitle: "Design Systems Lead at Figma",
    level: "Intermediate",
    duration: "12h 15m",
    lessons: 48,
    students: 3104,
    rating: 4.8,
    tags: ["shadcn/ui", "Tailwind", "Radix", "Accessibility"],
    modules: [
      {
        id: "m1",
        title: "Design Token Foundations",
        lessons: [
          { id: "l1", title: "What are design tokens?", duration: "10m" },
          { id: "l2", title: "CSS variables and themes", duration: "18m" },
          { id: "l3", title: "Dark mode strategies", duration: "14m" },
        ],
      },
      {
        id: "m2",
        title: "Component Architecture",
        lessons: [
          { id: "l4", title: "Compound components pattern", duration: "20m" },
          { id: "l5", title: "Polymorphic components with asChild", duration: "22m" },
          { id: "l6", title: "Variants with cva()", duration: "17m" },
        ],
      },
      {
        id: "m3",
        title: "Accessibility Deep Dive",
        lessons: [
          { id: "l7", title: "ARIA roles and attributes", duration: "25m" },
          { id: "l8", title: "Keyboard navigation", duration: "19m" },
          { id: "l9", title: "Screen reader testing", duration: "21m" },
        ],
      },
    ],
  },
  {
    id: "3",
    slug: "react-patterns",
    title: "React Patterns",
    tagline: "Advanced composition and state management",
    description:
      "Go beyond the basics. This course covers advanced React 19 patterns — context architecture, concurrent features, custom hooks, code splitting, and performance profiling.",
    instructor: "Sam Torres",
    instructorTitle: "Staff Engineer at Meta",
    level: "Advanced",
    duration: "10h 45m",
    lessons: 39,
    students: 2567,
    rating: 4.9,
    tags: ["React 19", "Hooks", "Performance", "TypeScript"],
    modules: [
      {
        id: "m1",
        title: "Composition Patterns",
        lessons: [
          { id: "l1", title: "Render props vs hooks", duration: "15m" },
          { id: "l2", title: "Compound components revisited", duration: "18m" },
          { id: "l3", title: "Inversion of control", duration: "20m" },
        ],
      },
      {
        id: "m2",
        title: "Concurrent React",
        lessons: [
          { id: "l4", title: "useTransition and Suspense", duration: "22m" },
          { id: "l5", title: "useDeferredValue patterns", duration: "16m" },
          { id: "l6", title: "Streaming SSR", duration: "24m" },
        ],
      },
    ],
  },
  {
    id: "4",
    slug: "api-design",
    title: "API Design",
    tagline: "REST, tRPC & type-safe backends",
    description:
      "Design clean, scalable APIs — from RESTful conventions and OpenAPI specs to end-to-end type-safe stacks with tRPC and Zod validation. Includes real project walkthroughs.",
    instructor: "Jordan Lee",
    instructorTitle: "Backend Architect at Stripe",
    level: "Intermediate",
    duration: "9h 20m",
    lessons: 35,
    students: 1893,
    rating: 4.7,
    tags: ["REST", "tRPC", "Zod", "Node.js"],
    modules: [
      {
        id: "m1",
        title: "REST Fundamentals",
        lessons: [
          { id: "l1", title: "Resource modeling", duration: "14m" },
          { id: "l2", title: "HTTP verbs and status codes", duration: "11m" },
          { id: "l3", title: "OpenAPI spec writing", duration: "22m" },
        ],
      },
      {
        id: "m2",
        title: "Type-Safe APIs with tRPC",
        lessons: [
          { id: "l4", title: "tRPC setup and routers", duration: "19m" },
          { id: "l5", title: "Input validation with Zod", duration: "17m" },
          { id: "l6", title: "Integrating with Next.js", duration: "23m" },
        ],
      },
    ],
  },
  {
    id: "5",
    slug: "typescript-mastery",
    title: "TypeScript Mastery",
    tagline: "From basics to advanced type gymnastics",
    description:
      "A complete TypeScript course covering generics, utility types, template literal types, declaration merging, and writing type-safe libraries. Suitable for engineers who know JS well.",
    instructor: "Alex Morgan",
    instructorTitle: "Senior Engineer at Vercel",
    level: "Beginner",
    duration: "8h 10m",
    lessons: 31,
    students: 5340,
    rating: 4.8,
    tags: ["TypeScript", "Generics", "Types", "JavaScript"],
    modules: [
      {
        id: "m1",
        title: "TypeScript Foundations",
        lessons: [
          { id: "l1", title: "Types vs interfaces", duration: "12m" },
          { id: "l2", title: "Union and intersection types", duration: "15m" },
          { id: "l3", title: "Narrowing and type guards", duration: "18m" },
        ],
      },
      {
        id: "m2",
        title: "Generics & Utility Types",
        lessons: [
          { id: "l4", title: "Writing generic functions", duration: "20m" },
          { id: "l5", title: "Built-in utility types", duration: "16m" },
          { id: "l6", title: "Conditional types", duration: "22m" },
        ],
      },
    ],
  },
  {
    id: "6",
    slug: "devops-for-developers",
    title: "DevOps for Developers",
    tagline: "CI/CD, Docker & cloud deployment",
    description:
      "Every developer needs to understand deployment. This course covers Docker, GitHub Actions, environment management, monitoring, and deploying full-stack apps to AWS and Vercel.",
    instructor: "Jordan Lee",
    instructorTitle: "Backend Architect at Stripe",
    level: "Beginner",
    duration: "11h 40m",
    lessons: 42,
    students: 2211,
    rating: 4.6,
    tags: ["Docker", "CI/CD", "GitHub Actions", "AWS"],
    modules: [
      {
        id: "m1",
        title: "Containers with Docker",
        lessons: [
          { id: "l1", title: "What is Docker?", duration: "10m" },
          { id: "l2", title: "Writing Dockerfiles", duration: "18m" },
          { id: "l3", title: "Docker Compose for local dev", duration: "22m" },
        ],
      },
      {
        id: "m2",
        title: "CI/CD Pipelines",
        lessons: [
          { id: "l4", title: "GitHub Actions basics", duration: "16m" },
          { id: "l5", title: "Automated testing in CI", duration: "20m" },
          { id: "l6", title: "Deploy on push to main", duration: "18m" },
        ],
      },
    ],
  },
]

export function getCourseBySlug(slug: string): Course | undefined {
  return COURSES.find((c) => c.slug === slug)
}
