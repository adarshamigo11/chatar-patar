import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const items = await prisma.franchisePlan.findMany({ orderBy: { createdAt: "desc" } })
  return NextResponse.json(items)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const created = await prisma.franchisePlan.create({ data: {
    name: body.name,
    details: body.details ?? null,
    priceINR: body.priceINR ?? null,
    brochureUrl: body.brochureUrl ?? null,
  }})
  return NextResponse.json(created, { status: 201 })
}
