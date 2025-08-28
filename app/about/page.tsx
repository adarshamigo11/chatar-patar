import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, TrendingUp, Heart } from "lucide-react"

export const metadata = {
  title: "About Chatar Patar - India's #1 Street Food Franchise Brand",
  description:
    "Learn about Chatar Patar's journey from 2011 to becoming India's largest street food franchise network with 500+ outlets across 200+ cities.",
  keywords: "about chatar patar, street food franchise history, indian street food brand, chatar patar story",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl font-black mb-6">About Chatar Patar</h1>
            <p className="text-xl mb-8 opacity-90">
              India's most trusted street food franchise, bringing authentic flavors and profitable opportunities to
              entrepreneurs across the nation.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Story</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Founded in 2011 with a simple vision - to bring authentic Indian street food flavors to every corner of
              the country. What started as a small cart in Mumbai has now grown into India's largest street food
              franchise network with over 500 outlets across 200+ cities.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our commitment to quality, authentic taste, and franchisee success has made us the preferred choice for
              entrepreneurs looking to enter the food business with a proven model.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { icon: Heart, title: "Authenticity", description: "Preserving traditional flavors and recipes" },
              { icon: Users, title: "Partnership", description: "Supporting our franchisees' success" },
              { icon: Award, title: "Quality", description: "Maintaining highest standards in everything" },
              { icon: TrendingUp, title: "Growth", description: "Continuous innovation and expansion" },
            ].map((value, index) => (
              <Card key={index} className="text-center shadow-lg bg-white">
                <CardContent className="p-8">
                  <value.icon className="h-12 w-12 text-[#8f0d0d] mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
