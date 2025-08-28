import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Flame, Award, CheckCircle } from "lucide-react"

const products = [
  {
    name: "Samosas",
    image: "/product-samosas.png",
    description: "Crispy triangular pastries filled with spiced potatoes and peas",
    category: "Snacks",
    spiceLevel: 2,
    rating: 4.8,
  },
  {
    name: "Papdi Chaat",
    image: "/product-papdi-chaat.png",
    description: "Crispy wafers topped with yogurt, chutneys and fresh vegetables",
    category: "Chaat",
    spiceLevel: 3,
    rating: 4.9,
  },
  {
    name: "Bhel Puri",
    image: "/product-bhel-puri.png",
    description: "Puffed rice mixed with vegetables, chutneys and sev",
    category: "Chaat",
    spiceLevel: 3,
    rating: 4.7,
  },
  {
    name: "Pani Puri",
    image: "/product-pani-puri.png",
    description: "Crispy puris filled with spicy tangy flavored water - 112+ flavors",
    category: "Signature",
    spiceLevel: 4,
    rating: 4.9,
  },
  {
    name: "Chaatizzas",
    image: "/product-chaatizzas.png",
    description: "Fusion of pizza and chaat - Chatar Patar special creation",
    category: "Fusion",
    spiceLevel: 2,
    rating: 4.6,
  },
  {
    name: "Zaapi",
    image: "/product-zaapi.png",
    description: "Unique street food creation with multiple layers of flavors",
    category: "Signature",
    spiceLevel: 3,
    rating: 4.8,
  },
  {
    name: "Aloo Chakri",
    image: "/product-aloo-chakri.png",
    description: "Spiral potato snack with special masala coating",
    category: "Snacks",
    spiceLevel: 3,
    rating: 4.7,
  },
  {
    name: "Pan Shots",
    image: "/product-pan-shots.png",
    description: "Mini paan flavored shots - refreshing after meal treat",
    category: "Dessert",
    spiceLevel: 0,
    rating: 4.5,
  },
  {
    name: "Panipuri Shots",
    image: "/product-panipuri-shots.png",
    description: "Mini panipuri shots with different flavored waters",
    category: "Signature",
    spiceLevel: 4,
    rating: 4.9,
  },
]

const categories = ["All", "Signature", "Chaat", "Snacks", "Fusion", "Dessert"]

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-black mb-6">Products</h1>
          <h2 className="text-3xl font-bold mb-8 text-yellow-100">Let us take your taste buds on a journey</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            🎯 Welcome to the vibrant world of Indian street food! Indulge in the goodness of street food. Prepare to
            embark on a culinary adventure filled with flavors, aromas, and textures that will tantalize your taste
            buds.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-lg">
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">112+ Flavors</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">100% Natural</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">Authentic Taste</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="gradient-text">Street Food</span> Collection
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
              Discover a diverse range of street food products that reflect the culinary diversity of India's bustling
              streets
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex justify-center mb-12">
            <div className="flex flex-wrap gap-3">
              {categories.map((category, index) => (
                <Button
                  key={index}
                  className={`px-6 py-2 rounded-full font-bold transition-all duration-300 ${
                    index === 0
                      ? "btn-gradient"
                      : "border-2 border-[#8f0d0d] text-[#8f0d0d] hover:bg-[#fff9bf] bg-white"
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Card key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-2 overflow-hidden">
                <div className="relative">
                  <img
                    src={product.image || "/placeholder.svg?height=250&width=400"}
                    alt={product.name}
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-yellow-100 text-[#8f0d0d] px-3 py-1 rounded-full text-sm font-medium">
                    {product.category}
                  </div>
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-bold text-gray-700 ml-1">{product.rating}</span>
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 flex items-center bg-white/95 backdrop-blur-sm px-2 py-1 rounded-full shadow-lg">
                    {[...Array(5)].map((_, i) => (
                      <Flame
                        key={i}
                        className={`h-3 w-3 ${i < product.spiceLevel ? "text-[#8f0d0d]" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-black text-gray-900 hover:text-[#8f0d0d] transition-colors mb-3">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 font-medium mb-4">{product.description}</p>
                  <Button className="btn-gradient w-full">
                    🛒 Try This Product
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Section */}
      <section className="py-16 bg-[#fffef5]">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Quality is Our Priority</h2>
            <p className="text-xl text-gray-700 mb-12 font-medium">
              We understand that quality is of utmost importance when it comes to food. That's why we work closely with
              SOPs and standardized food materials which adhere to the highest standards of hygiene and taste.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: CheckCircle, title: "100% Natural Ingredients", desc: "We care about customer health" },
                { icon: Award, title: "Operational Excellence", desc: "Smart business strategies" },
                { icon: Star, title: "Always Innovative", desc: "Innovation is key to success" },
                { icon: CheckCircle, title: "Sustainability", desc: "Sustainable franchise systems" },
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center border border-gray-100 hover:-translate-y-2">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white rounded-xl flex items-center justify-center mx-auto mb-6">
                    <item.icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-black mb-6">Ready to bring these flavors to your city? 🌟</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Get your favorite street food franchise today and bring the vibrant spirit of India to your city!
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
