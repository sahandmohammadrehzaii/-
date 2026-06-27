import { cookies } from "next/headers"
import { getDb } from "@/lib/db"

export async function getCurrentUserId() {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth_token")?.value

  if (!token) return null

  const userId = Number(token)

  if (!Number.isInteger(userId) || userId <= 0) {
    return null
  }

  const db = await getDb()

  const [rows] = await db.query(
    `
    SELECT id
    FROM users
    WHERE id = ?
      AND is_blocked = 0
    LIMIT 1
    `,
    [userId]
  )

  const users = rows as Array<{ id: number }>

  return users.length > 0 ? userId : null
}
