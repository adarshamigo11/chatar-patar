import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export function FounderHighlight() {
  return (
    <section className="section-padding bg-[#fffef5]">
      <div className="container-standard">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="heading-primary">Our <span className="gradient-text">Founder</span></h2>
            <p className="text-body mb-4">Prashant Kulkarni started with a small cart and a big dream. Over a decade, Chatar Patar grew into India's #1 street food franchise network.</p>
            <ul className="list-disc ml-6 text-body mb-6">
              <li>Harvard Case Study Mention</li>
              <li>CNBC Masterpreneur Recognition</li>
              <li>500+ outlets across 200+ cities</li>
            </ul>
            <div className="flex gap-3">
              <Button className="btn-gradient"><Play className="h-4 w-4 mr-2" /> Watch Story</Button>
              <Button variant="outline" className="btn-outline">Read Bio</Button>
            </div>
          </div>
          <Card className="card-standard p-0 overflow-hidden rounded-2xl border border-[#FFED00]/60 shadow-xl bg-white">
            <div className="relative">
              <img
                src="/PKI.JPG"
                alt="Founder"
                loading="lazy"
                decoding="async"
                width={1200}
                height={640}
                className="w-full h-80 object-cover block"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 text-center shadow-md border border-[#FFED00]/60">
                <div className="text-xs font-bold text-[#8f0d0d]">Since 2011</div>
                <div className="text-[11px] text-gray-700">Journey of Excellence</div>
              </div>
            </div>
            <CardContent className="p-6">
              <div className="grid grid-cols-3 text-center bg-[#fffef5] rounded-xl p-4 divide-x divide-[#FFED00]/40">
                <div className="px-2">
                  <div className="text-2xl font-black gradient-text">500+</div>
                  <div className="text-[11px] tracking-wide uppercase text-gray-600">Outlets</div>
                </div>
                <div className="px-2">
                  <div className="text-2xl font-black gradient-text">200+</div>
                  <div className="text-[11px] tracking-wide uppercase text-gray-600">Cities</div>
                </div>
                <div className="px-2">
                  <div className="text-2xl font-black gradient-text">12+</div>
                  <div className="text-[11px] tracking-wide uppercase text-gray-600">Years</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}


