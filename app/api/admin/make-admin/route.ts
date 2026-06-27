import { NextResponse } from "next/server"
import { getDb } from "@/lib/db"

export async function POST(req: Request) {
  try {
    const { userId } = await req.json()

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: "userId is required",
        },
        { status: 400 }
      )
    }

    const db = await getDb()

    await db.query(
      `
      INSERT INTO user_roles (user_id, role)
      VALUES (?, 'admin')
      ON DUPLICATE KEY UPDATE role = 'admin'
      `,
      [userId]
    )

    return NextResponse.json({
      success: true,
      message: "User promoted to admin",
    })
  } catch (error) {
    console.error("make admin error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to make admin",
      },
      { status: 500 }
    )
  }
}
