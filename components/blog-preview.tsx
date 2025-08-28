"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, User, ArrowRight, Lock } from "lucide-react"
import Link from "next/link"

const featuredBlogs = [
  {
    title: "How to Start a Successful Street Food Franchise",
    excerpt: "Complete guide to starting your street food franchise business with proven strategies and tips for success.",
    author: "Prashant Kulkarni",
    date: "March 15, 2024",
    readTime: "8 min read",
    image: "https://source.unsplash.com/800x600/?street%20food,franchise,business",
    slug: "how-to-start-street-food-franchise",
  },
  {
    title: "Top 10 Street Food Trends in India 2024",
    excerpt: "Discover the latest trends shaping India's street food industry and what customers are demanding.",
    author: "Anita Patel",
    date: "March 10, 2024",
    readTime: "6 min read",
    image: "https://source.unsplash.com/800x600/?indian%20food,street%20food,trends",
    slug: "street-food-trends-india-2024",
  },
  {
    title: "Franchise vs Independent Restaurant: Which is Better?",
    excerpt: "Detailed comparison of franchise model vs independent restaurant business for entrepreneurs.",
    author: "Rajesh Sharma",
    date: "March 5, 2024",
    readTime: "10 min read",
    image: "https://source.unsplash.com/800x600/?franchise,restaurant,business",
    slug: "franchise-vs-independent-restaurant",
  },
]

export function BlogPreview() {
  return (
    <section className="section-padding bg-white">
      <div className="container-standard">
        <div className="text-center mb-12">
          <h2 className="heading-primary">Know More About <span className="gradient-text">Franchise Business</span></h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">Expert insights, tips, and strategies to help you succeed in the food franchise industry</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredBlogs.map((blog) => (
            <Card key={blog.slug} className="card-standard overflow-hidden group">
              <div className="relative h-48">
                <img
                  src={blog.image || "/placeholder.jpg"}
                  alt={blog.title}
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={384}
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/placeholder.jpg" }}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-yellow-100 text-[#8f0d0d] px-3 py-1 rounded-full text-xs font-bold">Premium</div>
                <div className="absolute top-3 right-3 bg-black/50 text-white p-2 rounded-full">
                  <Lock className="h-4 w-4" />
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3 text-sm text-gray-500">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {blog.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {blog.date}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#8f0d0d] transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{blog.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{blog.readTime}</span>
                  <Link href={`/login?redirect=/blogs/${blog.slug}`}>
                    <Button className="btn-gradient">
                      <Lock className="h-4 w-4 mr-2" />
                      Read Full Article
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/login?redirect=/blogs">
            <Button className="btn-gradient">
              <Lock className="h-4 w-4 mr-2" />
              View All Premium Articles
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
