import { NextRequest, NextResponse } from "next/server"
import path from "path"
import fs from "fs/promises"
import { randomUUID } from "crypto"

export const dynamic = "force-dynamic"

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File | null
    if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 })

    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"]
    const type = (file.type || "").toLowerCase()
    const orig = (file as any).name || "image"
    const extFromName = path.extname(orig).toLowerCase()

    if (type && !allowed.includes(type) && ![".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(extFromName)) {
      return NextResponse.json({ error: "Unsupported image type" }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const uploadDir = path.join(process.cwd(), "public", "uploads", "images")
    await fs.mkdir(uploadDir, { recursive: true })

    const ext = extFromName || (type ? `.${type.split("/")[1]}` : ".jpg")
    const filename = `${Date.now()}-${randomUUID()}${ext}`
    await fs.writeFile(path.join(uploadDir, filename), buffer)

    const url = `/uploads/images/${filename}`
    return NextResponse.json({ url, filename })
  } catch (e) {
    console.error("Image upload error:", e)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}







