import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { slugify } from "@/lib/utils"
import fs from "fs/promises"
import path from "path"

export const dynamic = "force-dynamic"

const filePath = path.join(process.cwd(), "dev-blog.json")

async function readFileStore(): Promise<any[]> {
  try {
    const buf = await fs.readFile(filePath)
    const data = JSON.parse(buf.toString())
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

async function writeFileStore(items: any[]) {
  await fs.writeFile(filePath, JSON.stringify(items, null, 2))
}

export async function GET() {
  // Try DB, fallback to file store
  try {
    // @ts-expect-error runtime guard
    if (!prisma?.blogPost) throw new Error("Client not ready")
    const items = await prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } })
    return NextResponse.json(items)
  } catch {
    const items = await readFileStore()
    // sort by createdAt desc if present
    items.sort((a, b) => (new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()))
    return NextResponse.json(items)
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    if (!body?.title || !body?.content) {
      return NextResponse.json({ error: "Title and content are required" }, { status: 400 })
    }

    const base = slugify(body.slug || body.title)

    // Try DB path first
    try {
      // @ts-expect-error runtime guard
      if (!prisma?.blogPost) throw new Error("Client not ready")

      // ensure unique slug in DB
      let candidate = base || `post-${Date.now()}`
      let i = 1
      // eslint-disable-next-line no-constant-condition
      while (true) {
        const exists = await prisma.blogPost.findUnique({ where: { slug: candidate } })
        if (!exists) break
        candidate = `${base}-${i++}`
      }

      const created = await prisma.blogPost.create({
        data: {
          title: body.title,
          excerpt: body.excerpt ?? null,
          content: body.content,
          author: body.author ?? "",
          readTime: body.readTime ?? null,
          tags: body.tags ?? null,
          imageUrl: body.imageUrl ?? null,
          slug: candidate,
          status: body.status === "published" ? "published" : "draft",
        },
      })
      return NextResponse.json(created, { status: 201 })
    } catch {
      // File-store fallback
      const items = await readFileStore()
      let candidate = base || `post-${Date.now()}`
      let i = 1
      while (items.some((p) => p.slug === candidate)) {
        candidate = `${base}-${i++}`
      }
      const created = {
        id: items.length ? Math.max(...items.map((p) => Number(p.id) || 0)) + 1 : 1,
        title: body.title,
        excerpt: body.excerpt ?? null,
        content: body.content,
        author: body.author ?? "",
        readTime: body.readTime ?? null,
        tags: body.tags ?? "",
        imageUrl: body.imageUrl ?? "",
        slug: candidate,
        status: body.status === "published" ? "published" : "draft",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      items.push(created)
      await writeFileStore(items)
      return NextResponse.json(created, { status: 201 })
    }
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Failed to save post" }, { status: 500 })
  }
}
