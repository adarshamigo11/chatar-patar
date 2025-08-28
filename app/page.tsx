import Hero from "@/components/hero"
import { CitiesSection } from "@/components/cities-section"
import { StatesSection } from "@/components/states-section"
import { ProductShowcase } from "@/components/product-showcase"
import { FounderHighlight } from "@/components/founder-highlight"
import { AwardsStrip } from "@/components/awards-strip"
import { BlogPreview } from "@/components/blog-preview"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Testimonials } from "@/components/testimonials"
import { FoodCategories } from "@/components/food-categories"
import { ContactSection } from "@/components/contact-section"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      <Hero />
      <ProductShowcase />
      <FounderHighlight />
      <AwardsStrip />
      <BlogPreview />
      <CitiesSection />
      <StatesSection />
      <WhyChooseUs />
      <FoodCategories />
      <Testimonials />
      <ContactSection />
    </main>
  )
}
