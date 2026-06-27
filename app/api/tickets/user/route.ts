// app/api/tickets/user/route.ts
import { NextResponse } from "next/server";
import { initializeDatabase, dbPool } from "@/lib/db-init";

// در سیستم نهایی، این مقدار باید از سشن کاربر لاگین شده گرفته شود
const TEMP_USER_ID = "1"; 

export async function GET(request: Request) {
  try {
    await initializeDatabase();

    // دریافت تیکت‌ها بر اساس user_id و مرتب‌سازی بر اساس زمان ایجاد (جدیدترین‌ها اول)
    const [rows] = await dbPool.execute(
      `SELECT id, title, description, priority, status, image_url, created_at 
       FROM tickets 
       WHERE user_id = ? 
       ORDER BY created_at DESC`,
      [TEMP_USER_ID]
    );

    return NextResponse.json({
      success: true,
      tickets: rows,
    });
  } catch (error) {
    console.error("Fetch user tickets error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch tickets." },
      { status: 500 }
    );
  }
}
