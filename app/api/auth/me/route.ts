import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

type UserRow = {
  id: number
  name: string
  email: string
  created_at?: string | null
  profile_image_url?: string | null
  is_blocked?: number | boolean
}

function parseUserIdFromAuthToken(value: string | undefined): number | null {
  if (!value) return null

  const decoded = decodeURIComponent(value)

  if (/^\d+$/.test(decoded)) {
    const userId = Number(decoded)
    return Number.isInteger(userId) && userId > 0 ? userId : null
  }

  try {
    const parsed = JSON.parse(decoded) as { id?: number }
    if (Number.isInteger(parsed?.id) && Number(parsed.id) > 0) {
      return Number(parsed.id)
    }
    return null
  } catch {
    return null
  }
}

export async function GET() {
  try {
    const cookieStore = await cookies()
    const authToken = cookieStore.get('auth_token')?.value
    const userId = parseUserIdFromAuthToken(authToken)

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          user: null,
        },
        { status: 401 }
      )
    }

    const db = await getDb()

    const [rows] = await db.query(
      `
      SELECT id, name, email, created_at, profile_image_url, is_blocked
      FROM users
      WHERE id = ?
      LIMIT 1
      `,
      [userId]
    )

    const users = rows as UserRow[]
    const user = users[0]

    if (!user) {
      const response = NextResponse.json(
        {
          success: false,
          user: null,
        },
        { status: 401 }
      )

      response.cookies.delete('auth_token')
      return response
    }

    if (Boolean(user.is_blocked)) {
      const response = NextResponse.json(
        {
          success: false,
          user: null,
          error: 'Account is blocked.',
        },
        { status: 403 }
      )

      response.cookies.delete('auth_token')
      return response
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.created_at ?? null,
        profileImageUrl: user.profile_image_url ?? null,
      },
    })
  } catch (error) {
    console.error('[AUTH_ME_GET]', error)

    return NextResponse.json(
      {
        success: false,
        user: null,
        error: 'Internal server error.',
      },
      { status: 500 }
    )
  }
}
