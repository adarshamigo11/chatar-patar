"use client"

import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const featuredCities = [
  { name: "Mumbai", image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&h=800&fit=crop&crop=center" },
  { name: "Delhi", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&h=800&fit=crop&crop=center" },
  { name: "Bhopal", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center" },
  { name: "Chennai", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=800&fit=crop&crop=center" },
  { name: "Ahmedabad", image: "https://source.unsplash.com/800x800/?ahmedabad,sabarmati,ashram" },
  { name: "Guwahati", image: "https://source.unsplash.com/800x800/?guwahati,kamakhya,temple" },
  { name: "Hyderabad", image: "https://source.unsplash.com/800x800/?hyderabad,charminar" },
  { name: "Jaipur", image: "https://source.unsplash.com/800x800/?jaipur,hawa,mahal" },
]

function getFallbackImage(name: string) {
  const query = encodeURIComponent(`${name} landmark india`)
  return `https://source.unsplash.com/800x800/?${query}`
}

export function CitiesSection() {
  return (
    <section className="content-section-alt">
      <div className="container-standard">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Featured <span className="gradient-text">Cities</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
            Join our growing network of successful franchisees across these vibrant cities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredCities.map((city) => (
            <Link key={city.name} href={`/food-franchise-opportunity-in-${city.name.toLowerCase().replace(/\s+/g, "-")}`} prefetch>
              <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-0 border-0">
                <div className="relative aspect-square">
                  <img src={city.image || getFallbackImage(city.name)} alt={city.name} className="absolute inset-0 w-full h-full object-cover block" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-black/45" />
                  <div className="absolute inset-0 flex items-end justify-center p-4">
                    <h3 className="text-white text-xl font-extrabold tracking-wide drop-shadow-lg">{city.name}</h3>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/all-cities">
            <Button className="btn-gradient">
              🌆 View All Cities
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
