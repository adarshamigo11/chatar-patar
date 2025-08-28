"use client"

import { Button } from "@/components/ui/button"
import { Users, MapPin } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        preload="metadata"
      >
        <source src="/Chatar-Patar-001.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-[#8f0d0d]/35 to-black/40"></div>

      {/* Hero Content */}
      <div className="relative z-10 text-center text-white max-w-6xl mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            India's #1 <span className="gradient-text">Street Food</span> Franchise
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Join 500+ successful franchisees across 200+ cities. Start your profitable street food business today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link href="/franchising">
              <Button className="btn-gradient">
                🚀 Get Franchise Today
              </Button>
            </Link>
            <Link href="/roi-calculator">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#8f0d0d] text-lg font-bold px-8 py-4 rounded-full bg-transparent">
                📈 Calculate ROI
              </Button>
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-lg">
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">500+ Outlets</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">200+ Cities</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">₹5L Investment</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          <div className="rounded-xl px-5 py-4 bg-black/35 backdrop-blur border border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-white/15 text-white flex items-center justify-center">
                <Users className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold leading-none">500+</div>
                <div className="text-white/80 font-medium">Happy Franchisees</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl px-5 py-4 bg-black/35 backdrop-blur border border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-[#FFED00]/80 text-black flex items-center justify-center">
                <MapPin className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold leading-none">200+</div>
                <div className="text-white/80 font-medium">Cities Covered</div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="flex items-center justify-center space-x-6 pt-4">
          <div className="text-sm text-white/90">Trusted by:</div>
          <div className="flex items-center space-x-4">
            <div className="px-3 py-1 rounded-full bg-white/15 text-white text-sm font-medium">🏆 Harvard Recognized</div>
            <div className="px-3 py-1 rounded-full bg-white/15 text-white text-sm font-medium">✅ ISO Certified</div>
          </div>
        </div>
      </div>

      {/* Bokeh Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="bokeh-amber bokeh-sm animate-float" style={{ top: "15%", left: "20%" }} />
        <div className="bokeh-amber bokeh-md animate-float" style={{ top: "40%", left: "70%" }} />
        <div className="bokeh-amber bokeh-lg animate-float" style={{ top: "70%", left: "30%" }} />
      </div>
    </section>
  )
}
