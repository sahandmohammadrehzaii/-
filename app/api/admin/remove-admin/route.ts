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
      DELETE FROM user_roles
      WHERE user_id = ? AND role = 'admin'
      `,
      [userId]
    )

    return NextResponse.json({
      success: true,
      message: "Admin role removed successfully",
    })
  } catch (error) {
    console.error("remove admin error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to remove admin role",
      },
      { status: 500 }
    )
  }
}
