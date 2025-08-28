import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    // For demo purposes, we'll return mock data
    // In production, this would come from a database
    const mockPosts = [
      {
        id: "1",
        title: "How to Start a Successful Street Food Franchise",
        excerpt: "Complete guide to starting your street food franchise business with proven strategies and tips",
        content: "Starting a street food franchise can be an exciting and profitable venture...",
        author: "Prashant Kulkarni",
        date: "March 15, 2024",
        status: "published",
        readTime: "8 min read",
        tags: "business, franchise, street food",
        imageUrl: "https://source.unsplash.com/800x600/?street-food",
        slug: "how-to-start-successful-street-food-franchise"
      },
      {
        id: "2", 
        title: "Top 10 Street Food Trends in India 2024",
        excerpt: "Discover the latest trends shaping India's street food industry and what customers are demanding",
        content: "The street food industry in India is evolving rapidly...",
        author: "Anita Patel",
        date: "March 10, 2024", 
        status: "published",
        readTime: "6 min read",
        tags: "trends, street food, india",
        imageUrl: "https://source.unsplash.com/800x600/?indian-food",
        slug: "top-10-street-food-trends-india-2024"
      }
    ]

    return NextResponse.json(mockPosts)
  } catch (error) {
    console.error("Error fetching blog posts:", error)
    return NextResponse.json({ error: "Failed to fetch blog posts" }, { status: 500 })
  }
}

