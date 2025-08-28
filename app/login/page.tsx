"use client"

import { useState, useEffect, Suspense } from "react"
import { signIn, useSession } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Lock, Mail, Key, AlertCircle, ExternalLink } from "lucide-react"

function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showDemoInfo, setShowDemoInfo] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [googleAvailable, setGoogleAvailable] = useState<boolean | null>(null)
  
  const { data: session } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get('redirect') || "/dashboard"
  
  // Surface NextAuth error redirects (e.g., OAuth errors)
  const oauthError = searchParams.get('error')
  useEffect(() => {
    if (!oauthError) return
    const map: Record<string, string> = {
      Configuration: "Google auth not configured. Please set GOOGLE_CLIENT_ID/SECRET.",
      OAuthSignin: "Could not start Google sign-in. Check configuration.",
      OAuthCallback: "Google sign-in failed on callback. Try again.",
      AccessDenied: "Access denied by provider.",
      OAuthAccountNotLinked: "Account exists with same email using different provider.",
    }
    setError(map[oauthError] || `Authentication error: ${oauthError}`)
    setShowDemoInfo(true)
  }, [oauthError])

  // Detect available providers so we can disable Google when not configured
  useEffect(() => {
    const checkProviders = async () => {
      try {
        const res = await fetch("/api/auth/providers")
        const providers = await res.json()
        const available = Boolean(providers?.google)
        setGoogleAvailable(available)
        if (!available) {
          setShowDemoInfo(true)
        }
      } catch (e) {
        // If fetching providers fails, assume not available
        setGoogleAvailable(false)
        setShowDemoInfo(true)
      }
    }
    checkProviders()
  }, [])
  
  // If already logged in, redirect
  if (session) {
    router.push(redirect)
    return null
  }

  const handleGoogleLogin = async () => {
    if (!acceptedTerms) {
      setError("Please accept the Terms & Privacy Policy to continue")
      return
    }
    if (googleAvailable === false) {
      setError("Google login is disabled until OAuth is configured.")
      setShowDemoInfo(true)
      return
    }
    setLoading(true)
    setError("")
    try {
      await signIn("google", { callbackUrl: redirect })
    } catch (e) {
      console.error("Google login error:", e)
      setError("Google authentication failed. Please check your configuration.")
      setShowDemoInfo(true)
      setLoading(false)
    }
  }

  const handleDemoLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      setError("Please enter both email and password")
      return
    }
    
    if (!acceptedTerms) {
      setError("Please accept the Terms & Privacy Policy to continue")
      return
    }
    
    setLoading(true)
    setError("")
    
    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      })
      
      if (result?.ok) {
        router.push(redirect)
      } else {
        setError("Login failed. Please try again.")
      }
    } catch (error) {
      console.error("Demo login error:", error)
      setError("Login failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const openTerms = () => {
    window.open("/terms", "_blank")
  }

  const openPrivacy = () => {
    window.open("/privacy", "_blank")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf] grid place-items-center px-4 py-16">
      <Card className="max-w-md w-full shadow-xl">
        <CardHeader>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="h-8 w-8" />
            </div>
            <CardTitle className="text-2xl">Login Required</CardTitle>
            {redirect && redirect !== "/dashboard" && (
              <p className="text-gray-600 mt-2">
                Sign in to access premium content
              </p>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Google Login Button */}
          <Button 
            type="button"
            className="w-full btn-gradient" 
            onClick={handleGoogleLogin}
            disabled={loading || googleAvailable === false}
          >
            {loading ? "Loading..." : (googleAvailable === false ? "Google Login Disabled" : "Continue with Google")}
          </Button>
          {googleAvailable === false && (
            <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-2 rounded-lg text-sm">
              Google OAuth is not configured. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env.local and restart the server.
            </div>
          )}
          
          <div className="text-center text-gray-500 text-sm">or</div>
          
          {/* Demo Login Form */}
          <form onSubmit={handleDemoLogin} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter any password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1"
                required
              />
            </div>
            
            {/* Terms & Privacy Policy Checkbox */}
            <div className="flex items-start space-x-2">
              <Checkbox
                id="terms"
                checked={acceptedTerms}
                onCheckedChange={(checked) => setAcceptedTerms(checked as boolean)}
                className="mt-1"
              />
              <div className="grid gap-1.5 leading-none">
                <Label
                  htmlFor="terms"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  By continuing, you agree to our{" "}
                  <button
                    type="button"
                    onClick={openTerms}
                    className="text-[#8f0d0d] hover:underline inline-flex items-center"
                  >
                    Terms
                    <ExternalLink className="h-3 w-3 ml-1" />
                  </button>{" "}
                  &{" "}
                  <button
                    type="button"
                    onClick={openPrivacy}
                    className="text-[#8f0d0d] hover:underline inline-flex items-center"
                  >
                    Privacy Policy
                    <ExternalLink className="h-3 w-3 ml-1" />
                  </button>
                </Label>
              </div>
            </div>
            
            <Button 
              type="submit"
              className="w-full bg-[#8f0d0d] hover:bg-[#6c0a0a] text-white"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </form>
          
          {/* Demo Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-blue-800">
                <p className="font-medium">Demo Login</p>
                <p>Use any email and password combination to test the system.</p>
                <p className="mt-1 text-xs">Example: demo@test.com / password123</p>
              </div>
            </div>
          </div>
          
          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded-lg text-sm">
              {error}
            </div>
          )}
          
          {/* Google OAuth Configuration Warning */}
          {showDemoInfo && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <div className="flex items-start space-x-2">
                <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-yellow-800">
                  <p className="font-medium">Google OAuth Not Configured</p>
                  <p>To enable Google login, you need to:</p>
                  <ol className="list-decimal list-inside mt-1 space-y-1">
                    <li>Create a <code className="bg-yellow-100 px-1 rounded">.env.local</code> file</li>
                    <li>Add your Google OAuth credentials</li>
                    <li>Restart the development server</li>
                  </ol>
                  <p className="mt-2 text-xs">See <code className="bg-yellow-100 px-1 rounded">env.example</code> for details</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf] grid place-items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8f0d0d] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  )
}


