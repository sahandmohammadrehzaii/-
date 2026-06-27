import { NextResponse } from "next/server"
import { getDb } from "@/lib/db"

export async function GET() {
  try {
    const db = await getDb()

    const [rows] = await db.query(
      `
      SELECT TABLE_NAME
      FROM information_schema.TABLES
      WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'user_roles'
      `
    )

    const tableExists = Array.isArray(rows) && rows.length > 0

    return NextResponse.json({
      success: true,
      exists: tableExists,
    })
  } catch (error) {
    console.error("check user_roles table error:", error)

    return NextResponse.json(
      {
        success: false,
        exists: false,
        error: "Failed to check user_roles table",
      },
      { status: 500 }
    )
  }
}

export async function POST() {
  try {
    const db = await getDb()

    await db.query(`
      CREATE TABLE IF NOT EXISTS user_roles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        role VARCHAR(50) NOT NULL DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY unique_user_role (user_id, role),
        INDEX idx_user_roles_user_id (user_id)
      )
    `)

    return NextResponse.json({
      success: true,
      message: "user_roles table initialized",
    })
  } catch (error) {
    console.error("init-roles error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to initialize roles table",
      },
      { status: 500 }
    )
  }
}
