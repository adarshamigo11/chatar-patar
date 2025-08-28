"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Edit, Plus, Trash2 } from "lucide-react"

export default function AdminBlogListPage() {
  const [posts, setPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>("")

  const load = async () => {
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/admin/blogs", { cache: "no-store" })
      if (!res.ok) throw new Error(`Failed to load (${res.status})`)
      const data = await res.json()
      setPosts(Array.isArray(data) ? data : [])
    } catch (e: any) {
      setError(e?.message || "Unable to load posts")
      setPosts([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const remove = async (id: number) => {
    if (!confirm("Delete this post?")) return
    await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" })
    load()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Blog Posts</h1>
          <Link href="/admin/blog/create">
            <Button className="btn-gradient"><Plus className="h-4 w-4 mr-2" /> New Post</Button>
          </Link>
        </div>

        {loading ? (
          <div>Loading...</div>
        ) : error ? (
          <div className="text-red-600 text-sm">{error}</div>
        ) : posts.length === 0 ? (
          <div className="text-gray-600">No posts yet.</div>
        ) : (
          <div className="space-y-3">
            {posts.map((p) => (
              <Card key={p.id}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{p.title}</div>
                    <div className="text-xs text-gray-500">{p.status} • {new Date(p.createdAt).toLocaleString()}</div>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/admin/blog/edit/${p.id}`}>
                      <Button size="sm" variant="outline"><Edit className="h-4 w-4" /></Button>
                    </Link>
                    <Button size="sm" variant="outline" className="text-red-600" onClick={() => remove(p.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
