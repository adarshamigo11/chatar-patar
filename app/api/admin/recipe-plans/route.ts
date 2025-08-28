import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const items = await prisma.recipePlan.findMany({ orderBy: { createdAt: "desc" } })
  return NextResponse.json(items)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const created = await prisma.recipePlan.create({ data: {
    title: body.title,
    description: body.description ?? null,
    documentUrl: body.documentUrl ?? null,
  }})
  return NextResponse.json(created, { status: 201 })
}
