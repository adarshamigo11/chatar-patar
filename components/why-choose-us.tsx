import { TrendingUp, Users, Award, Headphones, DollarSign, Clock } from "lucide-react"
import Link from "next/link"
import { Button } from "./ui/button"

const features = [
  { icon: TrendingUp, title: "Proven Business Model", description: "Time-tested franchise model with consistent profitability across 500+ outlets" },
  { icon: DollarSign, title: "Low Investment, High Returns", description: "Start with just ₹3-5 lakhs and achieve 30-40% profit margins" },
  { icon: Users, title: "Complete Training & Support", description: "15-day comprehensive training program and ongoing operational support" },
  { icon: Award, title: "Brand Recognition", description: "Established brand with strong customer loyalty and market presence" },
  { icon: Headphones, title: "24/7 Support System", description: "Dedicated support team available round the clock for all your queries" },
  { icon: Clock, title: "Quick Setup", description: "Get your outlet operational within 30 days with our streamlined process" },
]

export function WhyChooseUs() {
  return (
    <section className="content-section-alt">
      <div className="container-standard">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose <span className="gradient-text">Chatar Patar</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
            Join India's most trusted street food franchise network with proven success stories
          </p>
        </div>

        <div className="grid-cards">
          {features.map((feature, index) => (
            <div key={index} className="feature-card hover-lift">
              <div className="feature-icon">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/franchising">
            <Button className="btn-gradient">
              🚀 Start Your Franchise Journey
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
