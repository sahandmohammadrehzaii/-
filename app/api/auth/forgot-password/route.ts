import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { randomBytes } from "crypto";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    const db = await getDb();

    // ۱. بررسی وجود کاربر
    const [users]: any = await db.query("SELECT id FROM users WHERE email = ?", [email]);
    if (users.length === 0) {
      // برای امنیت، همیشه پیام موفقیت می‌دهیم تا ایمیل‌ها لو نروند (User Enumeration)
      return NextResponse.json({ success: true });
    }

    // ۲. تولید توکن
    const token = randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 3600000); // ۱ ساعت اعتبار

    // ۳. ذخیره در دیتابیس
    await db.query(
      "INSERT INTO password_reset_tokens (email, token, expires_at) VALUES (?, ?, ?)",
      [email, token, expiresAt]
    );

    // اینجا باید سرویس ارسال ایمیل (مانند Nodemailer یا Resend) فراخوانی شود
    console.log(`Reset link: /reset-password?token=${token}`);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
