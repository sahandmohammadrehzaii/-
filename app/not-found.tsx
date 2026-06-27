import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-var(--height-navbar)-var(--height-footer))] flex-col items-center justify-center space-y-6 p-8 text-center">
      <br></br>
      <br></br>
      <br></br>
      <h1 className="text-6xl font-bold text-primary md:text-7xl lg:text-8xl">
        404
      </h1>
      <h2 className="text-2xl font-semibold text-foreground md:text-3xl lg:text-4xl">
        Page Not Found
      </h2>
      <p className="text-muted-foreground max-w-md text-lg md:text-xl">
        Oops! The page you are looking for does not exist. It might have been moved or deleted.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input    h-10 px-4 py-2 bg-primary text-primary-foreground "
      >
        Go back to Home
      </Link>
      <br></br>
      <br></br>
      <br></br>
    </div>
  )
}
