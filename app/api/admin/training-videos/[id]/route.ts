import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import path from "path"
import fs from "fs/promises"

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  if (!Number.isFinite(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 })
  const item = await prisma.trainingVideo.findUnique({ where: { id } })
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(item)
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  if (!Number.isFinite(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 })
  const body = await req.json()
  const updated = await prisma.trainingVideo.update({
    where: { id },
    data: {
      title: body.title ?? undefined,
      description: body.description ?? undefined,
      url: body.url ?? undefined,
      thumbnail: body.thumbnail ?? undefined,
    },
  })
  return NextResponse.json(updated)
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  if (!Number.isFinite(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 })

  // Fetch item to know URL before delete
  const item = await prisma.trainingVideo.findUnique({ where: { id } })
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 })

  // If URL points to local uploads, attempt to remove the file
  try {
    if (item.url && item.url.startsWith("/uploads/videos/")) {
      const filePath = path.join(process.cwd(), "public", item.url)
      await fs.unlink(filePath)
    }
  } catch {
    // ignore file delete errors
  }

  await prisma.trainingVideo.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}
