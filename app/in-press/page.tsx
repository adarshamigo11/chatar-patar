import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Award, Star, Users, TrendingUp, Play, ExternalLink } from "lucide-react"

export const metadata = {
  title: "In Press - Chatar Patar Media Coverage & News",
  description:
    "Latest news and media coverage about Chatar Patar. Featured in leading publications for franchise success and innovation.",
  keywords: "chatar patar news, media coverage, press releases, franchise news",
}

export default function InPressPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-black mb-6">In The Press</h1>
          <h2 className="text-3xl font-bold mb-8 text-yellow-100">Media coverage and recognition</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            🏆 Discover how Chatar Patar has been featured in leading media outlets, won prestigious awards,
            and gained recognition for our innovative business model and success stories.
          </p>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Awards & Recognition</h2>
            <p className="text-xl text-gray-600">Celebrating our achievements and industry recognition</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "CNBC Masterpreneur Award",
                description: "Winner of CNBC Masterpreneur Season 2 Zonal Round - recognizing entrepreneurial excellence",
                image: "/cnbc-masterpreneur-award.png",
                year: "2019",
                category: "Entrepreneurship",
                icon: Award
              },
              {
                title: "Harvard Case Study",
                description: "Featured in Harvard University case study for innovative franchise business model",
                image: "/harvard-case-study.png",
                year: "2016",
                category: "Academic Recognition",
                icon: Star
              },
              {
                title: "Super Startup Asia",
                description: "Winner of Super Startup Asia 2018 Award for innovative business concepts",
                image: "/placeholder.jpg",
                year: "2018",
                category: "Startup Excellence",
                icon: TrendingUp
              },
              {
                title: "ISO Certification",
                description: "Achieved ISO certification for quality management and food safety standards",
                image: "/placeholder.jpg",
                year: "2020",
                category: "Quality Standards",
                icon: Award
              },
              {
                title: "Franchise Excellence",
                description: "Recognized for outstanding franchise support and training programs",
                image: "/placeholder.jpg",
                year: "2022",
                category: "Franchise Support",
                icon: Users
              },
              {
                title: "Food Safety Award",
                description: "Awarded for maintaining highest standards of food safety and hygiene",
                image: "/placeholder.jpg",
                year: "2023",
                category: "Food Safety",
                icon: Star
              }
            ].map((award, index) => (
              <Card key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-2">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <award.icon className="h-8 w-8" />
                  </div>
                  <div className="text-center mb-4">
                    <div className="text-sm bg-yellow-100 text-[#8f0d0d] px-3 py-1 rounded-full inline-block mb-2">
                      {award.year}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{award.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{award.description}</p>
                    <div className="text-xs bg-yellow-100 text-[#8f0d0d] px-2 py-1 rounded-full">
                      {award.category}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Media Coverage */}
      <section className="py-16 bg-[#fffef5]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Media Coverage</h2>
            <p className="text-xl text-gray-600">Featured in leading publications and news outlets</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Economic Times",
                description: "Coverage of our franchise expansion and business model innovation",
                date: "March 2024",
                link: "#",
                logo: "ET"
              },
              {
                title: "Business Standard",
                description: "Feature article on street food franchise opportunities in India",
                date: "February 2024",
                link: "#",
                logo: "BS"
              },
              {
                title: "CNBC TV18",
                description: "Interview with founder Prashant Kulkarni on entrepreneurship journey",
                date: "January 2024",
                link: "#",
                logo: "CNBC"
              },
              {
                title: "YourStory",
                description: "Startup story and growth journey of Chatar Patar",
                date: "December 2023",
                link: "#",
                logo: "YS"
              }
            ].map((media, index) => (
              <Card key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white rounded-lg flex items-center justify-center font-bold text-lg">
                      {media.logo}
                    </div>
                    <div className="text-sm text-gray-500">{media.date}</div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{media.title}</h3>
                  <p className="text-gray-600 mb-4">{media.description}</p>
                  <Button className="bg-[#8f0d0d] hover:bg-[#6c0a0a] text-white">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Read Article
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Success Stories</h2>
            <p className="text-xl text-gray-600">Real stories from our franchisees and team members</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "From Employee to Entrepreneur",
                description: "How Rajesh transformed from a corporate employee to a successful franchise owner",
                image: "/indian-businessman-smiling.png",
                video: true
              },
              {
                title: "Building a Family Business",
                description: "The Patel family's journey of building multiple successful outlets",
                image: "/indian-entrepreneur-happy.png",
                video: true
              },
              {
                title: "Harvard Case Study Presentation",
                description: "Watch our founder present the Chatar Patar case study at Harvard University",
                image: "/harvard-presentation.png",
                video: true
              },
              {
                title: "CNBC Award Ceremony",
                description: "Highlights from the prestigious CNBC Masterpreneur award ceremony",
                image: "/cnbc-award-ceremony.png",
                video: true
              }
            ].map((story, index) => (
              <Card key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
                <div className="relative">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-48 object-cover"
                  />
                  {story.video && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Button className="bg-white text-gray-900 hover:bg-gray-100">
                        <Play className="h-5 w-5 mr-2" />
                        Watch Video
                      </Button>
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{story.title}</h3>
                  <p className="text-gray-600">{story.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-black mb-6">Be Part of Our Success Story! 🚀</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Join thousands of successful franchisees who have built profitable businesses with Chatar Patar.
            Start your journey today and be featured in our success stories!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-[#8f0d0d] hover:bg-gray-100 px-8 py-4 text-lg font-bold rounded-full shadow-xl">
              Download Press Kit
            </Button>
            <Button className="border-2 border-white text-white hover:bg-white hover:text-[#8f0d0d] px-8 py-4 text-lg font-bold bg-transparent rounded-full">
              Contact Media Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
