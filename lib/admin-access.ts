import { cookies } from "next/headers"
import { notFound } from "next/navigation"
import { getDb } from "@/lib/db"
import { type Role, isRole } from "@/lib/roles"

type AuthCookie = {
  id: number
  roles?: Role[]
}

function parseUserIdFromAuthToken(value: string | undefined): number | null {
  if (!value) return null

  const decoded = decodeURIComponent(value)

  if (/^\d+$/.test(decoded)) {
    return Number(decoded)
  }

  try {
    const parsed = JSON.parse(decoded) as AuthCookie

    if (parsed && Number.isInteger(parsed.id)) {
      return parsed.id
    }

    return null
  } catch {
    return null
  }
}

export async function getCurrentUserRolesFromDb(): Promise<Role[]> {
  const cookieStore = await cookies()
  const authToken = cookieStore.get("auth_token")?.value

  const userId = parseUserIdFromAuthToken(authToken)

  if (!userId) {
    return []
  }

  const db = await getDb()

  const [rows] = await db.query(
    `
    SELECT ur.role
    FROM users u
    INNER JOIN user_roles ur
      ON ur.user_id = u.id
    WHERE u.id = ?
      AND u.is_blocked = 0
    `,
    [userId]
  )

  const roleRows = rows as Array<{ role: string }>

  const roles = roleRows
    .map((row) => row.role)
    .filter(isRole)

  return roles
}

export async function hasAdminAccessFromDb() {
  const roles = await getCurrentUserRolesFromDb()

  return roles.includes("admin")
}

export async function requireAdminFromDb() {
  const roles = await getCurrentUserRolesFromDb()

  if (!roles.includes("admin")) {
    notFound()
  }

  return true
}
