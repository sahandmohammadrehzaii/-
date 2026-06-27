import { NextResponse } from "next/server"
import { getDb } from "@/lib/db"
import { isRole } from "@/lib/roles"

export async function POST(req: Request) {
  try {
    const { userId, role } = await req.json()

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: "userId is required",
        },
        { status: 400 }
      )
    }

    if (!isRole(role)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid role",
        },
        { status: 400 }
      )
    }

    const db = await getDb()

    await db.query(
      `
      INSERT INTO user_roles (user_id, role)
      VALUES (?, ?)
      ON DUPLICATE KEY UPDATE role = VALUES(role)
      `,
      [userId, role]
    )

    return NextResponse.json({
      success: true,
      message: `Role "${role}" assigned successfully`,
    })
  } catch (error) {
    console.error("assign role error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to assign role",
      },
      { status: 500 }
    )
  }
}
