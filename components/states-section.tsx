"use client"

import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const featuredStates = [
  { name: "Maharashtra", image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&h=600&fit=crop&crop=center" },
  { name: "Gujarat", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop&crop=center" },
  { name: "Karnataka", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop&crop=center" },
  { name: "Tamil Nadu", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=600&fit=crop&crop=center" },
]

function getFallbackImage(name: string) {
  const query = encodeURIComponent(`${name} india landmark state`)
  return `https://source.unsplash.com/800x600/?${query}`
}

export function StatesSection() {
  return (
    <section className="content-section">
      <div className="container-standard">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Featured <span className="gradient-text">States</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
            Expand your business across these high-potential states with proven success rates
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredStates.map((state) => (
            <Link key={state.name} href={`/food-franchise-opportunity-in-${state.name.toLowerCase().replace(/\s+/g, "-")}`} prefetch>
              <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-56">
                  <img src={state.image || getFallbackImage(state.name)} alt={state.name} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                  <div className="absolute inset-0 flex items-end justify-center p-4">
                    <h3 className="text-white text-xl font-extrabold tracking-wide drop-shadow-lg">{state.name}</h3>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/all-states">
            <Button className="btn-gradient">
              🗺️ View All States
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
