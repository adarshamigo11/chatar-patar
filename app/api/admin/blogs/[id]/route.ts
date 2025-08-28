import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  const item = await prisma.blogPost.findUnique({ where: { id } })
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(item)
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  const body = await req.json()
  const updated = await prisma.blogPost.update({
    where: { id },
    data: {
      title: body.title ?? undefined,
      excerpt: body.excerpt ?? undefined,
      content: body.content ?? undefined,
      author: body.author ?? undefined,
      readTime: body.readTime ?? undefined,
      tags: body.tags ?? undefined,
      imageUrl: body.imageUrl ?? undefined,
      slug: body.slug ?? undefined,
      status: body.status ?? undefined,
    },
  })
  return NextResponse.json(updated)
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  await prisma.blogPost.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}
