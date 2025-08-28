import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DollarSign, TrendingUp, Award } from "lucide-react"

export default function FranchisePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Join India's #1 Street Food Franchise</h1>
            <p className="text-xl mb-8 opacity-90">
              Start your profitable street food business with proven systems, comprehensive training, and ongoing
              support. Over 500 successful franchisees across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-[#8f0d0d] hover:bg-gray-100 px-8 py-4 text-lg">
                Apply Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-[#8f0d0d] px-8 py-4 text-lg bg-transparent"
              >
                Download Brochure
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Details */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Investment & Returns</h2>
            <p className="text-xl text-gray-600">Transparent pricing with excellent ROI potential</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center shadow-lg">
              <CardContent className="p-8">
                <DollarSign className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Total Investment</h3>
                <div className="text-3xl font-bold text-green-500 mb-4">₹3-5 Lakhs</div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Franchise Fee: ₹1.5 Lakhs</li>
                  <li>• Equipment: ₹1.5 Lakhs</li>
                  <li>• Setup & Training: ₹1 Lakh</li>
                  <li>• Working Capital: ₹1 Lakh</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg border-2 border-[#8f0d0d]">
              <CardContent className="p-8">
                <TrendingUp className="h-12 w-12 text-[#8f0d0d] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Monthly Revenue</h3>
                <div className="text-3xl font-bold text-[#8f0d0d] mb-4">₹2-4 Lakhs</div>
                <ul className="text-gray-600 space-y-2">
                  <li>• Average Daily Sales: ₹8,000</li>
                  <li>• Peak Season: ₹12,000/day</li>
                  <li>• Profit Margin: 30-40%</li>
                  <li>• ROI Period: 8-12 months</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg">
              <CardContent className="p-8">
                <Award className="h-12 w-12 text-[#FFED00] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Support Included</h3>
                <div className="text-3xl font-bold text-[#FFED00] mb-4 text-black">Complete</div>
                <ul className="text-gray-600 space-y-2">
                  <li>• 15-day Training Program</li>
                  <li>• Site Selection Support</li>
                  <li>• Marketing Materials</li>
                  <li>• 24/7 Operational Support</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Franchise Process */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple Franchise Process</h2>
            <p className="text-xl text-gray-600">Get started in just 4 easy steps</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { step: "1", title: "Apply Online", desc: "Fill our franchise application form with your details" },
              { step: "2", title: "Discussion", desc: "Our team will contact you for detailed discussion" },
              { step: "3", title: "Agreement", desc: "Sign the franchise agreement and make payment" },
              { step: "4", title: "Launch", desc: "Complete training and launch your outlet" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Success Stories & Training</h2>
            <p className="text-xl text-gray-600">Watch our franchisees share their success stories</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="overflow-hidden shadow-lg">
              <div className="relative">
                <img
                  src="/placeholder.svg?height=300&width=500"
                  alt="Franchise Training"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <Button className="bg-white text-gray-900 hover:bg-gray-100">▶ Watch Training Video</Button>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Comprehensive Training Program</h3>
                <p className="text-gray-600">
                  15-day intensive training covering all aspects of running a successful franchise
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden shadow-lg">
              <div className="relative">
                <img
                  src="/placeholder.svg?height=300&width=500"
                  alt="Success Story"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <Button className="bg-white text-gray-900 hover:bg-gray-100">▶ Success Stories</Button>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Franchisee Success Stories</h3>
                <p className="text-gray-600">
                  Hear from our successful partners who built profitable businesses with us
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#FFED00] to-[#8f0d0d] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Success Story?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Join hundreds of successful franchisees who have built profitable businesses with Chatar Patar. Apply today
            and take the first step towards financial independence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-[#8f0d0d] hover:bg-gray-100 px-8 py-4 text-lg">
              Apply for Franchise
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-[#8f0d0d] px-8 py-4 text-lg bg-transparent"
            >
              Call: +91 98765 43210
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
