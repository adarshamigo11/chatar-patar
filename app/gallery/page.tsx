import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Camera } from "lucide-react"

const galleryItems = [
  { title: "Outlet Opening Ceremony", image: "/gallery-outlet-opening.png", type: "image", category: "Events" },
  { title: "Food Preparation Process", image: "/gallery-food-prep.png", type: "video", category: "Behind Scenes" },
  { title: "Happy Customers", image: "/gallery-happy-customers.png", type: "image", category: "Customer Experience" },
  { title: "Franchise Training", image: "/gallery-training.png", type: "video", category: "Training" },
  { title: "Award Ceremony", image: "/gallery-awards.png", type: "image", category: "Achievements" },
  { title: "Team Building", image: "/gallery-team.png", type: "video", category: "Team" },
  { title: "Street Food Festival", image: "/gallery-festival.png", type: "image", category: "Events" },
  { title: "Cooking Competition", image: "/gallery-competition.png", type: "video", category: "Events" },
  { title: "Celebrity Visit", image: "/gallery-celebrity.png", type: "image", category: "Special Moments" },
  { title: "International Expansion", image: "/gallery-international.png", type: "video", category: "Global" },
  { title: "Founder Interview", image: "/gallery-founder-interview.png", type: "video", category: "Leadership" },
  { title: "Food Photography", image: "/gallery-food-photos.png", type: "image", category: "Products" },
]

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-black mb-6">Gallery</h1>
          <h2 className="text-3xl font-bold mb-8 text-yellow-100">Best moments from our brand's journey</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            📷 Welcome to our Image Gallery, where we showcase some of the best moments from our brand's journey. From
            the early days of our brand's inception to our latest milestones, these images capture the essence of what
            makes our brand so special.
          </p>
          <Button className="bg-white text-[#8f0d0d] hover:bg-gray-100 px-8 py-4 text-lg font-bold rounded-full shadow-xl">
            🎯 See Products
          </Button>
        </div>
      </section>

      

      {/* Gallery Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Journey in <span className="gradient-text">Pictures</span>
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
              Through our images, you can get a glimpse of the passion and dedication that drives us to create the best
              possible food and service for our customers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {galleryItems.map((item, index) => (
              <Card key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-2 overflow-hidden group">
                <div className="relative">
                  <img
                    src={item.image || "/placeholder.svg?height=250&width=400"}
                    alt={item.title}
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                  />
                  {item.type === "video" && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button className="bg-white text-gray-900 hover:bg-gray-100 rounded-full p-4">
                        <Play className="h-6 w-6" />
                      </Button>
                    </div>
                  )}
                  <div className="absolute top-3 left-3 bg-yellow-100 text-[#8f0d0d] px-3 py-1 rounded-full text-sm font-medium">
                    {item.category}
                  </div>
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm p-2 rounded-full shadow-lg">
                    {item.type === "video" ? (
                      <Play className="h-4 w-4 text-[#8f0d0d]" />
                    ) : (
                      <Camera className="h-4 w-4 text-[#8f0d0d]" />
                    )}
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-black text-gray-900 hover:text-[#8f0d0d] transition-colors text-lg">
                    {item.title}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-16 bg-[#fffef5]">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Featured Moment</h2>
            <Card className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="relative">
                <img
                  src="/actor-mahesh-manjrekar.png"
                  alt="Actor Mahesh Manjrekar with Chatar Patar"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-2xl font-bold">Actor Mahesh Manjrekar</h3>
                  <p className="text-lg opacity-90">Celebrity endorsement and visit</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-black mb-6">Want to be part of our gallery? 📸</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Join our franchise family and create your own success story that we'll proudly showcase in our gallery!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-[#8f0d0d] hover:bg-gray-100 px-8 py-4 text-lg font-bold rounded-full shadow-xl">
              🚀 Start Your Journey
            </Button>
            <Button className="border-2 border-white text-white hover:bg-white hover:text-[#8f0d0d] px-8 py-4 text-lg font-bold bg-transparent rounded-full">
              📞 Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
