import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { promises as fs } from 'fs'
import path from 'path'
import { randomUUID } from 'crypto'
import { getDb } from '@/lib/db'

type UserRow = {
  profile_image_url: string | null
}

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads', 'profiles')

async function ensureUploadDir() {
  await fs.mkdir(UPLOAD_DIR, { recursive: true })
}

function getFileExtension(filename: string) {
  return path.extname(filename).toLowerCase() || '.jpg'
}

function isAllowedMimeType(type: string) {
  return ['image/jpeg', 'image/png', 'image/webp', 'image/jpg', 'image/avif'].includes(type)
}

function toPublicUrl(filename: string) {
  return `/uploads/profiles/${filename}`
}

function toAbsolutePathFromPublicUrl(url: string) {
  const cleanUrl = url.split('?')[0]
  const relativePath = cleanUrl.startsWith('/') ? cleanUrl.slice(1) : cleanUrl
  return path.join(process.cwd(), 'public', relativePath)
}

async function deleteOldProfileImageIfExists(oldUrl: string | null) {
  if (!oldUrl) return

  // فقط فایل‌های داخل فولدر پروفایل خودمان حذف شوند
  if (!oldUrl.startsWith('/uploads/profiles/')) return

  try {
    const oldFilePath = toAbsolutePathFromPublicUrl(oldUrl)
    await fs.unlink(oldFilePath)
  } catch (error: any) {
    if (error?.code !== 'ENOENT') {
      console.error('[DELETE_OLD_PROFILE_IMAGE]', error)
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('auth_token')?.value

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const userId = Number(token)

    if (!Number.isInteger(userId) || userId <= 0) {
      return NextResponse.json(
        { success: false, error: 'Invalid user token' },
        { status: 401 }
      )
    }

    const formData = await request.formData()
    const file = formData.get('file')

    if (!(file instanceof File)) {
      return NextResponse.json(
        { success: false, error: 'No file uploaded' },
        { status: 400 }
      )
    }

    if (!isAllowedMimeType(file.type)) {
      return NextResponse.json(
        { success: false, error: 'Only JPG, PNG, AVIF and WEBP are allowed' },
        { status: 400 }
      )
    }

    await ensureUploadDir()

    const ext = getFileExtension(file.name)
    const filename = `${userId}-${Date.now()}-${randomUUID()}${ext}`
    const filePath = path.join(UPLOAD_DIR, filename)

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    await fs.writeFile(filePath, buffer)

    const newImageUrl = toPublicUrl(filename)

    const db = await getDb()

    const [rows] = await db.query(
      `
      SELECT profile_image_url
      FROM users
      WHERE id = ?
      LIMIT 1
      `,
      [userId]
    )

    const users = rows as UserRow[]
    const existingUser = users[0]

    if (!existingUser) {
      try {
        await fs.unlink(filePath)
      } catch {}
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      )
    }

    await db.query(
      `
      UPDATE users
      SET profile_image_url = ?
      WHERE id = ?
      `,
      [newImageUrl, userId]
    )

    await deleteOldProfileImageIfExists(existingUser.profile_image_url)

    return NextResponse.json({
      success: true,
      url: newImageUrl,
    })
  } catch (error) {
    console.error('[UPLOAD_PROFILE_IMAGE]', error)

    return NextResponse.json(
      { success: false, error: 'Upload failed' },
      { status: 500 }
    )
  }
}
