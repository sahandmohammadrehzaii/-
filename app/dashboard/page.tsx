import { cookies } from 'next/headers'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Card } from '@/components/ui/card'
import { getDb } from '@/lib/db'

type UserRow = {
  id: number
  name: string
  email: string
  profile_image_url?: string | null
}

function parseUserIdFromAuthToken(value: string | undefined): number | null {
  if (!value) return null

  const decoded = decodeURIComponent(value)

  if (/^\d+$/.test(decoded)) {
    return Number(decoded)
  }

  try {
    const parsed = JSON.parse(decoded) as { id?: number }
    return Number.isInteger(parsed?.id) ? Number(parsed.id) : null
  } catch {
    return null
  }
}

async function getCurrentUser() {
  const cookieStore = await cookies()
  const authToken = cookieStore.get('auth_token')?.value
  const userId = parseUserIdFromAuthToken(authToken)

  if (!userId) return null

  const db = await getDb()

  const [rows] = await db.query(
    `
    SELECT id, name, email, profile_image_url
    FROM users
    WHERE id = ?
    LIMIT 1
    `,
    [userId]
  )

  const users = rows as UserRow[]
  return users[0] ?? null
}

export default async function DashboardPage() {
  const user = await getCurrentUser()

  if (!user) {
    notFound()
  }

  return (
    <main className="container mx-auto max-w-5xl p-6 md:py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          Welcome back, {user.name.split(' ')[0]}.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <Card className="flex flex-col items-center p-6 text-center md:col-span-4">
          <Avatar className="mb-4 h-20 w-20">
            <AvatarImage src={user.profile_image_url ?? undefined} className="object-cover" />
            <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>

          <h2 className="text-lg font-semibold">{user.name}</h2>
          <p className="mb-6 text-sm text-muted-foreground">{user.email}</p>

          <Link
            href="/dashboard/profile"
            className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Edit Profile
          </Link>
        </Card>

        <div className="space-y-4 md:col-span-8">
          <h3 className="text-lg font-semibold">Quick Actions</h3>

          {[
            { title: 'Tickets', desc: 'Send your problem until it is solved.', href: '/tickets' },
            { title: 'Account Settings', desc: 'Update account preferences', href: '/dashboard/settings' },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="block group">
              <Card className="flex items-center justify-between p-4 transition-colors hover:bg-muted/50">
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
