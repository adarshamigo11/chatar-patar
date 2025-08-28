"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import ROICalculator from "@/components/roi-calculator"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  const [videos, setVideos] = useState<any[]>([])
  const [recipes, setRecipes] = useState<any[]>([])
  const [plans, setPlans] = useState<any[]>([])
  const [activeVideo, setActiveVideo] = useState<any | null>(null)
  const [showRoi, setShowRoi] = useState(false)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?redirect=/dashboard")
    }
  }, [status, router])

  useEffect(() => {
    const load = async () => {
      try {
        const [v, r, p] = await Promise.all([
          fetch("/api/admin/training-videos").then((r) => r.json()),
          fetch("/api/admin/recipe-plans").then((r) => r.json()),
          fetch("/api/admin/franchise-plans").then((r) => r.json()),
        ])
        setVideos(v); setRecipes(r); setPlans(p)
      } catch {}
    }
    load()
  }, [])

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8f0d0d] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      <div className="container mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-black text-gray-900">Customer Dashboard</h1>
          <div className="text-sm text-gray-600">
            Welcome, {session.user?.name || session.user?.email}
          </div>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* ROI Launcher Card (calculator opens on click) */}
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-xl">ROI Calculator</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-between gap-4">
                <p className="text-gray-600 text-sm">Estimate profits and payback period for your outlet.</p>
                <Button onClick={() => setShowRoi(true)} className="bg-[#8f0d0d] hover:bg-[#6c0a0a] text-white">Open</Button>
              </CardContent>
            </Card>

            {/* Training Videos Grid */}
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-xl">Training Videos</CardTitle>
              </CardHeader>
              <CardContent>
                {videos.length === 0 ? (
                  <p className="text-gray-600 text-sm">No videos yet.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
                    {videos.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setActiveVideo(v)}
                        className="group text-left rounded-2xl border border-[#8f0d0d]/20 bg-white overflow-hidden shadow-md hover:shadow-lg transition"
                      >
                        <div className="aspect-video bg-[#fffef5] grid place-items-center text-[#8f0d0d]">
                          {v.thumbnail ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={v.thumbnail} alt={v.title} className="h-full w-full object-cover" />
                          ) : (
                            <div className="text-sm opacity-80">Click to play</div>
                          )}
                        </div>
                        <div className="p-4">
                          <div className="font-semibold text-base line-clamp-2 group-hover:underline">{v.title}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          <aside className="space-y-4">
            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold mb-2">Recipe Plans</h2>
              {recipes.length === 0 ? (
                <p className="text-gray-600 text-sm">No recipe plans yet.</p>
              ) : (
                <ul className="text-sm list-disc ml-4 space-y-1">
                  {recipes.slice(0,5).map((v) => (
                    <li key={v.id}>{v.title}{v.documentUrl ? (<a className="text-[#8f0d0d] hover:underline ml-1" href={v.documentUrl} target="_blank">(doc)</a>) : null}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold mb-2">Franchise Plans</h2>
              {plans.length === 0 ? (
                <p className="text-gray-600 text-sm">No franchise plans yet.</p>
              ) : (
                <ul className="text-sm list-disc ml-4 space-y-1">
                  {plans.slice(0,5).map((v) => (
                    <li key={v.id}>{v.name}{v.priceINR ? ` — ₹${v.priceINR.toLocaleString("en-IN")}` : ""}</li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Video Player Modal */}
      <Dialog open={!!activeVideo} onOpenChange={(open) => { if (!open) setActiveVideo(null) }}>
        <DialogContent className="w-[92vw] max-w-4xl p-0 overflow-hidden">
          <DialogHeader className="px-4 pt-4 pb-2">
            <DialogTitle className="text-xl">{activeVideo?.title}</DialogTitle>
          </DialogHeader>
          <div className="px-4 pb-4">
            {activeVideo && isYouTube(activeVideo.url) ? (
              <div className="aspect-video w-full">
                <iframe
                  className="h-full w-full rounded"
                  src={toYouTubeEmbed(activeVideo.url)}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="aspect-video w-full">
                <video
                  key={activeVideo?.url}
                  className="h-full w-full rounded"
                  controls
                  playsInline
                  preload="metadata"
                  onError={() => alert("Cannot play this file. Please upload MP4/WebM/Ogg.")}
                >
                  <source src={activeVideo?.url} type={mimeFromUrl(activeVideo?.url || "")} />
                  Your browser does not support HTML5 video.
                </video>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* ROI Calculator Modal */}
      <Dialog open={showRoi} onOpenChange={(open) => setShowRoi(open)}>
        <DialogContent variant="fullscreen" className="bg-white">
          <DialogHeader className="px-6 py-4 border-b bg-white sticky top-0 z-10 flex items-center justify-between">
            <DialogTitle className="text-2xl">ROI Calculator</DialogTitle>
            <DialogClose asChild>
              <button aria-label="Close" className="rounded-full p-2 hover:bg-gray-100 active:bg-gray-200 transition">
                <X className="h-5 w-5" />
              </button>
            </DialogClose>
          </DialogHeader>
          <div className="h-[calc(100vh-64px)] overflow-auto bg-[#fffef5]">
            <ROICalculator mode="modal" />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function isYouTube(url: string): boolean {
  try {
    const u = new URL(url, typeof window !== "undefined" ? window.location.origin : "http://localhost")
    return u.hostname.includes("youtube.com") || u.hostname.includes("youtu.be")
  } catch {
    return false
  }
}

function toYouTubeEmbed(url: string): string {
  try {
    const u = new URL(url, typeof window !== "undefined" ? window.location.origin : "http://localhost")
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace("/", "")
      return `https://www.youtube.com/embed/${id}`
    }
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v")
      if (id) return `https://www.youtube.com/embed/${id}`
    }
    return url
  } catch {
    return url
  }
}

function mimeFromUrl(url: string): string {
  try {
    const lower = url.split("?")[0].toLowerCase()
    if (lower.endsWith(".mp4")) return "video/mp4"
    if (lower.endsWith(".webm")) return "video/webm"
    if (lower.endsWith(".ogg") || lower.endsWith(".ogv")) return "video/ogg"
    return "video/mp4"
  } catch {
    return "video/mp4"
  }
}


