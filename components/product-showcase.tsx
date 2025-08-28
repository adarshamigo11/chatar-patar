"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const showcaseItems = [
  { name: "Pani Puri", image: "/pani-puri-street-food.png", desc: "112+ flavorful combinations", cta: "/products" },
  { name: "Bhel Puri", image: "/bhel-puri-chaat.png", desc: "Crunchy, tangy and fresh", cta: "/products" },
  { name: "Sev Puri", image: "/sev-puri.png", desc: "Classic favorite with a twist", cta: "/products" },
]

export function ProductShowcase() {
  return (
    <section className="section-padding bg-white">
      <div className="container-standard">
        <div className="text-center mb-12">
          <h2 className="heading-primary">Signature <span className="gradient-text">Showcase</span></h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">Handpicked favorites from our street food menu</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {showcaseItems.map((item) => (
            <Card key={item.name} className="card-standard overflow-hidden">
              <div className="relative h-48">
                <img
                  src={item.image || "/placeholder.jpg"}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={384}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-yellow-100 text-[#8f0d0d] px-3 py-1 rounded-full text-xs font-bold">Featured</div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                </div>
                <p className="text-gray-600 mb-4">{item.desc}</p>
                <Link href={item.cta}>
                  <Button className="btn-gradient w-full">Explore {item.name}</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}


