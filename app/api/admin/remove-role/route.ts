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
      DELETE FROM user_roles
      WHERE user_id = ? AND role = ?
      `,
      [userId, role]
    )

    return NextResponse.json({
      success: true,
      message: `Role "${role}" removed successfully`,
    })
  } catch (error) {
    console.error("remove role error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to remove role",
      },
      { status: 500 }
    )
  }
}
