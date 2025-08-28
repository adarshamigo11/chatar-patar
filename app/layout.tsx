import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { FloatingCTA } from "@/components/floating-cta"
import Analytics from "@/components/analytics"
import { AuthProvider } from "@/components/auth-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Chatar Patar - India's #1 Street Food Franchise Brand",
  description: "Join India's largest street food franchise network with 500+ outlets across 200+ cities. Start your profitable business with proven ROI.",
  keywords: "street food franchise, pani puri franchise, chaat franchise, food business, franchise opportunity, chatar patar",
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
  },
  icons: {
    icon: "/Chatar Patar Logo Web@2x.png",
    shortcut: "/Chatar Patar Logo Web@2x.png",
    apple: "/Chatar Patar Logo Web@2x.png",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <Analytics />
          <Header />
          {children}
          <Footer />
          <FloatingCTA />
        </AuthProvider>
      </body>
    </html>
  )
}
