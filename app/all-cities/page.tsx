"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { MapPin, Users, TrendingUp, Star } from "lucide-react"

const allCities = [
  // Tier 1 Cities
  { name: "Mumbai", image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&h=800&fit=crop&crop=center", famous: "Financial Capital, Gateway of India", population: "2.0 Cr+", outlets: "25+ Outlets", tier: "Tier 1", growth: "High" },
  { name: "Delhi", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&h=800&fit=crop&crop=center", famous: "National Capital, India Gate", population: "3.2 Cr+", outlets: "30+ Outlets", tier: "Tier 1", growth: "High" },
  { name: "Bangalore", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "IT Capital, Vidhana Soudha", population: "1.3 Cr+", outlets: "20+ Outlets", tier: "Tier 1", growth: "High" },
  { name: "Chennai", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=800&fit=crop&crop=center", famous: "Detroit of India, Kapaleeshwarar Temple", population: "1.1 Cr+", outlets: "18+ Outlets", tier: "Tier 1", growth: "High" },
  { name: "Kolkata", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Cultural Capital, Howrah Bridge", population: "1.5 Cr+", outlets: "22+ Outlets", tier: "Tier 1", growth: "High" },
  { name: "Hyderabad", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Cyberabad, Charminar", population: "1.0 Cr+", outlets: "15+ Outlets", tier: "Tier 1", growth: "High" },
  
  // Tier 2 Cities
  { name: "Pune", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Oxford of East, IT Hub", population: "80 L+", outlets: "12+ Outlets", tier: "Tier 2", growth: "High" },
  { name: "Ahmedabad", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Manchester of India, Heritage", population: "85 L+", outlets: "18+ Outlets", tier: "Tier 2", growth: "High" },
  { name: "Jaipur", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Pink City, Amber Fort", population: "35 L+", outlets: "15+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Surat", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Diamond City, Textile Hub", population: "65 L+", outlets: "12+ Outlets", tier: "Tier 2", growth: "High" },
  { name: "Lucknow", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "City of Nawabs, Bara Imambara", population: "35 L+", outlets: "10+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Kanpur", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Manchester of East, Industrial", population: "30 L+", outlets: "8+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Nagpur", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Orange City, Geographic Center", population: "25 L+", outlets: "8+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Indore", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Commercial Capital of MP", population: "35 L+", outlets: "12+ Outlets", tier: "Tier 2", growth: "High" },
  { name: "Thane", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "City of Lakes, Mumbai Suburb", population: "20 L+", outlets: "6+ Outlets", tier: "Tier 2", growth: "High" },
  { name: "Bhopal", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "City of Lakes, Upper Lake", population: "18 L+", outlets: "8+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Visakhapatnam", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "City of Destiny, Beaches", population: "20 L+", outlets: "6+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Patna", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Ancient City, Ganga Ghats", population: "25 L+", outlets: "7+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Vadodara", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Cultural Capital of Gujarat", population: "22 L+", outlets: "8+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Ghaziabad", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Industrial Hub, NCR", population: "18 L+", outlets: "5+ Outlets", tier: "Tier 2", growth: "High" },
  { name: "Ludhiana", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Manchester of India", population: "17 L+", outlets: "7+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Agra", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "City of Taj, Taj Mahal", population: "18 L+", outlets: "10+ Outlets", tier: "Tier 2", growth: "High" },
  { name: "Nashik", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Wine Capital, Religious Hub", population: "15 L+", outlets: "5+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Faridabad", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Industrial City, NCR", population: "15 L+", outlets: "5+ Outlets", tier: "Tier 2", growth: "High" },
  { name: "Meerut", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Sports Goods Hub", population: "14 L+", outlets: "4+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Rajkot", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Industrial Hub, Heritage", population: "13 L+", outlets: "7+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Varanasi", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Spiritual Capital, Ganga Ghats", population: "12 L+", outlets: "8+ Outlets", tier: "Tier 2", growth: "High" },
  { name: "Amritsar", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Golden Temple, Heritage", population: "11 L+", outlets: "9+ Outlets", tier: "Tier 2", growth: "High" },
  { name: "Allahabad", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Sangam City, Kumbh Mela", population: "12 L+", outlets: "6+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Ranchi", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "City of Waterfalls", population: "11 L+", outlets: "5+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Coimbatore", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Manchester of South India", population: "11 L+", outlets: "7+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Jabalpur", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Marble Rocks, Narmada", population: "12 L+", outlets: "5+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Gwalior", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Historic Fort, Music Heritage", population: "11 L+", outlets: "6+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Vijayawada", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Business Capital of AP", population: "10 L+", outlets: "4+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Jodhpur", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Blue City, Mehrangarh Fort", population: "10 L+", outlets: "7+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Madurai", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Temple City, Meenakshi Temple", population: "10 L+", outlets: "6+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Raipur", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Rice Bowl of India", population: "10 L+", outlets: "5+ Outlets", tier: "Tier 2", growth: "Medium" },
  { name: "Kota", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Education Hub, Coaching", population: "12 L+", outlets: "8+ Outlets", tier: "Tier 2", growth: "High" },
  { name: "Chandigarh", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "City Beautiful, Planned City", population: "11 L+", outlets: "7+ Outlets", tier: "Tier 2", growth: "High" },
  { name: "Guwahati", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Gateway to Northeast", population: "10 L+", outlets: "4+ Outlets", tier: "Tier 2", growth: "Medium" },
  
  // Tier 3 Cities
  { name: "Dehradun", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "School Capital, Doon Valley", population: "8 L+", outlets: "3+ Outlets", tier: "Tier 3", growth: "Medium" },
  { name: "Shimla", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Queen of Hills, Ridge", population: "7 L+", outlets: "2+ Outlets", tier: "Tier 3", growth: "Medium" },
  { name: "Manali", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Valley of Gods, Adventure", population: "5 L+", outlets: "1+ Outlets", tier: "Tier 3", growth: "Medium" },
  { name: "Ooty", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Queen of Hill Stations", population: "6 L+", outlets: "1+ Outlets", tier: "Tier 3", growth: "Medium" },
  { name: "Mysore", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "City of Palaces", population: "9 L+", outlets: "3+ Outlets", tier: "Tier 3", growth: "Medium" },
  { name: "Udaipur", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "City of Lakes, Venice of East", population: "8 L+", outlets: "4+ Outlets", tier: "Tier 3", growth: "High" },
  { name: "Jaisalmer", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Golden City, Desert Fort", population: "6 L+", outlets: "2+ Outlets", tier: "Tier 3", growth: "Medium" },
  { name: "Pushkar", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Holy City, Brahma Temple", population: "4 L+", outlets: "1+ Outlets", tier: "Tier 3", growth: "Medium" },
  { name: "Rishikesh", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Yoga Capital, Adventure", population: "5 L+", outlets: "2+ Outlets", tier: "Tier 3", growth: "High" },
  { name: "Haridwar", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&crop=center", famous: "Gateway to God, Ganga Ghats", population: "6 L+", outlets: "2+ Outlets", tier: "Tier 3", growth: "Medium" },
]

function getFallbackImage(name: string) {
  const query = encodeURIComponent(`${name} landmark india`)
  return `https://source.unsplash.com/800x800/?${query}`
}

function getTierColor(tier: string) {
  switch (tier) {
    case "Tier 1": return "bg-[#8f0d0d]"
    case "Tier 2": return "bg-[#FFED00] text-black"
    case "Tier 3": return "bg-[#ffbf00] text-black"
    default: return "bg-gray-500"
  }
}

function getGrowthColor(growth: string) {
  switch (growth) {
    case "High": return "text-green-600"
    case "Medium": return "text-yellow-600"
    case "Low": return "text-red-600"
    default: return "text-gray-600"
  }
}

export default function AllCitiesPage() {
  const tier1Cities = allCities.filter(city => city.tier === "Tier 1")
  const tier2Cities = allCities.filter(city => city.tier === "Tier 2")
  const tier3Cities = allCities.filter(city => city.tier === "Tier 3")

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-6">All Cities - 300+ Franchise Opportunities</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            🏙️ Explore franchise opportunities across India's major cities. High footfall, proven market demand!
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-lg">
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">{tier1Cities.length} Tier 1 Cities</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">{tier2Cities.length} Tier 2 Cities</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">{tier3Cities.length} Tier 3 Cities</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tier 1 Cities */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">🏆 Tier 1 Cities - Premium Opportunities</h2>
            <p className="text-xl text-gray-600">High population density, strong purchasing power, proven success rates</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tier1Cities.map((city) => (
              <Link key={city.name} href={`/food-franchise-opportunity-in-${city.name.toLowerCase().replace(/\s+/g, "-")}`} prefetch>
                <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 p-0 border-0">
                  <div className="relative aspect-square">
                    <img
                      src={getFallbackImage(city.name)}
                      alt={`${city.name} - ${city.famous}`}
                      className="absolute inset-0 w-full h-full object-cover block"
                    />
                    <div className="absolute inset-0 bg-black/45" />
                    <div className="absolute top-3 left-3">
                      <span className={`${getTierColor(city.tier)} text-white px-2 py-1 rounded-full text-xs font-bold`}>
                        {city.tier}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className={`${getGrowthColor(city.growth)} bg-white px-2 py-1 rounded-full text-xs font-bold`}>
                        {city.growth} Growth
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-end justify-center p-4">
                      <div className="text-center">
                        <h3 className="text-white text-xl font-extrabold tracking-wide drop-shadow-lg mb-2">{city.name}</h3>
                        <p className="text-white/90 text-sm mb-2">{city.famous}</p>
                        <div className="flex items-center justify-center space-x-3 text-white/80 text-xs">
                          <span className="flex items-center">
                            <Users className="h-3 w-3 mr-1" />
                            {city.population}
                          </span>
                          <span className="flex items-center">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            {city.outlets}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tier 2 Cities */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">🚀 Tier 2 Cities - Growth Opportunities</h2>
            <p className="text-xl text-gray-600">Emerging markets with high growth potential and lower competition</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tier2Cities.map((city) => (
              <Link key={city.name} href={`/food-franchise-opportunity-in-${city.name.toLowerCase().replace(/\s+/g, "-")}`} prefetch>
                <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 p-0 border-0">
                  <div className="relative aspect-square">
                    <img
                      src={city.image || getFallbackImage(city.name)}
                      alt={`${city.name} - ${city.famous}`}
                      className="absolute inset-0 w-full h-full object-cover block"
                    />
                    <div className="absolute inset-0 bg-black/45" />
                    <div className="absolute top-3 left-3">
                      <span className={`${getTierColor(city.tier)} text-white px-2 py-1 rounded-full text-xs font-bold`}>
                        {city.tier}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className={`${getGrowthColor(city.growth)} bg-white px-2 py-1 rounded-full text-xs font-bold`}>
                        {city.growth} Growth
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-end justify-center p-4">
                      <div className="text-center">
                        <h3 className="text-white text-xl font-extrabold tracking-wide drop-shadow-lg mb-2">{city.name}</h3>
                        <p className="text-white/90 text-sm mb-2">{city.famous}</p>
                        <div className="flex items-center justify-center space-x-3 text-white/80 text-xs">
                          <span className="flex items-center">
                            <Users className="h-3 w-3 mr-1" />
                            {city.population}
                          </span>
                          <span className="flex items-center">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            {city.outlets}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tier 3 Cities */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">🌟 Tier 3 Cities - Emerging Markets</h2>
            <p className="text-xl text-gray-600">Tourist destinations and emerging business hubs with unique opportunities</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tier3Cities.map((city) => (
              <Link key={city.name} href={`/food-franchise-opportunity-in-${city.name.toLowerCase().replace(/\s+/g, "-")}`} prefetch>
                <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 p-0 border-0">
                  <div className="relative aspect-square">
                    <img
                      src={city.image || getFallbackImage(city.name)}
                      alt={`${city.name} - ${city.famous}`}
                      className="absolute inset-0 w-full h-full object-cover block"
                    />
                    <div className="absolute inset-0 bg-black/45" />
                    <div className="absolute top-3 left-3">
                      <span className={`${getTierColor(city.tier)} text-white px-2 py-1 rounded-full text-xs font-bold`}>
                        {city.tier}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className={`${getGrowthColor(city.growth)} bg-white px-2 py-1 rounded-full text-xs font-bold`}>
                        {city.growth} Growth
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-end justify-center p-4">
                      <div className="text-center">
                        <h3 className="text-white text-xl font-extrabold tracking-wide drop-shadow-lg mb-2">{city.name}</h3>
                        <p className="text-white/90 text-sm mb-2">{city.famous}</p>
                        <div className="flex items-center justify-center space-x-3 text-white/80 text-xs">
                          <span className="flex items-center">
                            <Users className="h-3 w-3 mr-1" />
                            {city.population}
                          </span>
                          <span className="flex items-center">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            {city.outlets}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Franchise Journey?</h2>
          <p className="text-xl mb-8 opacity-90">
            Choose your preferred city and join India's fastest-growing street food network!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/franchise">
              <Button className="bg-white text-[#8f0d0d] hover:bg-gray-100 px-8 py-4 text-lg font-bold rounded-full">
                🚀 Apply for Franchise
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#8f0d0d] px-8 py-4 text-lg font-bold rounded-full">
                📞 Contact Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
