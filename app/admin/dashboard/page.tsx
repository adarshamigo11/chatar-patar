"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Plus, 
  FileText, 
  Settings, 
  LogOut, 
  Eye, 
  Edit, 
  Trash2,
  Calendar,
  User,
  Clock,
  Home
} from "lucide-react"
import Link from "next/link"

interface BlogPost {
  id: string
  title: string
  excerpt: string
  author: string
  date: string
  status: "draft" | "published"
  readTime: string
  slug: string
}

export default function AdminDashboard() {
  const { data: session, status } = useSession()
  const [loading, setLoading] = useState(true)
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const router = useRouter()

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

    // Load blog posts from localStorage
    try {
      const storedPosts = localStorage.getItem('blogPosts')
      if (storedPosts) {
        const posts = JSON.parse(storedPosts)
        setBlogPosts(posts)
      } else {
        // Set default mock data if no posts exist
        const defaultPosts: BlogPost[] = [
          {
            id: "1",
            title: "How to Start a Successful Street Food Franchise",
            excerpt: "Complete guide to starting your street food franchise business",
            author: "Prashant Kulkarni",
            date: "March 15, 2024",
            status: "published",
            readTime: "8 min read",
            slug: "how-to-start-successful-street-food-franchise"
          },
          {
            id: "2", 
            title: "Top 10 Street Food Trends in India 2024",
            excerpt: "Discover the latest trends shaping India's street food industry",
            author: "Anita Patel",
            date: "March 10, 2024", 
            status: "published",
            readTime: "6 min read",
            slug: "top-10-street-food-trends-india-2024"
          },
          {
            id: "3",
            title: "Franchise vs Independent Restaurant: Which is Better?",
            excerpt: "Detailed comparison of franchise model vs independent restaurant",
            author: "Rajesh Sharma",
            date: "March 5, 2024",
            status: "draft",
            readTime: "10 min read",
            slug: "franchise-vs-independent-restaurant-which-better"
          }
        ]
        setBlogPosts(defaultPosts)
        localStorage.setItem('blogPosts', JSON.stringify(defaultPosts))
      }
    } catch (error) {
      console.error("Error loading blog posts:", error)
    }

    setLoading(false)
  }, [session, status, router])

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8f0d0d] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  const publishedPosts = blogPosts.filter(post => post.status === "published")
  const draftPosts = blogPosts.filter(post => post.status === "draft")
  const uniqueAuthors = new Set(blogPosts.map(post => post.author))

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Welcome back, {session?.user?.name || 'Admin'}!</p>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="outline" size="sm">
                  <Home className="h-4 w-4 mr-2" />
                  View Site
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Link href="/admin/blog/manage?filter=all">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Posts</p>
                    <p className="text-2xl font-bold text-gray-900">{blogPosts.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/admin/blog/manage?filter=published">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Eye className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Published</p>
                    <p className="text-2xl font-bold text-gray-900">{publishedPosts.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/admin/blog/manage?filter=draft">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <Clock className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Drafts</p>
                    <p className="text-2xl font-bold text-gray-900">{draftPosts.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <User className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Authors</p>
                  <p className="text-2xl font-bold text-gray-900">{uniqueAuthors.size}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link href="/admin/blog/create">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plus className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Create New Post</h3>
                <p className="text-gray-600 text-sm">Write a new blog post manually</p>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/admin/blog/ai-generate">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">AI Generate</h3>
                <p className="text-gray-600 text-sm">Generate content using AI prompts</p>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/admin/blog/manage">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Manage Posts</h3>
                <p className="text-gray-600 text-sm">Edit, delete, and manage all blog posts</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Recent Posts */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Blog Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {blogPosts.slice(0, 5).map((post) => (
                <div key={post.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{post.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{post.excerpt}</p>
                    <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                      <span className="flex items-center">
                        <User className="h-3 w-3 mr-1" />
                        {post.author}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {post.date}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        post.status === "published" 
                          ? "bg-green-100 text-green-800" 
                          : "bg-yellow-100 text-yellow-800"
                      }`}>
                        {post.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Link href={`/blogs/${post.slug}`}>
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="/admin/blog/manage">
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
