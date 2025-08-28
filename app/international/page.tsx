import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Globe, MapPin, Star, Users, Award, TrendingUp } from "lucide-react"

const countries = [
  {
    name: "Canada",
    cities: ["Toronto", "Vancouver", "Montreal"],
    outlets: "8+ Outlets",
    image: "/canada-toronto-cn-tower.png",
    flag: "🇨🇦",
    description: "Growing interest in international cuisine and popularity of Indian food",
    successRate: "92%",
    investment: "CAD 150K-200K"
  },
  {
    name: "Nepal",
    cities: ["Kathmandu", "Pokhara"],
    outlets: "5+ Outlets",
    image: "/nepal-kathmandu-durbar-square.png",
    flag: "🇳🇵",
    description: "Strong cultural connection and love for Indian street food",
    successRate: "95%",
    investment: "NPR 80L-1.2Cr"
  },
  {
    name: "Australia",
    cities: ["Sydney", "Melbourne"],
    outlets: "3+ Outlets",
    image: "/australia-sydney-opera-house.png",
    flag: "🇦🇺",
    description: "Multicultural society with growing Indian diaspora",
    successRate: "88%",
    investment: "AUD 120K-180K"
  },
  {
    name: "United Kingdom",
    cities: ["London", "Birmingham", "Manchester"],
    outlets: "12+ Outlets",
    image: "/uk-london-big-ben.png",
    flag: "🇬🇧",
    description: "Large Indian community and strong demand for authentic cuisine",
    successRate: "94%",
    investment: "GBP 100K-150K"
  },
]

export default function InternationalPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-black mb-6">International Expansion</h1>
          <h2 className="text-3xl font-bold mb-8 text-yellow-100">Taste the vibrant colors of India</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            🌏 Indian street food has always been a popular choice among food lovers all over the world. Chatar Patar
            has made a mark in spreading the taste of Indian street food across the globe.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-lg">
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">4 Countries</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">16+ International Outlets</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">Global Presence</span>
            </div>
          </div>
        </div>
      </section>

      {/* Countries Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              <span className="gradient-text">Global Presence</span>
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
              Founded in 2011, the brand has quickly established its presence in multiple countries
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {countries.map((country, index) => (
              <Card key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-2 overflow-hidden">
                <div className="relative">
                  <img
                    src={country.image || "/placeholder.svg?height=250&width=400"}
                    alt={`${country.name} - International Expansion`}
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-2xl shadow-lg">
                    {country.flag}
                  </div>
                  <div className="absolute top-4 right-4 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    {country.outlets}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-black text-gray-900 mb-4 flex items-center">
                    <Globe className="h-6 w-6 text-[#8f0d0d] mr-2" />
                    {country.name}
                  </h3>
                  <div className="mb-4">
                    <h4 className="font-bold text-gray-700 mb-2">Cities:</h4>
                    <div className="flex flex-wrap gap-2">
                      {country.cities.map((city, cityIndex) => (
                        <span key={cityIndex} className="bg-yellow-100 text-[#8f0d0d] px-3 py-1 rounded-full text-sm font-medium">
                          <MapPin className="h-3 w-3 inline mr-1" />
                          {city}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4 font-medium">{country.description}</p>
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Success Rate:</span>
                      <span className="font-bold text-green-600">{country.successRate}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Investment:</span>
                      <span className="font-bold text-[#8f0d0d]">{country.investment}</span>
                    </div>
                  </div>
                  <Button className="btn-gradient w-full">
                    🚀 Start International Franchise
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Story */}
      <section className="py-16 bg-[#fffef5]">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">International Success Story</h2>
            <Card className="bg-white rounded-xl shadow-lg border border-gray-100">
              <CardContent className="p-8">
                <p className="text-lg text-gray-700 leading-relaxed mb-6 font-medium">
                  "Chatar Patar's success in multiple countries can be attributed to its unique twist on traditional
                  Indian street food, innovative menu, quality service, and affordable prices. We have been successful
                  in catering to the local taste buds of each country while staying true to our Indian roots."
                </p>
                <div className="flex items-center justify-center space-x-4">
                  <div className="flex items-center">
                    <Star className="h-5 w-5 text-yellow-500 fill-current" />
                    <Star className="h-5 w-5 text-yellow-500 fill-current" />
                    <Star className="h-5 w-5 text-yellow-500 fill-current" />
                    <Star className="h-5 w-5 text-yellow-500 fill-current" />
                    <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  </div>
                  <span className="text-gray-600 font-medium">4.8/5 International Rating</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-black mb-6">Join the Indian street food revolution today! 🌍</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Ready to bring authentic Indian street food to your country? Let's discuss international franchise
            opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-[#8f0d0d] hover:bg-gray-100 px-8 py-4 text-lg font-bold rounded-full shadow-xl">
              🚀 Start International Franchise
            </Button>
            <Button className="border-2 border-white text-white hover:bg-white hover:text-[#8f0d0d] px-8 py-4 text-lg font-bold bg-transparent rounded-full">
              📞 Contact International Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
