import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Flame, Heart } from "lucide-react"

const menuItems = [
  {
    category: "🥟 Pani Puri Varieties",
    items: [
      {
        name: "Classic Pani Puri",
        price: "₹40",
        description: "Traditional pani puri with mint and tamarind water",
        rating: 4.9,
        spicy: 2,
      },
      {
        name: "Masala Pani Puri",
        price: "₹50",
        description: "Spicy version with extra masala and chutneys",
        rating: 4.8,
        spicy: 4,
      },
      {
        name: "Sweet Pani Puri",
        price: "₹45",
        description: "Sweet and tangy with jaggery water",
        rating: 4.7,
        spicy: 1,
      },
      {
        name: "Chocolate Pani Puri",
        price: "₹60",
        description: "Unique chocolate flavored water - Chatar Patar special",
        rating: 4.6,
        spicy: 0,
      },
    ],
  },
  {
    category: "🥗 Chaat Specials",
    items: [
      {
        name: "Bhel Puri",
        price: "₹35",
        description: "Puffed rice mixed with vegetables and chutneys",
        rating: 4.8,
        spicy: 2,
      },
      {
        name: "Sev Puri",
        price: "₹40",
        description: "Crispy puris topped with vegetables and sev",
        rating: 4.7,
        spicy: 2,
      },
      {
        name: "Dahi Puri",
        price: "₹45",
        description: "Puris filled with yogurt and sweet chutney",
        rating: 4.9,
        spicy: 1,
      },
      {
        name: "Papdi Chaat",
        price: "₹50",
        description: "Crispy wafers with yogurt and tangy chutneys",
        rating: 4.6,
        spicy: 2,
      },
    ],
  },
  {
    category: "🔥 Hot Snacks",
    items: [
      { name: "Aloo Tikki", price: "₹30", description: "Spiced potato patties with chutneys", rating: 4.8, spicy: 3 },
      {
        name: "Raj Kachori",
        price: "₹60",
        description: "Large puri filled with multiple ingredients",
        rating: 4.9,
        spicy: 2,
      },
      {
        name: "Samosa Chaat",
        price: "₹50",
        description: "Samosa topped with chutneys and vegetables",
        rating: 4.7,
        spicy: 3,
      },
      { name: "Chole Bhature", price: "₹80", description: "Spicy chickpeas with fried bread", rating: 4.8, spicy: 4 },
    ],
  },
]

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#FFED00] to-[#8f0d0d] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 text-6xl animate-bounce">🍛</div>
          <div className="absolute top-20 right-20 text-5xl animate-pulse">🥟</div>
          <div className="absolute bottom-20 left-1/4 text-4xl animate-bounce delay-300">🌶️</div>
          <div className="absolute bottom-10 right-1/3 text-6xl animate-spin slow">🥘</div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl font-black mb-6 drop-shadow-2xl">Our Delicious Menu</h1>
            <p className="text-xl mb-8 opacity-90 font-medium">
              🎯 Authentic street food flavors that have made us India's favorite destination for chaat and snacks. Over
              112+ flavors to choose from!
            </p>
            <div className="flex justify-center space-x-8 text-lg">
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                <span className="font-bold">112+ Flavors</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                <span className="font-bold">100% Natural</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                <span className="font-bold">Fresh Daily</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {menuItems.map((category, index) => (
              <div key={index} className="mb-16">
                <h2 className="text-4xl font-black text-gray-900 mb-8 text-center gradient-text">
                  {category.category}
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <Card
                      key={itemIndex}
                      className="shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white/90 backdrop-blur-sm border-2 border-yellow-200 hover:border-[#8f0d0d]"
                    >
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex-1">
                            <h3 className="text-xl font-black text-gray-900 mb-2">{item.name}</h3>
                            <div className="flex items-center space-x-4 mb-3">
                              <div className="flex items-center">
                                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                <span className="text-sm font-bold text-gray-700 ml-1">{item.rating}</span>
                              </div>
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <Flame
                                    key={i}
                                    className={`h-3 w-3 ${i < item.spicy ? "text-red-500" : "text-gray-300"}`}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-2xl font-black text-[#8f0d0d]">{item.price}</span>
                          </div>
                        </div>
                        <p className="text-gray-600 mb-4 font-medium">{item.description}</p>
                        <div className="flex justify-between items-center">
                          <Button className="btn-gradient">
                            🛒 Order Now
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-red-300 text-red-500 hover:bg-red-50 bg-transparent"
                          >
                            <Heart className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-500 to-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-black mb-6">Ready to Taste the Magic? 🎭</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Visit your nearest Chatar Patar outlet or start your own franchise to bring these amazing flavors to your
            city!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 text-lg font-bold rounded-full shadow-xl"
            >
              📍 Find Nearest Outlet
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 text-lg font-bold bg-transparent rounded-full"
            >
              🚀 Start Franchise
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
