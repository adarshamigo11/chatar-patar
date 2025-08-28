import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Jaipur, Rajasthan",
    image: "/indian-businessman-smiling.png",
    rating: 5,
    text: "Chatar Patar franchise changed my life! From ₹5 lakh investment, I'm now earning ₹2 lakh monthly. The support team is amazing and the brand recognition is incredible.",
  },
  {
    name: "Priya Sharma",
    location: "Indore, Madhya Pradesh",
    image: "/confident-indian-businesswoman.png",
    rating: 5,
    text: "Best decision ever! The training was comprehensive and the ongoing support is excellent. My outlet is always packed with customers who love our authentic street food.",
  },
  {
    name: "Amit Patel",
    location: "Ahmedabad, Gujarat",
    image: "/indian-entrepreneur-happy.png",
    rating: 5,
    text: "Within 6 months, I recovered my investment and now planning for a second outlet. The franchise model is foolproof and the profit margins are exactly as promised.",
  },
]

export function Testimonials() {
  return (
    <section className="section-padding bg-white">
      <div className="container-standard">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Success <span className="gradient-text">Stories</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
            Hear from our successful franchisees who have transformed their lives with Chatar Patar
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="card-standard hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-4 right-4 text-yellow-200">
                <Quote className="h-12 w-12" />
              </div>
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed italic">"{testimonial.text}"</p>

                <div className="flex items-center">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/contact">
            <Button className="btn-gradient">
              💬 Share Your Story
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
