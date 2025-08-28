import { notFound } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Star } from "lucide-react"

// This handles dynamic routes for states and cities
export default async function DynamicLocationPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const resolved = await params
  const slug = resolved.slug.join("/")

  const patterns = {
    opportunity: "food-franchise-opportunity-in-",
    franchiseIn: "food-franchise-in-",
    streetFoodIn: "street-food-in-",
    paniPuri: "pani-puri-franchise",
    chatarPatarIn: "chatar-patar-franchise-in-",
    lowInvestmentIn: "low-investment-franchise-in-",
  }

  const isOpportunity = slug.startsWith(patterns.opportunity)
  const isFranchiseIn = slug.startsWith(patterns.franchiseIn)
  const isStreetFoodIn = slug.startsWith(patterns.streetFoodIn)
  const isPaniPuri = slug.startsWith(patterns.paniPuri)
  const isChatarPatarIn = slug.startsWith(patterns.chatarPatarIn)
  const isLowInvestmentIn = slug.startsWith(patterns.lowInvestmentIn)

  if (!(isOpportunity || isFranchiseIn || isStreetFoodIn || isPaniPuri || isChatarPatarIn || isLowInvestmentIn)) {
    return notFound()
  }

  const location = (() => {
    if (isOpportunity) return slug.replace(patterns.opportunity, "").replace(/-/g, " ")
    if (isFranchiseIn) return slug.replace(patterns.franchiseIn, "").replace(/-/g, " ")
    if (isStreetFoodIn) return slug.replace(patterns.streetFoodIn, "").replace(/-/g, " ")
    if (isChatarPatarIn) return slug.replace(patterns.chatarPatarIn, "").replace(/-/g, " ")
    if (isLowInvestmentIn) return slug.replace(patterns.lowInvestmentIn, "").replace(/-/g, " ")
    return "India"
  })()
  const isState =
    location.includes("pradesh") ||
    location.includes("bengal") ||
    location.includes("nadu") ||
    location.includes("rajasthan") ||
    location.includes("gujarat") ||
    location.includes("maharashtra") ||
    location.includes("punjab") ||
    location.includes("haryana") ||
    location.includes("bihar") ||
    location.includes("odisha") ||
    location.includes("kerala") ||
    location.includes("karnataka") ||
    location.includes("assam") ||
    location.includes("jharkhand") ||
    location.includes("chhattisgarh")

  const franchiseBrands = [
    { name: "Chatar Patar", space: "500-700 sqr feet", investment: "14-15 lakh", category: "QSR" },
    { name: "Shake Chili", space: "300-500 sqr feet", investment: "10-12 lakh", category: "QSR+1" },
    { name: "Sandwish", space: "300-500 sqr feet", investment: "10-12 lakh", category: "QSR" },
    { name: "Boxo Burger", space: "200-250 sqr feet", investment: "10-12 lakh", category: "QSR" },
    { name: "Andeywala", space: "500-700 sqr feet", investment: "14-15 lakh", category: "QSR" },
  ]

  const cafeBrands = [
    { name: "Infinity Cafe", space: "900-1200 sqr feet", investment: "28-30 lakh", category: "Premium Cafe" },
    { name: "Punchaiyat", space: "500-700 sqr feet", investment: "14-15 lakh", category: "Premium Cafe" },
    { name: "Jackpot Pizza", space: "900-1200 sqr feet", investment: "28-30 lakh", category: "Premium Cafe" },
    { name: "Espresso Bar Co.", space: "900-1200 sqr feet", investment: "28-30 lakh", category: "Premium Cafe" },
    { name: "Bakaiti", space: "200-250 sqr feet", investment: "5-6 lakh", category: "Cafe" },
  ]

  const cloudKitchenBrands = [
    { name: "Rumali Wraps", space: "300-500 sqr feet", investment: "6-8 lakh", category: "Fast Food & Cloud Brands" },
    { name: "Baba Burger", space: "100-120 sqr feet", investment: "5-6 lakh", category: "Fast Food & Cloud Brands" },
    {
      name: "Chennai Super Kitchens",
      space: "200-300 sqr feet",
      investment: "5-6 lakh",
      category: "Main Course Cloud Brands",
    },
    { name: "Dhaba Singh", space: "300-500 sqr feet", investment: "5-6 lakh", category: "Main Course Cloud Brands" },
    { name: "Fi Mu Chi", space: "300-500 sqr feet", investment: "5-6 lakh", category: "Main Course Cloud Brands" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6 capitalize">
              {isOpportunity && <>Food Franchise Opportunity in {location}</>}
              {isFranchiseIn && <>Food Franchise in {location}</>}
              {isStreetFoodIn && <>Street Food in {location}</>}
              {isPaniPuri && (location && location !== slug ? <>Pani Puri Franchise in {location}</> : <>Pani Puri Franchise</>)}
              {isChatarPatarIn && <>Chatar Patar Franchise in {location}</>}
              {isLowInvestmentIn && <>Low Investment Franchise in {location}</>}
            </h1>
            <p className="text-xl mb-8 opacity-90">
              {isStreetFoodIn
                ? <>Explore the most loved street food experiences in {location}. Discover trends, demand, and models.</>
                : <>Looking for franchise options in {location}? Compare models, investment, and get expert guidance.</>}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-[#8f0d0d] hover:bg-gray-100 px-8 py-4 text-lg">
                {isStreetFoodIn ? "See Popular Brands" : `Apply for Franchise in ${location}`}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-[#8f0d0d] px-8 py-4 text-lg bg-transparent"
              >
                Call: +91 90093 24243
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Location Description */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              {isStreetFoodIn
                ? <>{location} is known for vibrant street food culture. Customers love fresh, fast, and flavorful options.</>
                : <>
                    {location} {" "}
                    {isState ? "is famous for its people's love for food" : "located in India is famous for its people's love for food"}.
                    {" "}{location} is one of the fastest growing {isState ? "state" : "city"} and all national and international food brands are loved here.
                  </>}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              {isStreetFoodIn
                ? <>See fast-moving categories, best-selling SKUs, and seasonality insights for {location}.</>
                : <>Find low-investment, high-return business opportunities with structured training and support.</>}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Be it cloud kitchen, QSR, dine-in, or cafe, {location} welcomes all formats. Explore options below.
            </p>
          </div>
        </div>
      </section>

      {/* Top QSR Franchise Brands */}
      <section className="py-16 bg-[#fffef5]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Top QSR Franchise Brands</h2>
          <p className="text-center text-gray-600 mb-12">Popular Food Brands</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {franchiseBrands.map((brand, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{brand.name}</h3>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">4.5</span>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>
                      <span className="font-medium">Requirements:</span> {brand.space}
                    </p>
                    <p>
                      <span className="font-medium">Investment:</span> ₹{brand.investment}
                    </p>
                    <p>
                      <span className="font-medium">Category:</span> {brand.category}
                    </p>
                  </div>
                  <Button className="w-full mt-4 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] hover:from-[#ffe800] hover:to-[#6c0a0a] text-white">
                    Get Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Fast Food & Café Brands */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Fast Food & Café Brands</h2>
          <p className="text-center text-gray-600 mb-12">Popular Cafe Brands</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cafeBrands.map((brand, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{brand.name}</h3>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">4.3</span>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>
                      <span className="font-medium">Requirements:</span> {brand.space}
                    </p>
                    <p>
                      <span className="font-medium">Investment:</span> ₹{brand.investment}
                    </p>
                    <p>
                      <span className="font-medium">Category:</span> {brand.category}
                    </p>
                  </div>
                  <Button className="w-full mt-4 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] hover:from-[#ffe800] hover:to-[#6c0a0a] text-white">
                    Get Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cloud Kitchen Brands */}
      <section className="py-16 bg-[#fffef5]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Zestful Cloud Kitchen Brands</h2>
          <p className="text-center text-gray-600 mb-12">Expandable Cloud Kitchen Brands</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cloudKitchenBrands.map((brand, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{brand.name}</h3>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">4.2</span>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>
                      <span className="font-medium">Requirements:</span> {brand.space}
                    </p>
                    <p>
                      <span className="font-medium">Investment:</span> ₹{brand.investment}
                    </p>
                    <p>
                      <span className="font-medium">Category:</span> {brand.category}
                    </p>
                  </div>
                  <Button className="w-full mt-4 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] hover:from-[#ffe800] hover:to-[#6c0a0a] text-white">
                    Get Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-[#FFED00] to-[#8f0d0d] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 capitalize">Ready to Start Your Franchise in {location}?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Take the first step towards owning a profitable food business in {location}. Our team will guide you through
            the entire process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-[#8f0d0d] hover:bg-gray-100 px-8 py-4 text-lg">
              Apply Now for {location}
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-[#8f0d0d] px-8 py-4 text-lg bg-transparent"
            >
              Schedule a Call
            </Button>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex items-center justify-center space-x-2">
              <Phone className="h-5 w-5" />
              <span>+91 90093 24243</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Mail className="h-5 w-5" />
              <span>info@chatarpatar.in</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Visit Our Office</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const resolved = await params
  const slug = resolved.slug.join("/")
  const patterns = {
    opportunity: "food-franchise-opportunity-in-",
    franchiseIn: "food-franchise-in-",
    streetFoodIn: "street-food-in-",
    paniPuri: "pani-puri-franchise",
    chatarPatarIn: "chatar-patar-franchise-in-",
    lowInvestmentIn: "low-investment-franchise-in-",
  }

  const isOpportunity = slug.startsWith(patterns.opportunity)
  const isFranchiseIn = slug.startsWith(patterns.franchiseIn)
  const isStreetFoodIn = slug.startsWith(patterns.streetFoodIn)
  const isPaniPuri = slug.startsWith(patterns.paniPuri)
  const isChatarPatarIn = slug.startsWith(patterns.chatarPatarIn)
  const isLowInvestmentIn = slug.startsWith(patterns.lowInvestmentIn)

  if (isOpportunity || isFranchiseIn || isStreetFoodIn || isPaniPuri || isChatarPatarIn || isLowInvestmentIn) {
    const location = (() => {
      if (isOpportunity) return slug.replace(patterns.opportunity, "").replace(/-/g, " ")
      if (isFranchiseIn) return slug.replace(patterns.franchiseIn, "").replace(/-/g, " ")
      if (isStreetFoodIn) return slug.replace(patterns.streetFoodIn, "").replace(/-/g, " ")
      if (isChatarPatarIn) return slug.replace(patterns.chatarPatarIn, "").replace(/-/g, " ")
      if (isLowInvestmentIn) return slug.replace(patterns.lowInvestmentIn, "").replace(/-/g, " ")
      return "India"
    })()

    const baseTitle = isStreetFoodIn
      ? `Street Food in ${location}`
      : isFranchiseIn
      ? `Food Franchise in ${location}`
      : isChatarPatarIn
      ? `Chatar Patar Franchise in ${location}`
      : isLowInvestmentIn
      ? `Low Investment Franchise in ${location}`
      : isPaniPuri
      ? `Pani Puri Franchise${location ? ` in ${location}` : ""}`
      : `Food Franchise Opportunity in ${location}`

    return {
      title: `${baseTitle} - Chatar Patar`,
      description: `${baseTitle} opportunities, investment details, and growth. CMS-powered content.`,
      keywords: `${baseTitle.toLowerCase()}, chatar patar franchise, food business`,
    }
  }

  return { title: "Page Not Found - Chatar Patar" }
}
