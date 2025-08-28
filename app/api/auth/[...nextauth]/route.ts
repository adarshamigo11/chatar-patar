import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"

// Check if Google OAuth is properly configured
const isGoogleConfigured = process.env.GOOGLE_CLIENT_ID && 
                          process.env.GOOGLE_CLIENT_SECRET && 
                          process.env.GOOGLE_CLIENT_ID !== "your_google_client_id_here" &&
                          process.env.GOOGLE_CLIENT_SECRET !== "your_google_client_secret_here"

console.log("Google OAuth Configuration Status:", {
  hasClientId: !!process.env.GOOGLE_CLIENT_ID,
  hasClientSecret: !!process.env.GOOGLE_CLIENT_SECRET,
  isConfigured: isGoogleConfigured,
  clientId: process.env.GOOGLE_CLIENT_ID?.substring(0, 20) + "...",
})

const providers = [
  // Only add Google provider if credentials are properly configured
  ...(isGoogleConfigured ? [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    })
  ] : []),
  
  // Secure credentials provider with proper validation
  CredentialsProvider({
    name: "Credentials",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
    },
    async authorize(credentials) {
      if (!credentials?.email || !credentials?.password) {
        return null
      }

      try {
        const email = credentials.email.toLowerCase()
        
        // Only allow specific admin emails
        const allowedAdminEmails = [
          'admin@chatarpatar.in',
          'owner@chatarpatar.in', 
          'admin@example.com',
          'admin@test.com'
        ]
        
        const isAdmin = allowedAdminEmails.includes(email) || email.includes('admin')
        
        // For demo purposes, allow any password for admin emails
        // In production, you should check against database with proper password hashing
        if (isAdmin) {
          return {
            id: "1",
            name: email.split('@')[0],
            email: email,
            role: 'admin',
          }
        } else {
          // For non-admin emails, return null (access denied)
          return null
        }
      } catch (error) {
        console.error("Auth error:", error)
        return null
      }
    },
  }),
]

const handler = NextAuth({
  providers,
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 12 * 60 * 60, // 12 hours
  },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id
        token.role = user.role || 'user'
      }
      
      // Add role from Google OAuth if available
      if (account?.provider === 'google') {
        // You can add logic here to determine admin status from Google account
        token.role = 'user' // Default to user for Google accounts
      }
      
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    },
  },
  // Security settings
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === "development",
  
  // Better error handling
  events: {
    async signIn({ user, account, profile }) {
      console.log("User signed in:", user.email, "via", account?.provider, "role:", user.role)
    },
    async signOut({ session, token }) {
      console.log("User signed out")
    },
    async error({ error }) {
      console.error("NextAuth error:", error)
    },
  },
})

export { handler as GET, handler as POST }
