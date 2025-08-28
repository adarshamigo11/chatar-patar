"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Star } from "lucide-react"
import Link from "next/link"

const categories = [
  {
    name: "Pani Puri",
    image: "/pani-puri-street-food.png",
    description: "Crispy puris filled with spicy tangy water",
    popular: true,
    price: "₹30-50",
  },
  {
    name: "Bhel Puri",
    image: "/bhel-puri-chaat.png",
    description: "Crunchy mix of puffed rice and chutneys",
    price: "₹25-40",
  },
  {
    name: "Sev Puri",
    image: "/sev-puri.png",
    description: "Crispy puris topped with vegetables and sev",
    price: "₹35-55",
  },
  {
    name: "Dahi Puri",
    image: "/dahi-puri-street-food.png",
    description: "Puris filled with yogurt and sweet chutney",
    price: "₹40-60",
  },
  {
    name: "Aloo Tikki",
    image: "/aloo-tikki-street-food.png",
    description: "Spiced potato patties with chutneys",
    price: "₹20-35",
  },
  {
    name: "Raj Kachori",
    image: "/raj-kachori-street-food.png",
    description: "Large puri filled with multiple ingredients",
    price: "₹50-80",
  },
]

export function FoodCategories() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-standard">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="gradient-text">Food Categories</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
            Discover the diverse range of authentic Indian street food that makes Chatar Patar unique
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Card key={index} className="card-standard hover:-translate-y-2 cursor-pointer overflow-hidden">
              <div className="relative">
                <img
                  src={category.image || "/placeholder.svg?height=250&width=400"}
                  alt={category.name}
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                />
                {category.popular && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}
                <div className="absolute bottom-4 right-4 bg-[#FFED00] text-black px-3 py-1 rounded-full text-sm font-bold">
                  {category.price}
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-800">{category.name}</h3>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">4.8</span>
                  </div>
                </div>
                <p className="text-gray-600">{category.description}</p>
                <Button className="btn-gradient w-full">
                    🍽️ Explore {category.name}
                  </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/menu" onClick={scrollToTop}>
            <Button className="btn-primary text-lg px-8 py-4">
              View Complete Menu
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
