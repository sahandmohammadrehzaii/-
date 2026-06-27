import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { getDb } from '@/lib/db'

type LoginBody = {
  email?: string
  password?: string
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as LoginBody

    const email = body.email?.trim().toLowerCase()
    const password = body.password

    console.log('[LOGIN_API] Request received', { email })

    if (!email || !password) {
      console.log('[LOGIN_API] Missing email or password')

      return NextResponse.json(
        { success: false, error: 'Email and password are required.' },
        { status: 400 }
      )
    }

    const db = await getDb()

    const [rows] = await db.query(
      `
      SELECT id, name, email, password_hash, is_blocked
      FROM users
      WHERE email = ?
      LIMIT 1
      `,
      [email]
    )

    const users = rows as Array<{
      id: number
      name: string
      email: string
      password_hash: string
      is_blocked: number | boolean
    }>

    const user = users[0]

    console.log('[LOGIN_API] User found:', !!user)

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password.' },
        { status: 401 }
      )
    }

    if (Boolean(user.is_blocked)) {
      return NextResponse.json(
        { success: false, error: 'Your account is blocked.' },
        { status: 403 }
      )
    }

    console.log('[LOGIN_API] Stored hash:', user.password_hash)

    if (!user.password_hash) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password.' },
        { status: 401 }
      )
    }

    const isValidPassword = await bcrypt.compare(password, user.password_hash)

    console.log('[LOGIN_API] Password valid:', isValidPassword)

    if (!isValidPassword) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password.' },
        { status: 401 }
      )
    }

    const response = NextResponse.json({
      success: true,
      message: 'Login successful.',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    })

    response.cookies.set({
      name: 'auth_token',
      value: String(user.id),
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    })

    console.log('[LOGIN_API] Cookie set for user:', user.id)

    return response
  } catch (error) {
    console.error('[LOGIN_API] Error:', error)

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Login failed.',
      },
      { status: 500 }
    )
  }
}
