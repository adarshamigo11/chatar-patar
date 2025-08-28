import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Award, TrendingUp, Users, Heart, Star, Play } from "lucide-react"

export default function FounderStoryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-black mb-6">Founder Story</h1>
          <h2 className="text-3xl font-bold mb-8 text-yellow-100">The journey of Prashant Kulkarni</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            🚀 From a small street food cart to India's #1 street food franchise network. Discover the inspiring story
            behind Chatar Patar's success.
          </p>
        </div>
      </section>

      {/* Founder Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Meet Prashant Kulkarni</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Born and raised in Mumbai, Prashant Kulkarni had a deep passion for authentic Indian street food from
                an early age. His journey began in 2011 with a simple vision - to bring the authentic flavors of
                Indian street food to every corner of the country.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                What started as a small cart serving traditional chaat and pani puri has now grown into India's
                largest street food franchise network with over 500 outlets across 200+ cities.
              </p>
              <div className="flex items-center space-x-4">
                <Button className="btn-gradient">
                  <Play className="h-4 w-4 mr-2" />
                  Watch Interview
                </Button>
                <Button variant="outline" className="border-2 border-[#8f0d0d] text-[#8f0d0d] hover:bg-[#fff9bf]">
                  Download Bio
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/PKI.JPG"
                alt="Prashant Kulkarni - Founder of Chatar Patar"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white p-4 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold">2011</div>
                  <div className="text-sm">Founded</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Milestones */}
      <section className="py-16 bg-[#fffef5]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Key Milestones</h2>
            <p className="text-xl text-gray-600">The journey from a single cart to a nationwide franchise empire</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                year: "2011",
                title: "First Cart",
                description: "Started with a single street food cart in Mumbai",
                icon: Heart,
              },
              {
                year: "2015",
                title: "First Outlet",
                description: "Opened the first permanent outlet in Mumbai",
                icon: TrendingUp,
              },
              {
                year: "2018",
                title: "Franchise Model",
                description: "Launched the franchise business model",
                icon: Users,
              },
              {
                year: "2020",
                title: "100 Outlets",
                description: "Reached 100 franchise outlets across India",
                icon: Award,
              },
              {
                year: "2022",
                title: "International",
                description: "Expanded to international markets",
                icon: Star,
              },
              {
                year: "2024",
                title: "500+ Outlets",
                description: "Became India's largest street food franchise",
                icon: Award,
              },
            ].map((milestone, index) => (
              <Card key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-2">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <milestone.icon className="h-8 w-8" />
                  </div>
                  <div className="text-3xl font-bold text-[#8f0d0d] mb-2">{milestone.year}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
                  <p className="text-gray-600">{milestone.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Vision</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To become the world's most trusted and loved street food brand, bringing authentic Indian flavors
                to every corner of the globe while creating opportunities for thousands of entrepreneurs.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#8f0d0d] rounded-full mt-2"></div>
                  <p className="text-gray-600">Global expansion in 50+ countries</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#8f0d0d] rounded-full mt-2"></div>
                  <p className="text-gray-600">10,000+ franchise outlets worldwide</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#8f0d0d] rounded-full mt-2"></div>
                  <p className="text-gray-600">Preserve and promote Indian street food culture</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To empower entrepreneurs with a proven business model that combines authentic taste, quality
                service, and profitable returns, while maintaining the highest standards of food safety and
                customer satisfaction.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#8f0d0d] rounded-full mt-2"></div>
                  <p className="text-gray-600">Provide comprehensive training and support</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#8f0d0d] rounded-full mt-2"></div>
                  <p className="text-gray-600">Ensure consistent quality across all outlets</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#8f0d0d] rounded-full mt-2"></div>
                  <p className="text-gray-600">Create sustainable business opportunities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-black mb-6">Be Part of Our Success Story! 🚀</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Join thousands of successful franchisees who have built profitable businesses with Chatar Patar.
            Start your journey today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-[#8f0d0d] hover:bg-gray-100 px-8 py-4 text-lg font-bold rounded-full shadow-xl">
              🚀 Get Franchise Today
            </Button>
            <Button className="border-2 border-white text-white hover:bg-white hover:text-[#8f0d0d] px-8 py-4 text-lg font-bold bg-transparent rounded-full">
              📞 Call: +91 90093 24243
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
