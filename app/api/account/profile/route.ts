import { NextResponse } from "next/server"
import { getDb } from "@/lib/db"
import { getCurrentUserId } from "@/lib/auth-user"

type UpdateProfileBody = {
  name?: string
  age?: number | null
  birthDate?: string | null
  phone?: string | null
  nationalCode?: string | null
  profileImageUrl?: string | null
}

export async function GET() {
  try {
    const userId = await getCurrentUserId()

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized." },
        { status: 401 }
      )
    }

    const db = await getDb()

    const [rows] = await db.query(
      `
      SELECT
        id,
        name,
        email,
        age,
        birth_date,
        phone,
        national_code,
        profile_image_url,
        created_at
      FROM users
      WHERE id = ?
      LIMIT 1
      `,
      [userId]
    )

    const users = rows as Array<{
      id: number
      name: string
      email: string
      age: number | null
      birth_date: string | null
      phone: string | null
      national_code: string | null
      profile_image_url: string | null
      created_at: string
    }>

    const user = users[0]

    if (!user) {
      return NextResponse.json(
        { success: false, error: "User not found." },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      profile: {
        id: user.id,
        name: user.name,
        email: user.email,
        age: user.age,
        birthDate: user.birth_date,
        phone: user.phone,
        nationalCode: user.national_code,
        profileImageUrl: user.profile_image_url,
        createdAt: user.created_at,
      },
    })
  } catch (error) {
    console.error("[ACCOUNT_PROFILE_GET]", error)

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to load profile.",
      },
      { status: 500 }
    )
  }
}

export async function PUT(req: Request) {
  try {
    const userId = await getCurrentUserId()

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized." },
        { status: 401 }
      )
    }

    const body = (await req.json()) as UpdateProfileBody

    const name = body.name?.trim()
    const age =
      body.age === null || body.age === undefined || body.age === ""
        ? null
        : Number(body.age)

    const birthDate = body.birthDate?.trim() || null
    const phone = body.phone?.trim() || null
    const nationalCode = body.nationalCode?.trim() || null
    const profileImageUrl = body.profileImageUrl?.trim() || null

    if (!name) {
      return NextResponse.json(
        { success: false, error: "Name is required." },
        { status: 400 }
      )
    }

    if (age !== null && (!Number.isInteger(age) || age < 1 || age > 150)) {
      return NextResponse.json(
        { success: false, error: "Age is invalid." },
        { status: 400 }
      )
    }

    if (birthDate && Number.isNaN(Date.parse(birthDate))) {
      return NextResponse.json(
        { success: false, error: "Birth date is invalid." },
        { status: 400 }
      )
    }

    if (phone && !/^09\d{9}$/.test(phone)) {
      return NextResponse.json(
        { success: false, error: "Phone number is invalid." },
        { status: 400 }
      )
    }

    if (nationalCode && !/^\d{10}$/.test(nationalCode)) {
      return NextResponse.json(
        { success: false, error: "National code must be 10 digits." },
        { status: 400 }
      )
    }

    const db = await getDb()

    await db.query(
      `
      UPDATE users
      SET
        name = ?,
        age = ?,
        birth_date = ?,
        phone = ?,
        national_code = ?,
        profile_image_url = ?
      WHERE id = ?
      `,
      [name, age, birthDate, phone, nationalCode, profileImageUrl, userId]
    )

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully.",
    })
  } catch (error) {
    console.error("[ACCOUNT_PROFILE_PUT]", error)

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to update profile.",
      },
      { status: 500 }
    )
  }
}
