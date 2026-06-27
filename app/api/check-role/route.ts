import { NextResponse } from "next/server"
import { getCurrentUserRolesFromDb } from "@/lib/admin-access"
import { isRole } from "@/lib/roles"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const role = searchParams.get("role")
    const roles = await getCurrentUserRolesFromDb()

    if (!role) {
      return NextResponse.json({
        success: true,
        roles,
      })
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

    return NextResponse.json({
      success: true,
      role,
      hasRole: roles.includes(role),
      roles,
    })
  } catch (error) {
    console.error("check role error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to check role",
      },
      { status: 500 }
    )
  }
}
