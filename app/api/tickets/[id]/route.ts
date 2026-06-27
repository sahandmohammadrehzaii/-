import { NextRequest, NextResponse } from "next/server";
import { dbPool, initializeDatabase } from "@/lib/db-init";

export const runtime = "nodejs";

// تعریف تایپ پارامترها به صورت Promise برای سازگاری با Next.js 15/16
type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  req: NextRequest,
  context: RouteContext
) {
  try {
    await initializeDatabase();

    // ۱. حتماً params باید await شود
    const { id } = await context.params;

    console.log("Received ID on Server:", id);

    // ۲. بررسی معتبر بودن فرمت شناسه (فقط عدد)
    if (!id || !/^\d+$/.test(id)) {
      return NextResponse.json(
        { success: false, error: "شناسه تیکت نامعتبر است." },
        { status: 400 }
      );
    }

    const ticketId = Number(id);

    // ۳. کوئری به دیتابیس
    const [rows] = await dbPool.execute(
      "SELECT * FROM tickets WHERE id = ?",
      [ticketId]
    );

    const tickets = rows as any[];

    if (tickets.length === 0) {
      return NextResponse.json(
        { success: false, error: "تیکت یافت نشد." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      ticket: tickets[0],
    });

  } catch (error) {
    console.error("Database error during fetching ticket:", error);
    return NextResponse.json(
      { success: false, error: "خطای سرور در دریافت تیکت." },
      { status: 500 }
    );
  }
}
