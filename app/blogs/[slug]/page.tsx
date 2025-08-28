import { Metadata } from "next"
import { headers } from "next/headers"

export const dynamic = "force-dynamic"

async function fetchPost(slug: string) {
  const s = decodeURIComponent(slug)
  const h = await headers()
  const host = h.get("x-forwarded-host") || h.get("host") || "localhost:3000"
  const proto = h.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https")
  const base = `${proto}://${host}`

  // Try direct endpoint first
  try {
    const res = await fetch(`${base}/api/blogs/${s}`, { cache: "no-store" })
    if (res.ok) return await res.json()
  } catch {}
  
  // Fallback: load list and search by slug
  try {
    const res = await fetch(`${base}/api/blogs`, { cache: "no-store" })
    const items = await res.json()
    if (Array.isArray(items)) {
      return (
        items.find((p: any) => p.slug === s && p.status === "published") ||
        items.find((p: any) => p.slug === s)
      )
    }
  } catch {}
  return null
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await fetchPost(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.imageUrl ? [post.imageUrl] : undefined,
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await fetchPost(slug)

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Blog Post Not Found</h1>
          <p className="text-gray-600">The blog post you're looking for doesn't exist.</p>
          <div className="mt-4">
            <a href="/blogs" className="text-[#8f0d0d] hover:underline">
              ← Back to all blogs
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        {post.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.imageUrl} alt={post.title} className="w-full h-64 object-cover rounded-xl mb-6" />
        )}
        <h1 className="text-4xl font-black text-gray-900 mb-4">{post.title}</h1>
        {post.excerpt && <p className="text-lg text-gray-700 mb-6">{post.excerpt}</p>}
        <article className="prose prose-lg max-w-none text-gray-800">
          {post.content}
        </article>
      </div>
    </div>
  )
}


