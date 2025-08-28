import { NextRequest, NextResponse } from "next/server"
import path from "path"
import fs from "fs/promises"
import { randomUUID } from "crypto"

export const dynamic = "force-dynamic"

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Only allow formats that play in browsers without transcoding
    const allowedMime = ["video/mp4", "video/webm", "video/ogg"]
    const allowedExt = [".mp4", ".webm", ".ogg"]

    const originalName = (file as any).name || "upload"
    const extFromName = path.extname(originalName).toLowerCase()
    const type = (file.type || "").toLowerCase()

    const isAllowed = allowedMime.includes(type) || allowedExt.includes(extFromName)

    if (!isAllowed) {
      return NextResponse.json({ error: "Unsupported file type. Please upload MP4, WebM, or Ogg." }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Ensure upload directory exists
    const uploadDir = path.join(process.cwd(), "public", "uploads", "videos")
    await fs.mkdir(uploadDir, { recursive: true })

    const ext = allowedExt.includes(extFromName) ? extFromName : (type ? `.${type.split("/")[1]}` : ".mp4")
    const filename = `${Date.now()}-${randomUUID()}${ext}`

    const filePath = path.join(uploadDir, filename)
    await fs.writeFile(filePath, buffer)

    const publicUrl = `/uploads/videos/${filename}`
    return NextResponse.json({ url: publicUrl, filename })
  } catch (err) {
    console.error("Upload error:", err)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
