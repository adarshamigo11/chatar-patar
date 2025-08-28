"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, User, Calendar, Eye, FileText } from "lucide-react"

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

export default function BlogsPage() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load blog posts from localStorage (saved by admin)
    const savedPosts = JSON.parse(localStorage.getItem('blogPosts') || '[]')
    const publishedPosts = savedPosts.filter((post: BlogPost) => post.status === "published")
    
    // Combine with mock data if no saved posts
    if (publishedPosts.length === 0) {
      const mockPosts: BlogPost[] = [
        {
          id: "1",
          title: "How to Start a Successful Street Food Franchise",
          excerpt: "Complete guide to starting your street food franchise business with proven strategies and tips",
          content: "Full content here...",
          author: "Prashant Kulkarni",
          date: "March 15, 2024",
          status: "published",
          readTime: "8 min read",
          tags: "franchise, food, business",
          imageUrl: "https://source.unsplash.com/800x600/?street+food",
          slug: "how-to-start-street-food-franchise"
        },
        {
          id: "2",
          title: "Top 10 Street Food Trends in India 2024",
          excerpt: "Discover the latest trends shaping India's street food industry and what customers are demanding",
          content: "Full content here...",
          author: "Anita Patel",
          date: "March 10, 2024",
          status: "published",
          readTime: "6 min read",
          tags: "trends, food, industry",
          imageUrl: "https://source.unsplash.com/800x600/?indian+food",
          slug: "street-food-trends-2024"
        }
      ]
      setBlogPosts(mockPosts)
    } else {
      setBlogPosts(publishedPosts)
    }
    
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8f0d0d] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading blogs...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            Our <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover insights, tips, and success stories from the street food industry. 
            Learn from experts and stay updated with the latest trends.
          </p>
        </div>
      </div>

      {/* Blog Posts */}
      <div className="container mx-auto px-4 py-16">
        {blogPosts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No Blog Posts Yet</h3>
            <p className="text-gray-600 mb-6">Check back soon for amazing content about street food business!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                {/* Featured Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/placeholder.jpg" }}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-[#FFED00] text-[#8f0d0d] hover:bg-[#ffe800]">
                      {post.status === "published" ? "Published" : "Draft"}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.split(',').map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag.trim()}
                      </Badge>
                    ))}
                  </div>

                  {/* Title */}
                  <CardTitle className="text-xl font-bold mb-3 line-clamp-2 hover:text-[#8f0d0d] transition-colors">
                    {post.title}
                  </CardTitle>

                  {/* Excerpt */}
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Meta Information */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        {post.author}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {post.date}
                      </span>
                    </div>
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Read More Button */}
                  <Link href={`/blogs/${post.slug}`}>
                    <Button className="w-full btn-gradient">
                      <Eye className="h-4 w-4 mr-2" />
                      Read Full Article
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Want to Learn More?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Get exclusive access to premium content, detailed guides, and insider tips 
            by creating your account.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login">
              <Button className="btn-gradient">
                Sign In to Access Premium Content
              </Button>
            </Link>
            <Link href="/franchising">
              <Button variant="outline" className="border-2 border-[#8f0d0d] text-[#8f0d0d] hover:bg-[#8f0d0d] hover:text-white">
                Explore Franchise Opportunities
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
