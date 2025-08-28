"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Loader2, Plus } from "lucide-react"
import Link from "next/link"

export default function CreateSamplePage() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const createSamplePosts = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/sample-blog', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      })

      if (response.ok) {
        const data = await response.json()
        
        // Save to localStorage
        localStorage.setItem('blogPosts', JSON.stringify(data.posts))
        setSuccess(true)
      } else {
        alert('Failed to create sample posts')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error creating sample posts')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf] flex items-center justify-center px-4">
      <Card className="max-w-md w-full">
        <CardHeader>
          <CardTitle className="text-center">Create Sample Blog Posts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {!success ? (
            <div className="text-center">
              <p className="text-gray-600 mb-4">
                Click the button below to create sample blog posts for testing the system.
              </p>
              <Button 
                onClick={createSamplePosts} 
                disabled={loading}
                className="w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating Posts...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Sample Posts
                  </>
                )}
              </Button>
            </div>
          ) : (
            <div className="text-center">
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-green-800 mb-2">Success!</h3>
                <p className="text-green-700 mb-4">Sample blog posts created successfully!</p>
                
                <div className="space-y-3">
                  <Link href="/admin/blog/manage">
                    <Button className="w-full">
                      Manage Blog Posts
                    </Button>
                  </Link>
                  
                  <Link href="/blogs">
                    <Button variant="outline" className="w-full">
                      View All Blogs
                    </Button>
                  </Link>
                  
                  <Link href="/admin/dashboard">
                    <Button variant="outline" className="w-full">
                      Back to Dashboard
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
