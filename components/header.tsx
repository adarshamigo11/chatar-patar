"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown, Menu, X, User, LogOut, Phone, Mail, MapPin } from "lucide-react"
import { useSession, signOut } from "next-auth/react"

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { data: session } = useSession()

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" })
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Info Bar */}
      <div className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white py-3 text-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>+91 90093 24243</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>info@chatarpatar.in</span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <MapPin className="h-4 w-4" />
            <span>India's #1 Street Food Franchise</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group flex-shrink-0">
            <Image
              src="/Chatar Patar Logo Web@2x.png"
              alt="Chatar Patar"
              width={260}
              height={90}
              sizes="(max-width: 768px) 180px, 260px"
              priority
              className="h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <Link href="/" className="px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-all duration-200 font-medium">
              Home
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-all duration-200 font-medium">
                  About
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 mt-2 bg-white text-gray-800 border border-[#FFED00]/60 shadow-xl rounded-xl overflow-hidden">
                <DropdownMenuItem asChild>
                  <Link href="/about" className="px-4 py-3 hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors">
                    About Us
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/founder-story" className="px-4 py-3 hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors">
                    Founder Story
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/team" className="px-4 py-3 hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors">
                    Our Team
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/in-press" className="px-4 py-3 hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors">
                    In Press
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-all duration-200 font-medium">
                  Franchising
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 mt-2 bg-white text-gray-800 border border-[#FFED00]/60 shadow-xl rounded-xl overflow-hidden">
                <DropdownMenuItem asChild>
                  <Link href="/franchising" className="px-4 py-3 hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors">
                    Franchise Opportunity
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/investment" className="px-4 py-3 hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors">
                    Investment Details
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/support" className="px-4 py-3 hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors">
                    Franchise Support
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/apply" className="px-4 py-3 hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors">
                    Apply Now
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/careers" className="px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-all duration-200 font-medium">
              Careers
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-all duration-200 font-medium">
                  Products
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 mt-2 bg-white text-gray-800 border border-[#FFED00]/60 shadow-xl rounded-xl overflow-hidden">
                <DropdownMenuItem asChild>
                  <Link href="/products" className="px-4 py-3 hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors">
                    Our Products
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/menu" className="px-4 py-3 hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors">
                    Menu
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/gallery" className="px-4 py-3 hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors">
                    Gallery
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/blogs" className="px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-all duration-200 font-medium">
              Blogs
            </Link>

            <Link href="/contact" className="px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-all duration-200 font-medium">
              Contact
            </Link>
          </nav>

          {/* Auth & CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            {session ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="px-4 py-2 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-all duration-200">
                    <User className="h-4 w-4 mr-2" />
                    {session.user?.name || "Account"}
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 mt-2">
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="px-4 py-3 hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors">
                      <User className="h-4 w-4 mr-2" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout} className="px-4 py-3 hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors cursor-pointer">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login">
                <Button variant="ghost" className="px-4 py-2 text-gray-700 hover:text-[#8f0d0d] transition-all duration-200 font-medium">
                  Sign In
                </Button>
              </Link>
            )}
            <Link href="/franchising">
              <Button className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] hover:from-[#ffe800] hover:to-[#6c0a0a] text-[#1a1a1a] hover:text-white font-semibold px-6 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105">
                Get Franchise
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <div className="container mx-auto px-4 py-4 space-y-1">
            <Link href="/" className="block px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors font-medium">
              Home
            </Link>
            <Link href="/about" className="block px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors font-medium">
              About Us
            </Link>
            <Link href="/franchising" className="block px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors font-medium">
              Franchising
            </Link>
            <Link href="/careers" className="block px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors font-medium">
              Careers
            </Link>
            <Link href="/products" className="block px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors font-medium">
              Products
            </Link>
            <Link href="/menu" className="block px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors font-medium">
              Menu
            </Link>
            <Link href="/gallery" className="block px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors font-medium">
              Gallery
            </Link>
            <Link href="/blogs" className="block px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors font-medium">
              Blogs
            </Link>
            <Link href="/contact" className="block px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors font-medium">
              Contact
            </Link>
            {session ? (
              <>
                <Link href="/dashboard" className="block px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors font-medium">
                  <User className="h-4 w-4 inline mr-2" />
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors font-medium"
                >
                  <LogOut className="h-4 w-4 inline mr-2" />
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" className="block px-4 py-3 rounded-lg hover:bg-[#fff9bf] text-gray-700 hover:text-[#8f0d0d] transition-colors font-medium">
                Sign In
              </Link>
            )}
            <Link href="/franchising">
              <Button className="w-full bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] hover:from-[#ffe800] hover:to-[#6c0a0a] text-[#1a1a1a] hover:text-white font-semibold px-6 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105">
                Get Franchise
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
