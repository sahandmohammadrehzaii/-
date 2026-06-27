'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Courses', href: '/courses' },
  { label: 'Curriculum', href: '/#curriculum' },
  { label: 'Instructors', href: '/#instructors' },
  { label: 'FAQ', href: '/#faq' },
]

export function Navbar() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [open, setOpen] = useState(false)

  const initials = user
    ? user.name
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : ''

  const profileImageUrl = user?.profileImageUrl?.trim() || null

  async function handleLogout() {
    await logout()
    setOpen(false)
    router.push('/')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="shrink-0 text-sm font-bold uppercase tracking-widest text-foreground"
        >
          Learn.
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    aria-label="Open user menu"
                    className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                }
              >
                <Avatar className="size-8 cursor-pointer overflow-hidden">
                  {profileImageUrl ? (
                    <AvatarImage src={profileImageUrl} alt={user.name} />
                  ) : null}

                  <AvatarFallback className="bg-foreground text-xs font-bold text-background">
                    {initials}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-48">
                <div className="px-2 py-1.5">
                  <p className="truncate text-sm font-medium text-foreground">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                </div>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={() => router.push('/dashboard')}>
                  Dashboard
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => router.push('/courses')}>
                  Browse courses
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => router.push('/profile')}>
                  Profile
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  className="cursor-pointer text-destructive focus:text-destructive"
                  onClick={handleLogout}
                >
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                render={<Link href="/login" />}
                variant="ghost"
                size="sm"
                className="rounded-none text-xs uppercase tracking-widest"
              >
                Sign in
              </Button>

              <Button
                render={<Link href="/signup" />}
                size="sm"
                className="rounded-none px-5 text-xs uppercase tracking-widest"
              >
                Sign up
              </Button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />

          <button
            type="button"
            className="text-foreground"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="flex flex-col gap-4 border-t border-border bg-background px-6 pb-6 pt-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-xs font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}

          {user && (
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="text-xs font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              Dashboard
            </Link>
          )}

          <Separator className="my-1" />

          {user ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Avatar className="size-10 overflow-hidden">
                  {profileImageUrl ? (
                    <AvatarImage src={profileImageUrl} alt={user.name} />
                  ) : null}

                  <AvatarFallback className="bg-foreground text-xs font-bold text-background">
                    {initials}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Button
                  render={<Link href="/profile" onClick={() => setOpen(false)} />}
                  variant="outline"
                  size="sm"
                  className="w-full rounded-none text-xs uppercase tracking-widest"
                >
                  Profile
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full rounded-none text-xs uppercase tracking-widest text-destructive hover:text-destructive"
                  onClick={handleLogout}
                >
                  Sign out
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <Button
                render={<Link href="/login" onClick={() => setOpen(false)} />}
                variant="outline"
                size="sm"
                className="w-full rounded-none text-xs uppercase tracking-widest"
              >
                Sign in
              </Button>

              <Button
                render={<Link href="/signup" onClick={() => setOpen(false)} />}
                size="sm"
                className="w-full rounded-none text-xs uppercase tracking-widest"
              >
                Sign up
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  )
}
