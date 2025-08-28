"use client"

import { useSession, signIn, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function TestAuthPage() {
  const { data: session, status } = useSession()

  const handleTestLogin = async () => {
    const result = await signIn("credentials", {
      email: "admin@test.com",
      password: "test123",
      redirect: false,
    })
    console.log("Test login result:", result)
  }

  const handleTestLogout = async () => {
    await signOut({ redirect: false })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf] p-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Authentication Test Page</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Session Status:</h3>
              <p><strong>Status:</strong> {status}</p>
              <p><strong>Session:</strong> {session ? "Yes" : "No"}</p>
              {session && (
                <>
                  <p><strong>User ID:</strong> {session.user.id}</p>
                  <p><strong>Email:</strong> {session.user.email}</p>
                  <p><strong>Name:</strong> {session.user.name}</p>
                  <p><strong>Role:</strong> {session.user.role}</p>
                </>
              )}
            </div>

            <div className="flex space-x-4">
              <Button onClick={handleTestLogin}>
                Test Admin Login
              </Button>
              <Button onClick={handleTestLogout} variant="outline">
                Test Logout
              </Button>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Test Instructions:</h3>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Click "Test Admin Login" to login with admin@test.com</li>
                <li>Check the session status above</li>
                <li>If session shows role as "admin", try going to /admin/dashboard</li>
                <li>Check browser console for any errors</li>
              </ol>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Debug Info:</h3>
              <p className="text-sm">Open browser console (F12) to see detailed logs</p>
              <p className="text-sm">Check if .env.local file exists with NEXTAUTH_SECRET</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
