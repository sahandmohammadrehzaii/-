// app/api/admin/users/route.ts
import { NextResponse } from "next/server"
import { getDb } from "@/lib/db"
import { hasAdminAccessFromDb } from "@/lib/admin-access"

export async function GET(req: Request) {
  try {
    // بررسی سطح دسترسی ادمین
    if (!(await hasAdminAccessFromDb())) {
      return NextResponse.json(
        { success: false, error: "Forbidden" },
        { status: 403 }
      )
    }

    const { searchParams } = new URL(req.url)
    const search = (searchParams.get("search") || "").trim()

    const db = await getDb()
    const searchValue = `%${search}%`

    // کوئری فقط برای خواندن اطلاعات کاربران
    const [rows] = await db.query(
      `
      SELECT 
        u.id,
        u.name,
        u.email,
        u.age,
        u.birth_date,
        u.phone,
        u.national_code,
        u.profile_image_url,
        u.is_blocked,
        u.created_at,
        u.updated_at,
        GROUP_CONCAT(ur.role ORDER BY ur.role SEPARATOR ',') AS roles
      FROM users u
      LEFT JOIN user_roles ur
        ON u.id = ur.user_id
      WHERE
        CAST(u.id AS CHAR) LIKE ?
        OR COALESCE(u.name, '') LIKE ?
        OR COALESCE(u.email, '') LIKE ?
        OR COALESCE(u.phone, '') LIKE ?
      GROUP BY
        u.id,
        u.name,
        u.email,
        u.age,
        u.birth_date,
        u.phone,
        u.national_code,
        u.profile_image_url,
        u.is_blocked,
        u.created_at,
        u.updated_at
      ORDER BY u.id DESC
      `
      ,
      [searchValue, searchValue, searchValue, searchValue]
    )

    const users = Array.isArray(rows)
      ? rows.map((row: any) => {
          const parsedRoles =
            typeof row.roles === "string" && row.roles.trim() !== ""
              ? row.roles
                  .split(",")
                  .map((role: string) => role.trim())
                  .filter(Boolean)
              : []

          return {
            id: row.id,
            name: row.name,
            email: row.email,
            age: row.age,
            birth_date: row.birth_date,
            phone: row.phone,
            national_code: row.national_code,
            profile_image_url: row.profile_image_url,
            is_blocked: Boolean(row.is_blocked),
            created_at: row.created_at,
            updated_at: row.updated_at,
            roles: parsedRoles,
          }
        })
      : []

    return NextResponse.json({
      success: true,
      users,
    })
  } catch (error) {
    console.error("get users error:", error)

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to get users",
      },
      { status: 500 }
    )
  }
}
