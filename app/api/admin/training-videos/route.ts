import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const items = await prisma.trainingVideo.findMany({ orderBy: { createdAt: "desc" } })
  return NextResponse.json(items)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const created = await prisma.trainingVideo.create({ data: {
    title: body.title,
    description: body.description ?? null,
    url: body.url,
    thumbnail: body.thumbnail ?? null,
  }})
  return NextResponse.json(created, { status: 201 })
}
