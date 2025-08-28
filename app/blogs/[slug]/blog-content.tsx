"use client"

import { useSession } from "next-auth/react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, User, Calendar, Lock, ArrowLeft } from "lucide-react"

interface BlogPost {
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  readTime: string
  tags: string
  imageUrl: string
  status: string
}

interface BlogContentProps {
  post: BlogPost
}

export default function BlogContent({ post }: BlogContentProps) {
  const { data: session } = useSession()

  // Check if user is logged in
  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-24 h-24 bg-[#FFED00] rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock className="h-12 w-12 text-[#8f0d0d]" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Premium Content</h1>
            <p className="text-xl text-gray-600 mb-8">
              This blog post contains premium content. Please sign in to read the full article.
            </p>
            <div className="space-y-4">
              <Link href={`/login?redirect=/blogs/${encodeURIComponent(post.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''))}`}>
                <Button className="btn-gradient text-lg px-8 py-3">
                  Sign In to Read Full Article
                </Button>
              </Link>
              <div>
                <Link href="/blogs">
                  <Button variant="outline" className="text-[#8f0d0d] border-[#8f0d0d] hover:bg-[#8f0d0d] hover:text-white">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Blogs
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      {/* Back Button */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Link href="/blogs">
            <Button variant="outline" className="text-[#8f0d0d] border-[#8f0d0d] hover:bg-[#8f0d0d] hover:text-white">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blogs
            </Button>
          </Link>
        </div>
      </div>

      {/* Blog Content */}
      <div className="container mx-auto px-4 py-16">
        <article className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="mb-12">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.split(',').map((tag, index) => (
                <Badge key={index} variant="outline" className="bg-[#FFED00] text-[#8f0d0d] border-[#8f0d0d]">
                  {tag.trim()}
                </Badge>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Excerpt */}
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {post.excerpt}
            </p>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-gray-500 border-t border-gray-200 pt-6">
              <div className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                <span className="font-medium">{post.author}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          {post.imageUrl && (
            <div className="mb-12">
              <img
                src={post.imageUrl}
                alt={post.title}
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/placeholder.jpg" }}
                className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          )}

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              {/* Display the content with proper formatting */}
              <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                {post.content}
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-gray-200">
            <div className="text-center">
              <p className="text-gray-600 mb-4">
                Written by <span className="font-semibold text-[#8f0d0d]">{post.author}</span>
              </p>
              <div className="flex justify-center space-x-4">
                <Link href="/blogs">
                  <Button variant="outline" className="text-[#8f0d0d] border-[#8f0d0d] hover:bg-[#8f0d0d] hover:text-white">
                    View All Blogs
                  </Button>
                </Link>
                <Link href="/franchising">
                  <Button className="btn-gradient">
                    Explore Franchise Opportunities
                  </Button>
                </Link>
              </div>
            </div>
          </footer>
        </article>
      </div>
    </div>
  )
}
