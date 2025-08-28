import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const awards = [
  { title: "CNBC Masterpreneur", image: "/cnbc-masterpreneur-award.png" },
  { title: "Harvard Mention", image: "/harvard-case-study.png" },
  { title: "ISO Certified", image: "/success-documentary.png" },
]

export function AwardsStrip() {
  return (
    <section className="section-padding bg-white">
      <div className="container-standard">
        <div className="text-center mb-8">
          <h2 className="heading-secondary">Awards & <span className="gradient-text">Recognition</span></h2>
          <p className="text-body">Proud milestones from our journey</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {awards.map((a) => (
            <Card key={a.title} className="card-standard overflow-hidden">
              <img
                src={a.image}
                alt={a.title}
                loading="lazy"
                decoding="async"
                width={800}
                height={320}
                className="w-full h-40 object-cover"
              />
              <CardContent className="p-4 text-center">
                <div className="font-bold text-gray-900">{a.title}</div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-8">
          <Button className="btn-gradient">📺 Play Award Video (Placeholder)</Button>
        </div>
      </div>
    </section>
  )
}


