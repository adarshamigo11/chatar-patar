"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  ArrowLeft, 
  Save, 
  Eye,
  FileText,
  Clock,
  User,
  Tag,
  Settings,
  RefreshCw
} from "lucide-react"
import Link from "next/link"

export default function CreateBlogPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const router = useRouter()

  // Form state
  const [title, setTitle] = useState("")
  const [excerpt, setExcerpt] = useState("")
  const [content, setContent] = useState("")
  const [author, setAuthor] = useState("Prashant Kulkarni")
  const [readTime, setReadTime] = useState("")
  const [tags, setTags] = useState("")
  const [status, setStatus] = useState("draft")
  const [imageUrl, setImageUrl] = useState("")
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    const adminLoggedIn = localStorage.getItem("adminLoggedIn")
    if (!adminLoggedIn) {
      router.push("/admin/login")
    } else {
      setIsLoggedIn(true)
    }
    setLoading(false)
  }, [router])

  const autoImage = () => {
    if (!title) {
      alert("Enter a title first to generate an image suggestion")
      return
    }
    const query = encodeURIComponent(title.split(" ").slice(0, 3).join(" ")) || "food"
    const url = `https://source.unsplash.com/featured/800x600/?${query},street-food,india&t=${Date.now()}`
    setImageUrl(url)
  }

  const onUpload = async (file: File) => {
    const form = new FormData()
    form.append("file", file)
    setUploading(true)
    try {
      const res = await fetch("/api/admin/upload-image", { method: "POST", body: form })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || "upload failed")
      setImageUrl(data.url)
    } catch (e: any) {
      alert(e?.message || "Image upload failed")
    } finally {
      setUploading(false)
    }
  }

  const savePost = async () => {
    if (!title || !content) {
      alert("Please fill in title and content")
      return
    }

    // Ensure there is an image before saving
    let finalImage = imageUrl
    if (!finalImage) {
      const query = encodeURIComponent(title.split(" ").slice(0, 3).join(" ")) || "food"
      finalImage = `https://source.unsplash.com/featured/800x600/?${query},street-food,india&t=${Date.now()}`
      setImageUrl(finalImage)
    }

    setSaving(true)
    try {
      const res = await fetch("/api/admin/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, excerpt, content, author, readTime, tags, status, imageUrl: finalImage }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data?.error || `Save failed (${res.status})`)
      }
      alert("Blog post saved successfully!")
      router.push("/admin/blog")
    } catch (e: any) {
      alert(e?.message || "Unable to save blog post. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  const previewPost = () => {
    // In real app, this would open a preview modal or new tab
    alert("Preview functionality - In real app, this would show a preview of the post")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8f0d0d] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isLoggedIn) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/admin/dashboard">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Create New Blog Post</h1>
                <p className="text-gray-600">Write and publish a new blog post</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2 text-[#8f0d0d]" />
                  Post Content
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Post Title *</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter a compelling title..."
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="excerpt">Excerpt</Label>
                  <Textarea
                    id="excerpt"
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Brief description of the post..."
                    rows={3}
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="content">Content *</Label>
                  <Textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your blog post content here..."
                    rows={15}
                    className="mt-1"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Post Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2 text-[#8f0d0d]" />
                  Post Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="author">Author</Label>
                  <Input
                    id="author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="readTime">Read Time</Label>
                  <Input
                    id="readTime"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                    placeholder="e.g., 8 min read"
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="tags">Tags</Label>
                  <Input
                    id="tags"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="franchise, food, business"
                    className="mt-1"
                  />
                  <p className="text-xs text-gray-500 mt-1">Separate tags with commas</p>
                </div>

                <div>
                  <Label>Featured Image</Label>
                  <p className="text-xs text-gray-500 mt-1">Upload an image, paste a URL, or auto-generate from title.</p>
                  <div className="flex items-center gap-2 mt-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => { const f = e.target.files?.[0]; if (f) onUpload(f) }}
                    />
                  </div>
                  <Button type="button" variant="outline" className="w-full mt-2" onClick={autoImage} disabled={!title || uploading}>
                    Generate from Title (Unsplash)
                  </Button>
                  <Input
                    className="mt-2"
                    placeholder="Or paste image URL"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                  />
                  {imageUrl && (
                    <div className="mt-2">
                      <img src={imageUrl} alt="preview" className="w-full h-40 object-cover rounded border" />
                    </div>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="status">Status</Label>
                  <select 
                    id="status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-[#8f0d0d] focus:border-[#8f0d0d]"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  onClick={savePost}
                  disabled={saving || !title || !content}
                  className="w-full btn-gradient"
                >
                  {saving ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save Post
                    </>
                  )}
                </Button>
                
                <Button 
                  onClick={previewPost}
                  variant="outline"
                  className="w-full"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
              </CardContent>
            </Card>

            {/* Post Preview */}
            {title && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Eye className="h-5 w-5 mr-2 text-[#8f0d0d]" />
                    Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{title}</h3>
                      {excerpt && (
                        <p className="text-sm text-gray-600 mt-1">{excerpt}</p>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span className="flex items-center">
                        <User className="h-3 w-3 mr-1" />
                        {author}
                      </span>
                      {readTime && (
                        <span className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {readTime}
                        </span>
                      )}
                    </div>
                    
                    {tags && (
                      <div className="flex flex-wrap gap-1">
                        {tags.split(',').map((tag, index) => (
                          <span key={index} className="bg-[#FFED00] text-[#8f0d0d] px-2 py-1 rounded-full text-xs font-medium">
                            {tag.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    <div className={`px-2 py-1 rounded-full text-xs text-center ${
                      status === "published" 
                        ? "bg-green-100 text-green-800" 
                        : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {status}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
