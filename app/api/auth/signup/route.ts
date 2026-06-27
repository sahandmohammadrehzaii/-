import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { getDb } from '@/lib/db'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const name = String(body?.name ?? '').trim()
    const email = String(body?.email ?? '').trim().toLowerCase()
    const password = String(body?.password ?? '')

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, error: 'All fields are required.' },
        { status: 400 }
      )
    }

    if (password.length < 8) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 8 characters.' },
        { status: 400 }
      )
    }

    const db = await getDb()

    const [existingRows] = await db.query(
      `
      SELECT id
      FROM users
      WHERE email = ?
      LIMIT 1
      `,
      [email]
    )

    const existingUsers = existingRows as Array<{ id: number }>

    if (existingUsers.length > 0) {
      return NextResponse.json(
        { success: false, error: 'Email already exists.' },
        { status: 409 }
      )
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const [result] = await db.query(
      `
      INSERT INTO users (name, email, password_hash)
      VALUES (?, ?, ?)
      `,
      [name, email, hashedPassword]
    )

    const insertResult = result as { insertId: number }
    const userId = insertResult.insertId

    const response = NextResponse.json({
      success: true,
      message: 'Account created successfully.',
      user: {
        id: userId,
        name,
        email,
      },
    })

    response.cookies.set({
      name: 'auth_token',
      value: String(userId),
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    })

    return response
  } catch (error) {
    console.error('[AUTH_SIGNUP_POST]', error)

    return NextResponse.json(
      { success: false, error: 'Internal server error.' },
      { status: 500 }
    )
  }
}
