"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  ArrowLeft, 
  Sparkles, 
  Save, 
  RefreshCw,
  FileText,
  Clock,
  User,
  Image as ImageIcon,
  Eye,
  CheckCircle,
  Loader2,
  Settings,
  Zap
} from "lucide-react"
import Link from "next/link"

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  status: "draft" | "published"
  readTime: string
  tags: string
  imageUrl: string
  slug: string
}

export default function AIGeneratePage() {
  const { data: session, status } = useSession()
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [saving, setSaving] = useState(false)
  const [generatingImage, setGeneratingImage] = useState(false)
  const [imageSource, setImageSource] = useState<string>("")
  const [imageError, setImageError] = useState<string>("")
  const [showSuccess, setShowSuccess] = useState(false)
  const [aiProvider, setAiProvider] = useState<string>("")
  const router = useRouter()

  // Form state
  const [prompt, setPrompt] = useState("")
  const [title, setTitle] = useState("")
  const [excerpt, setExcerpt] = useState("")
  const [content, setContent] = useState("")
  const [author, setAuthor] = useState("Prashant Kulkarni")
  const [readTime, setReadTime] = useState("")
  const [tags, setTags] = useState("")
  const [postStatus, setPostStatus] = useState<"draft" | "published">("draft")
  const [imageUrl, setImageUrl] = useState("")

  // AI Settings
  const [contentLength, setContentLength] = useState<"short" | "medium" | "long">("medium")
  const [contentTone, setContentTone] = useState<"professional" | "casual" | "friendly" | "formal">("professional")

  useEffect(() => {
    if (status === "loading") return

    if (status === "unauthenticated") {
      router.push("/admin/login")
      return
    }

    if (session?.user?.role !== "admin") {
      router.push("/login?error=unauthorized")
      return
    }

    setLoading(false)
  }, [session, status, router])

  const generateContent = async () => {
    if (!prompt.trim()) {
      alert("Please enter a prompt")
      return
    }

    setGenerating(true)
    setAiProvider("")
    
    try {
      // Call the AI API
      const response = await fetch('/api/ai/generate-content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: prompt,
          type: 'blog',
          length: contentLength,
          tone: contentTone
        })
      })

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      // Update form with AI generated content
      setTitle(data.title || "")
      setExcerpt(data.excerpt || "")
      setContent(data.content || "")
      setTags(data.tags?.join(", ") || "")
      setReadTime(data.readTime || "8 min read")
      setAiProvider(data.provider || "AI")

      // Auto-generate image if content was generated
      if (data.content) {
        await generateImage()
      }

    } catch (error) {
      console.error("AI generation error:", error)
      alert("Failed to generate content. Please try again.")
    } finally {
      setGenerating(false)
    }
  }

  const generateImage = async () => {
    if (!content?.trim()) {
      alert("Please generate content first")
      return
    }

    setGeneratingImage(true)
    setImageError("")
    setImageSource("")
    
    try {
      const res = await fetch('/api/content/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: title || prompt })
      })
      
      const data = await res.json()
      
      if (data?.image_url) {
        setImageUrl(data.image_url)
        setImageSource('ai-generated')
      } else {
        setImageError('Failed to generate image. Using placeholder.')
        setImageUrl('/placeholder.jpg')
      }
    } catch (error) {
      console.error("Image generation error:", error)
      setImageError('Image generation failed. Using placeholder.')
      setImageUrl('/placeholder.jpg')
    } finally {
      setGeneratingImage(false)
    }
  }

  const handleSave = async () => {
    if (!title || !content) {
      alert("Please generate content first")
      return
    }

    setSaving(true)
    
    try {
      // Create a new blog post
      const newPost: BlogPost = {
        id: Date.now().toString(),
        title,
        excerpt: excerpt || content.substring(0, 150) + "...",
        content,
        author,
        date: new Date().toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
        status: postStatus,
        readTime: readTime || "8 min read",
        tags: tags || "business, guide, entrepreneurship",
        imageUrl: imageUrl || "https://source.unsplash.com/800x600/?business",
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      }

      // Get existing posts from localStorage
      const existingPosts = JSON.parse(localStorage.getItem('blogPosts') || '[]')
      
      // Add new post
      existingPosts.unshift(newPost)
      
      // Save back to localStorage
      localStorage.setItem('blogPosts', JSON.stringify(existingPosts))
      
      setShowSuccess(true)
      setTimeout(() => {
        setShowSuccess(false)
        router.push("/admin/dashboard")
      }, 2000)
    } catch (error) {
      alert("Failed to save. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/admin/login" })
  }

  if (loading || status === "loading") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8f0d0d] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!session || session.user.role !== "admin") {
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
                <h1 className="text-2xl font-bold text-gray-900">AI Content Generator</h1>
                <p className="text-gray-600">Create high-quality blog posts with AI</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/blogs" target="_blank">
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  View Blogs
                </Button>
              </Link>
              <Button onClick={handleLogout} variant="outline" size="sm">
                <User className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Left Column - Input & Settings */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* AI Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  AI Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="contentLength">Content Length</Label>
                  <select
                    id="contentLength"
                    value={contentLength}
                    onChange={(e) => setContentLength(e.target.value as any)}
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                  >
                    <option value="short">Short (5 min read)</option>
                    <option value="medium">Medium (8 min read)</option>
                    <option value="long">Long (12 min read)</option>
                  </select>
                </div>
                
                  <div>
                  <Label htmlFor="contentTone">Content Tone</Label>
                  <select
                    id="contentTone"
                    value={contentTone}
                    onChange={(e) => setContentTone(e.target.value as any)}
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                  >
                    <option value="professional">Professional</option>
                    <option value="casual">Casual</option>
                    <option value="friendly">Friendly</option>
                    <option value="formal">Formal</option>
                  </select>
                  </div>
              </CardContent>
            </Card>

            {/* Prompt Input */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Zap className="h-5 w-5 mr-2" />
                  Generate Content
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                  <div>
                  <Label htmlFor="prompt">What would you like to write about?</Label>
                  <Textarea
                    id="prompt"
                    placeholder="e.g., How to start a pani puri business, Street food franchise guide, Indian cuisine business tips..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                      className="mt-1"
                    rows={4}
                    />
                </div>

                  <Button 
                    onClick={generateContent}
                    disabled={generating || !prompt.trim()}
                  className="w-full"
                  >
                    {generating ? (
                      <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating with AI...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 mr-2" />
                        Generate Content
                      </>
                    )}
                  </Button>
                  
                {aiProvider && (
                  <div className="bg-green-50 border border-green-200 text-green-700 px-3 py-2 rounded-lg text-sm">
                    <CheckCircle className="h-4 w-4 inline mr-1" />
                    Generated with {aiProvider}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Image Generation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ImageIcon className="h-5 w-5 mr-2" />
                  Featured Image
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                    <Button 
                  onClick={generateImage}
                  disabled={generatingImage || !content}
                      variant="outline"
                  className="w-full"
                >
                  {generatingImage ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating Image...
                    </>
                  ) : (
                    <>
                      <ImageIcon className="h-4 w-4 mr-2" />
                      Generate AI Image
                    </>
                  )}
                    </Button>

                {imageSource && (
                  <div className="bg-blue-50 border border-blue-200 text-blue-700 px-3 py-2 rounded-lg text-sm">
                    <CheckCircle className="h-4 w-4 inline mr-1" />
                    {imageSource === 'ai-generated' ? 'AI Generated Image' : 'Stock Image'}
                  </div>
                )}

                {imageError && (
                  <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-3 py-2 rounded-lg text-sm">
                    {imageError}
                </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Content Preview */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Content Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Blog Post Content
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                
                {/* Title */}
                  <div>
                  <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter blog post title..."
                      className="mt-1"
                    />
                  </div>
                  
                {/* Excerpt */}
                  <div>
                    <Label htmlFor="excerpt">Excerpt</Label>
                    <Textarea
                      id="excerpt"
                      value={excerpt}
                      onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Brief description of the blog post..."
                    className="mt-1"
                      rows={3}
                  />
                </div>

                {/* Content */}
                <div>
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Blog post content will appear here after generation..."
                    className="mt-1 font-mono text-sm"
                    rows={15}
                  />
                </div>

                {/* Meta Fields */}
                <div className="grid md:grid-cols-3 gap-4">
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
                      <Label htmlFor="status">Status</Label>
                      <select 
                        id="status"
                      value={postStatus}
                      onChange={(e) => setPostStatus(e.target.value as any)}
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                      >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                      </select>
                    </div>
                  </div>

                {/* Tags */}
                <div>
                  <Label htmlFor="tags">Tags</Label>
                    <Input
                    id="tags"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="Enter tags separated by commas..."
                      className="mt-1"
                    />
                </div>

                {/* Featured Image */}
                      {imageUrl && (
                  <div>
                    <Label>Featured Image</Label>
                    <div className="mt-2">
                      <img 
                        src={imageUrl} 
                        alt="Featured" 
                        className="w-full h-48 object-cover rounded-lg border"
                      />
                    </div>
                  </div>
                )}

                {/* Save Button */}
                <div className="flex space-x-4 pt-4">
                    <Button 
                    onClick={handleSave}
                      disabled={saving || !title || !content}
                    className="flex-1"
                    >
                      {saving ? (
                        <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                        Save Blog Post
                        </>
                      )}
                    </Button>
                    
                  <Button 
                    onClick={() => {
                      setTitle("")
                      setExcerpt("")
                      setContent("")
                      setTags("")
                      setImageUrl("")
                      setPrompt("")
                    }}
                    variant="outline"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Clear
                      </Button>
                  </div>
                </CardContent>
              </Card>
          </div>
                    </div>
                  </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600 mr-3" />
                          <div>
                <h3 className="text-lg font-semibold">Success!</h3>
                <p className="text-gray-600">Blog post saved successfully.</p>
                          </div>
                        </div>
                      </div>
                        </div>
      )}
    </div>
  )
}
