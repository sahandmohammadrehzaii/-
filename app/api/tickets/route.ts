// app/api/tickets/route.ts
import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { initializeDatabase, dbPool } from "@/lib/db-init"; // مسیر فایل دیتابیس خود را چک کنید
import crypto from 'crypto'; // crypto برای تولید UUID

export const runtime = "nodejs";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const allowedImageTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];

// !!! مهم: این مقدار را با شناسه کاربری لاگین شده جایگزین کنید !!!
const TEMP_USER_ID = "1"; // مثال: برای تست از ID '1' استفاده کنید

function getFileExtension(file: File) {
  if (file.type === "image/jpeg") return "jpg";
  if (file.type === "image/png") return "png";
  if (file.type === "image/webp") return "webp";
  if (file.type === "image/gif") return "gif";
  return "jpg"; // fallback
}

// Helper to get base URL dynamically
function getBaseUrl() {
  // Check if running in Vercel environment
  if (process.env.NEXT_PUBLIC_VERCEL_URL) {
    return `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`;
  }
  // Fallback for local development
  return `http://localhost:${process.env.PORT || 3000}`;
}

export async function POST(request: Request) {
  try {
    await initializeDatabase(); // اطمینان از آماده بودن دیتابیس

    const formData = await request.formData();

    const title = String(formData.get("title") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const priority = String(formData.get("priority") || "medium").trim();
    // userIdRaw از FormData گرفته می‌شود، اما مقدار اصلی از TEMP_USER_ID می‌آید.
    const userIdFromForm = String(formData.get("userId") || "").trim();

    const image = formData.get("image");

    // --- اعتبارسنجی User ID ---
    // مقدار نهایی userId که در دیتابیس ذخیره می‌شود، از TEMP_USER_ID می‌آید.
    const finalUserId = TEMP_USER_ID;

    if (!finalUserId) {
      console.error("TEMP_USER_ID is not set in the API route.");
      return NextResponse.json(
        { success: false, error: "User ID is required but not configured." },
        { status: 400 }
      );
    }
    const userId = Number(finalUserId);
    if (isNaN(userId)) {
      console.error("Invalid TEMP_USER_ID format in API route:", finalUserId);
      return NextResponse.json(
        { success: false, error: "Invalid User ID format." },
        { status: 400 }
      );
    }
    // --- پایان اعتبارسنجی User ID ---

    // اعتبارسنجی اولیه فیلدهای دیگر
    if (!title) {
      return NextResponse.json(
        { success: false, error: "Ticket title is required." },
        { status: 400 }
      );
    }
    if (!description) {
      return NextResponse.json(
        { success: false, error: "Ticket description is required." },
        { status: 400 }
      );
    }
    if (!["low", "medium", "high"].includes(priority)) {
      return NextResponse.json(
        { success: false, error: "Invalid ticket priority." },
        { status: 400 }
      );
    }

    let imageUrl: string | null = null;
    const origin = getBaseUrl(); // دریافت URL مبدا

    if (image && image instanceof File && image.size > 0) {
      if (!allowedImageTypes.includes(image.type)) {
        return NextResponse.json(
          { success: false, error: "Invalid image format. Only jpg, png, webp, gif are allowed." },
          { status: 400 }
        );
      }
      if (image.size > MAX_IMAGE_SIZE) {
        return NextResponse.json(
          { success: false, error: "Image size cannot exceed 5MB." },
          { status: 400 }
        );
      }

      const uploadDir = path.join(process.cwd(), "public", "tickets");
      await mkdir(uploadDir, { recursive: true }); // اطمینان از وجود دایرکتوری

      const extension = getFileExtension(image);
      const fileName = `${Date.now()}-${crypto.randomUUID()}.${extension}`; // استفاده از crypto.randomUUID
      const filePath = path.join(uploadDir, fileName);

      const buffer = Buffer.from(await image.arrayBuffer());
      await writeFile(filePath, buffer);

      imageUrl = `${origin}/tickets/${fileName}`; // آدرس کامل تصویر
    }

    // درج تیکت در دیتابیس با user_id اجباری
    const [result] = await dbPool.execute(
      `INSERT INTO tickets (user_id, title, description, priority, status, image_url) VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, title, description, priority, "open", imageUrl]
    );

    const insertResult = result as { insertId: number };

    return NextResponse.json(
      {
        success: true,
        message: "Ticket submitted successfully.",
        ticket: {
          id: insertResult.insertId,
          userId: userId, // ذخیره userId اجباری
          title,
          description,
          priority,
          status: "open",
          imageUrl,
        },
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Create ticket error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Server error occurred during ticket submission.",
      },
      { status: 500 }
    );
  }
}
