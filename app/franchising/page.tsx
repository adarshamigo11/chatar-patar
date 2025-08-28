import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DollarSign, TrendingUp, Award, Users, CheckCircle, Play } from "lucide-react"

export default function FranchisingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Franchising</h1>
            <p className="text-xl mb-8 opacity-90">
              World's first "Do it yourself" franchise giving you knowledge and freedom to execute your street food
              business
            </p>
            <p className="text-lg mb-8 opacity-80">
              Are you looking to start food franchise business? You're at right place, we at Chatar Patar proud to
              introduce the most efficient street food franchise models; each model has its own specialty.
            </p>
            <Button size="lg" className="bg-white text-[#8f0d0d] hover:bg-gray-100 px-8 py-4 text-lg">
              Start Now
            </Button>
          </div>
        </div>
      </section>

      {/* Franchise Models */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Join our food franchise family</h2>
            <p className="text-xl text-gray-600">Choose the model that fits your investment and goals</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="text-center shadow-xl border-2 border-yellow-200">
              <CardContent className="p-8">
                <div className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  K
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Kiosk Model</h3>
                <div className="text-4xl font-bold text-[#8f0d0d] mb-4">₹5L</div>
                <p className="text-gray-600 mb-6">Open a "Kiosk" model chaat outlet franchise (Single outlet)</p>
                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Compact setup
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Low investment
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Quick ROI
                  </li>
                </ul>
                <Button className="w-full btn-gradient">
                  Choose Kiosk
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center shadow-xl border-2 border-yellow-200">
              <CardContent className="p-8">
                <div className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  H
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Hangout Model</h3>
                <div className="text-4xl font-bold text-[#8f0d0d] mb-4">₹12L</div>
                <p className="text-gray-600 mb-6">"Hangout" outlet can be opened with an investment of 12L rupees</p>
                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Medium space
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Dine-in facility
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Higher revenue
                  </li>
                </ul>
                <Button className="w-full btn-gradient">
                  Choose Hangout
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center shadow-xl border-2 border-yellow-200">
              <CardContent className="p-8">
                <div className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  M
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Mega Model</h3>
                <div className="text-4xl font-bold text-[#8f0d0d] mb-4">₹15L</div>
                <p className="text-gray-600 mb-6">
                  With an investment of 15L rupees you can open up a "Mega" outlet of Chatar Patar
                </p>
                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Large outlet
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Full menu
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Maximum profit
                  </li>
                </ul>
                <Button className="w-full btn-gradient">
                  Choose Mega
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Chatar Patar */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Chatar Patar franchise</h2>
            <p className="text-xl text-gray-600">We have solution to all challenges in food business</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: DollarSign,
                title: "Low investment with high ROI",
                desc: "Start with minimal investment and get maximum returns",
              },
              {
                icon: Award,
                title: "Scrumptious menu self-developed",
                desc: "Unique recipes developed by our expert team",
              },
              { icon: Users, title: "Standard operational procedures", desc: "Proven systems for smooth operations" },
              {
                icon: TrendingUp,
                title: "Brand recognition in market",
                desc: "Established brand with strong market presence",
              },
              {
                icon: CheckCircle,
                title: "Consistent innovations",
                desc: "Continuous product and service innovations",
              },
              {
                icon: Award,
                title: "Leading brand in foodservice sector",
                desc: "Industry leader with proven track record",
              },
            ].map((feature, index) => (
              <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <feature.icon className="h-12 w-12 text-[#8f0d0d] mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Franchise Gallery</h2>
            <p className="text-xl text-gray-600">See our successful franchise outlets and training programs</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Training Program", image: "/franchise-training.png", type: "video" },
              { title: "Kiosk Model Outlet", image: "/kiosk-outlet.png", type: "image" },
              { title: "Mega Outlet Setup", image: "/mega-outlet.png", type: "image" },
              { title: "Success Stories", image: "/success-stories.png", type: "video" },
              { title: "Food Preparation", image: "/food-preparation.png", type: "image" },
              { title: "Customer Experience", image: "/customer-experience.png", type: "video" },
            ].map((item, index) => (
              <Card key={index} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative">
                  <img
                    src={item.image || "/placeholder.svg?height=250&width=400"}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                  />
                  {item.type === "video" && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Button className="bg-white text-gray-900 hover:bg-gray-100">
                        <Play className="h-5 w-5 mr-2" />
                        Play Video
                      </Button>
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-gray-900">{item.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#FFED00] to-[#8f0d0d] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Are you looking to start Chaat food franchise business?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Here are the answers of some questions you may have. Join our successful franchise network today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-[#8f0d0d] hover:bg-gray-100 px-8 py-4 text-lg">
              🚀 Get Started Today
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-[#8f0d0d] px-8 py-4 text-lg bg-transparent"
            >
              Call: +91 90093 24243
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
