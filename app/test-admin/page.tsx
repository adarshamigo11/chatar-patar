"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, XCircle, Loader2 } from "lucide-react"
import Link from "next/link"

export default function TestAdminPage() {
  const [testing, setTesting] = useState(false)
  const [results, setResults] = useState<any>({})

  const runTests = async () => {
    setTesting(true)
    const testResults: any = {}

    try {
      // Test 1: Check if localStorage works
      try {
        localStorage.setItem('test', 'test')
        localStorage.removeItem('test')
        testResults.localStorage = { success: true, message: "localStorage works" }
      } catch (error) {
        testResults.localStorage = { success: false, message: "localStorage failed" }
      }

      // Test 2: Check if blog posts exist
      try {
        const posts = JSON.parse(localStorage.getItem('blogPosts') || '[]')
        testResults.blogPosts = { 
          success: true, 
          message: `Found ${posts.length} blog posts`,
          count: posts.length
        }
      } catch (error) {
        testResults.blogPosts = { success: false, message: "Failed to load blog posts" }
      }

      // Test 3: Test API routes
      try {
        const response = await fetch('/api/blogs')
        if (response.ok) {
          const data = await response.json()
          testResults.apiBlogs = { 
            success: true, 
            message: `API returned ${data.length} posts`,
            count: data.length
          }
        } else {
          testResults.apiBlogs = { success: false, message: `API returned ${response.status}` }
        }
      } catch (error) {
        testResults.apiBlogs = { success: false, message: "API request failed" }
      }

      // Test 4: Test sample blog creation
      try {
        const response = await fetch('/api/sample-blog', { method: 'POST' })
        if (response.ok) {
          const data = await response.json()
          testResults.sampleBlog = { 
            success: true, 
            message: `Created ${data.posts.length} sample posts`,
            count: data.posts.length
          }
        } else {
          testResults.sampleBlog = { success: false, message: `API returned ${response.status}` }
        }
      } catch (error) {
        testResults.sampleBlog = { success: false, message: "Sample blog creation failed" }
      }

    } catch (error) {
      console.error("Test error:", error)
    }

    setResults(testResults)
    setTesting(false)
  }

  const createSamplePosts = async () => {
    try {
      const response = await fetch('/api/sample-blog', { method: 'POST' })
      if (response.ok) {
        const data = await response.json()
        localStorage.setItem('blogPosts', JSON.stringify(data.posts))
        alert(`Created ${data.posts.length} sample blog posts!`)
        window.location.reload()
      } else {
        alert('Failed to create sample posts')
      }
    } catch (error) {
      alert('Error creating sample posts')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf] p-8">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Admin System Test</CardTitle>
            <p className="text-gray-600">Test all admin functionality</p>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Test Buttons */}
            <div className="flex gap-4">
              <Button onClick={runTests} disabled={testing}>
                {testing ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Running Tests...
                  </>
                ) : (
                  "Run All Tests"
                )}
              </Button>
              
              <Button onClick={createSamplePosts} variant="outline">
                Create Sample Posts
              </Button>
            </div>

            {/* Test Results */}
            {Object.keys(results).length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Test Results:</h3>
                
                {Object.entries(results).map(([test, result]: [string, any]) => (
                  <div key={test} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium capitalize">{test.replace(/([A-Z])/g, ' $1')}</h4>
                      <p className="text-sm text-gray-600">{result.message}</p>
                    </div>
                    <div className="flex items-center">
                      {result.success ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-600" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quick Links */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold mb-4">Quick Links:</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link href="/admin/login">
                  <Button variant="outline" className="w-full">
                    Admin Login
                  </Button>
                </Link>
                <Link href="/admin/dashboard">
                  <Button variant="outline" className="w-full">
                    Dashboard
                  </Button>
                </Link>
                <Link href="/admin/blog/manage">
                  <Button variant="outline" className="w-full">
                    Manage Posts
                  </Button>
                </Link>
                <Link href="/admin/blog/ai-generate">
                  <Button variant="outline" className="w-full">
                    AI Generate
                  </Button>
                </Link>
                <Link href="/blogs">
                  <Button variant="outline" className="w-full">
                    View Blogs
                  </Button>
                </Link>
                <Link href="/create-sample">
                  <Button variant="outline" className="w-full">
                    Create Sample
                  </Button>
                </Link>
              </div>
            </div>

            {/* Status Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 mb-2">Current Status:</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Server running on port 3001</li>
                <li>• Admin login: admin@chatarpatar.in / any password</li>
                <li>• All pages should be accessible</li>
                <li>• Blog posts stored in localStorage</li>
              </ul>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  )
}
