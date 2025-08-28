"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { MapPin, Users, TrendingUp, Star, Building } from "lucide-react"

const allStates = [
  // Major States
  { name: "Maharashtra", image: "https://source.unsplash.com/800x600/?maharashtra,gateway,india", capital: "Mumbai", population: "12.5 Cr+", outlets: "150+ Outlets", tier: "Major", growth: "High", famous: "Financial Capital, Bollywood" },
  { name: "Uttar Pradesh", image: "https://source.unsplash.com/800x600/?uttar,pradesh,taj,mahal", capital: "Lucknow", population: "23.0 Cr+", outlets: "200+ Outlets", tier: "Major", growth: "High", famous: "Most Populous State, Taj Mahal" },
  { name: "Gujarat", image: "https://source.unsplash.com/800x600/?gujarat,statue,unity", capital: "Gandhinagar", population: "7.0 Cr+", outlets: "120+ Outlets", tier: "Major", growth: "High", famous: "Business Hub, Statue of Unity" },
  { name: "Karnataka", image: "https://source.unsplash.com/800x600/?karnataka,mysore,palace", capital: "Bangalore", population: "6.8 Cr+", outlets: "100+ Outlets", tier: "Major", growth: "High", famous: "IT Capital, Silicon Valley of India" },
  { name: "Tamil Nadu", image: "https://source.unsplash.com/800x600/?tamil,nadu,meenakshi,temple", capital: "Chennai", population: "7.7 Cr+", outlets: "90+ Outlets", tier: "Major", growth: "High", famous: "Auto Hub, Cultural Heritage" },
  { name: "West Bengal", image: "https://source.unsplash.com/800x600/?west,bengal,victoria,memorial", capital: "Kolkata", population: "9.7 Cr+", outlets: "80+ Outlets", tier: "Major", growth: "Medium", famous: "Cultural Capital, Howrah Bridge" },
  { name: "Rajasthan", image: "https://source.unsplash.com/800x600/?rajasthan,hawa,mahal", capital: "Jaipur", population: "7.7 Cr+", outlets: "85+ Outlets", tier: "Major", growth: "High", famous: "Desert State, Heritage Tourism" },
  { name: "Madhya Pradesh", image: "https://source.unsplash.com/800x600/?madhya,pradesh,khajuraho,temples", capital: "Bhopal", population: "8.5 Cr+", outlets: "70+ Outlets", tier: "Major", growth: "Medium", famous: "Heart of India, Khajuraho" },
  
  // Growing States
  { name: "Telangana", image: "https://source.unsplash.com/800x600/?telangana,charminar", capital: "Hyderabad", population: "3.9 Cr+", outlets: "60+ Outlets", tier: "Growing", growth: "High", famous: "Cyberabad, Charminar" },
  { name: "Andhra Pradesh", image: "https://source.unsplash.com/800x600/?andhra,pradesh,tirupati,temple", capital: "Amaravati", population: "5.3 Cr+", outlets: "50+ Outlets", tier: "Growing", growth: "Medium", famous: "Temple State, Tirupati" },
  { name: "Punjab", image: "https://source.unsplash.com/800x600/?punjab,golden,temple", capital: "Chandigarh", population: "3.0 Cr+", outlets: "45+ Outlets", tier: "Growing", growth: "Medium", famous: "Land of Five Rivers, Golden Temple" },
  { name: "Haryana", image: "https://source.unsplash.com/800x600/?haryana,kurukshetra,temple", capital: "Chandigarh", population: "2.8 Cr+", outlets: "40+ Outlets", tier: "Growing", growth: "High", famous: "NCR Region, Industrial Hub" },
  { name: "Bihar", image: "https://source.unsplash.com/800x600/?bihar,bodh,gaya,temple", capital: "Patna", population: "12.5 Cr+", outlets: "55+ Outlets", tier: "Growing", growth: "Medium", famous: "Ancient State, Bodh Gaya" },
  { name: "Odisha", image: "https://source.unsplash.com/800x600/?odisha,jagannath,temple", capital: "Bhubaneswar", population: "4.6 Cr+", outlets: "35+ Outlets", tier: "Growing", growth: "Medium", famous: "Temple State, Jagannath" },
  { name: "Jharkhand", image: "https://source.unsplash.com/800x600/?jharkhand,jamshedpur,steel,city", capital: "Ranchi", population: "3.8 Cr+", outlets: "30+ Outlets", tier: "Growing", growth: "Medium", famous: "Mineral Rich, Steel City" },
  { name: "Chhattisgarh", image: "https://source.unsplash.com/800x600/?chhattisgarh,chitrakoot,falls", capital: "Raipur", population: "3.2 Cr+", outlets: "25+ Outlets", tier: "Growing", growth: "Medium", famous: "Rice Bowl, Chitrakoot Falls" },
  
  // Emerging States
  { name: "Assam", image: "https://source.unsplash.com/800x600/?assam,kaziranga,national,park", capital: "Dispur", population: "3.5 Cr+", outlets: "20+ Outlets", tier: "Emerging", growth: "Medium", famous: "Tea State, Kaziranga" },
  { name: "Kerala", image: "https://source.unsplash.com/800x600/?kerala,alleppey,backwaters", capital: "Thiruvananthapuram", population: "3.6 Cr+", outlets: "30+ Outlets", tier: "Emerging", growth: "Medium", famous: "God's Own Country, Backwaters" },
  { name: "Himachal Pradesh", image: "https://source.unsplash.com/800x600/?himachal,shimla,ridge", capital: "Shimla", population: "0.7 Cr+", outlets: "15+ Outlets", tier: "Emerging", growth: "Medium", famous: "Dev Bhoomi, Hill Stations" },
  { name: "Uttarakhand", image: "https://source.unsplash.com/800x600/?uttarakhand,rishikesh", capital: "Dehradun", population: "1.1 Cr+", outlets: "20+ Outlets", tier: "Emerging", growth: "Medium", famous: "Dev Bhoomi, Rishikesh" },
  { name: "Jammu & Kashmir", image: "https://source.unsplash.com/800x600/?jammu,kashmir,dal,lake", capital: "Srinagar", population: "1.4 Cr+", outlets: "10+ Outlets", tier: "Emerging", growth: "Medium", famous: "Paradise on Earth, Dal Lake" },
  { name: "Manipur", image: "https://source.unsplash.com/800x600/?manipur,loktak,lake", capital: "Imphal", population: "0.3 Cr+", outlets: "5+ Outlets", tier: "Emerging", growth: "Medium", famous: "Jewel of India, Loktak Lake" },
  { name: "Meghalaya", image: "https://source.unsplash.com/800x600/?meghalaya,shillong", capital: "Shillong", population: "0.3 Cr+", outlets: "5+ Outlets", tier: "Emerging", growth: "Medium", famous: "Scotland of East, Shillong" },
  { name: "Mizoram", image: "https://source.unsplash.com/800x600/?mizoram,aizawl", capital: "Aizawl", population: "0.1 Cr+", outlets: "3+ Outlets", tier: "Emerging", growth: "Medium", famous: "Land of Highlanders" },
  { name: "Nagaland", image: "https://source.unsplash.com/800x600/?nagaland,kohima", capital: "Kohima", population: "0.2 Cr+", outlets: "3+ Outlets", tier: "Emerging", growth: "Medium", famous: "Land of Festivals, Hornbill" },
  { name: "Tripura", image: "https://source.unsplash.com/800x600/?tripura,ujjayanta,palace", capital: "Agartala", population: "0.4 Cr+", outlets: "5+ Outlets", tier: "Emerging", growth: "Medium", famous: "Land of Palaces, Ujjayanta" },
  { name: "Arunachal Pradesh", image: "https://source.unsplash.com/800x600/?arunachal,pradesh,tawang,monastery", capital: "Itanagar", population: "0.2 Cr+", outlets: "3+ Outlets", tier: "Emerging", growth: "Medium", famous: "Land of Dawn, Tawang" },
  { name: "Sikkim", image: "https://source.unsplash.com/800x600/?sikkim,gangtok", capital: "Gangtok", population: "0.1 Cr+", outlets: "3+ Outlets", tier: "Emerging", growth: "Medium", famous: "Land of Peace, Gangtok" },
  { name: "Goa", image: "https://source.unsplash.com/800x600/?goa,chapora,fort", capital: "Panaji", population: "0.2 Cr+", outlets: "8+ Outlets", tier: "Emerging", growth: "High", famous: "Pearl of Orient, Beaches" },
]

function getFallbackImage(name: string) {
  const query = encodeURIComponent(`${name} india landmark state`)
  return `https://source.unsplash.com/800x800/?${query}`
}

function getTierColor(tier: string) {
  switch (tier) {
    case "Major": return "bg-[#8f0d0d]"
    case "Growing": return "bg-[#FFED00] text-black"
    case "Emerging": return "bg-[#ffbf00] text-black"
    default: return "bg-gray-600"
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

export default function AllStatesPage() {
  const majorStates = allStates.filter(state => state.tier === "Major")
  const growingStates = allStates.filter(state => state.tier === "Growing")
  const emergingStates = allStates.filter(state => state.tier === "Emerging")

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-6">All States - Franchise Opportunities</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            🗺️ Explore franchise opportunities across all Indian states. Join India's fastest-growing street food network!
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-lg">
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">{majorStates.length} Major States</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">{growingStates.length} Growing States</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="font-bold">{emergingStates.length} Emerging States</span>
            </div>
          </div>
        </div>
      </section>

      {/* Major States */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">🏆 Major States - Premium Opportunities</h2>
            <p className="text-xl text-gray-600">High population density, strong purchasing power, proven success rates</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {majorStates.map((state) => (
              <Link key={state.name} href={`/food-franchise-opportunity-in-${state.name.toLowerCase().replace(/\s+/g, "-")}`} prefetch>
                <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 p-0 border-0">
                  <div className="relative aspect-square">
                    <img
                      src={state.image || getFallbackImage(state.name)}
                      alt={state.name}
                      className="absolute inset-0 w-full h-full object-cover block"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className={`${getTierColor(state.tier)} text-white px-2 py-1 rounded-full text-xs font-bold`}>
                        {state.tier}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className={`${getGrowthColor(state.growth)} bg-white px-2 py-1 rounded-full text-xs font-bold`}>
                        {state.growth} Growth
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-end justify-center p-4">
                      <div className="text-center">
                        <h3 className="text-white text-xl font-extrabold tracking-wide drop-shadow-lg mb-2">{state.name}</h3>
                        <p className="text-white/90 text-sm mb-2">{state.capital}</p>
                        <p className="text-white/80 text-xs mb-2">{state.famous}</p>
                        <div className="flex items-center justify-center space-x-3 text-white/80 text-xs">
                          <span className="flex items-center">
                            <Users className="h-3 w-3 mr-1" />
                            {state.population}
                          </span>
                          <span className="flex items-center">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            {state.outlets}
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

      {/* Growing States */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">🚀 Growing States - Expansion Opportunities</h2>
            <p className="text-xl text-gray-600">Emerging markets with high growth potential and expanding business landscape</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {growingStates.map((state) => (
              <Link key={state.name} href={`/food-franchise-opportunity-in-${state.name.toLowerCase().replace(/\s+/g, "-")}`} prefetch>
                <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 p-0 border-0">
                  <div className="relative aspect-square">
                    <img
                      src={state.image || getFallbackImage(state.name)}
                      alt={state.name}
                      className="absolute inset-0 w-full h-full object-cover block"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className={`${getTierColor(state.tier)} text-white px-2 py-1 rounded-full text-xs font-bold`}>
                        {state.tier}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className={`${getGrowthColor(state.growth)} bg-white px-2 py-1 rounded-full text-xs font-bold`}>
                        {state.growth} Growth
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-end justify-center p-4">
                      <div className="text-center">
                        <h3 className="text-white text-xl font-extrabold tracking-wide drop-shadow-lg mb-2">{state.name}</h3>
                        <p className="text-white/90 text-sm mb-2">{state.capital}</p>
                        <p className="text-white/80 text-xs mb-2">{state.famous}</p>
                        <div className="flex items-center justify-center space-x-3 text-white/80 text-xs">
                          <span className="flex items-center">
                            <Users className="h-3 w-3 mr-1" />
                            {state.population}
                          </span>
                          <span className="flex items-center">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            {state.outlets}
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

      {/* Emerging States */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">🌟 Emerging States - New Frontiers</h2>
            <p className="text-xl text-gray-600">Tourist destinations and emerging business hubs with unique opportunities</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {emergingStates.map((state) => (
              <Link key={state.name} href={`/food-franchise-opportunity-in-${state.name.toLowerCase().replace(/\s+/g, "-")}`} prefetch>
                <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 p-0 border-0">
                  <div className="relative aspect-square">
                    <img
                      src={state.image || getFallbackImage(state.name)}
                      alt={state.name}
                      className="absolute inset-0 w-full h-full object-cover block"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className={`${getTierColor(state.tier)} text-white px-2 py-1 rounded-full text-xs font-bold`}>
                        {state.tier}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className={`${getGrowthColor(state.growth)} bg-white px-2 py-1 rounded-full text-xs font-bold`}>
                        {state.growth} Growth
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-end justify-center p-4">
                      <div className="text-center">
                        <h3 className="text-white text-xl font-extrabold tracking-wide drop-shadow-lg mb-2">{state.name}</h3>
                        <p className="text-white/90 text-sm mb-2">{state.capital}</p>
                        <p className="text-white/80 text-xs mb-2">{state.famous}</p>
                        <div className="flex items-center justify-center space-x-3 text-white/80 text-xs">
                          <span className="flex items-center">
                            <Users className="h-3 w-3 mr-1" />
                            {state.population}
                          </span>
                          <span className="flex items-center">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            {state.outlets}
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
          <h2 className="text-4xl font-bold mb-6">Ready to Expand Your Business?</h2>
          <p className="text-xl mb-8 opacity-90">
            Choose your preferred state and join India's fastest-growing street food network!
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
