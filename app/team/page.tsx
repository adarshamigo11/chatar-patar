import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Award, Star, Linkedin, Mail, Phone } from "lucide-react"

export const metadata = {
  title: "Our Team - Chatar Patar Leadership & Management",
  description:
    "Meet the leadership team behind Chatar Patar's success. Experienced professionals driving India's #1 street food franchise network.",
  keywords: "chatar patar team, leadership team, management team, franchise team",
}

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-black mb-6">Our Team</h1>
          <h2 className="text-3xl font-bold mb-8 text-yellow-100">Meet the leaders behind Chatar Patar's success</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            🚀 A team of passionate professionals dedicated to building India's #1 street food franchise network.
            From founders to executives, discover the people who make it all possible.
          </p>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Leadership Team</h2>
            <p className="text-xl text-gray-600">The visionaries and executives driving our growth</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Prashant Kulkarni",
                position: "Founder & CEO",
                image: "/founder-prashant-kulkarni.png",
                bio: "MBA from IIM, Ex-Infosys employee. Visionary entrepreneur who transformed street food business in India.",
                achievements: ["Harvard Case Study", "CNBC Masterpreneur", "500+ Outlets"],
                contact: {
                  email: "prashant@chatarpatar.com",
                  phone: "+91 90093 24243",
                  linkedin: "#"
                }
              },
              {
                name: "Vinaya Kulkarni",
                position: "Co-Founder & COO",
                image: "/placeholder-user.jpg",
                bio: "M.Tech from IIT, Ex-Infosys employee. Operations expert ensuring quality across all outlets.",
                achievements: ["Quality Management", "Process Optimization", "Franchise Support"],
                contact: {
                  email: "vinaya@chatarpatar.com",
                  phone: "+91 90093 24244",
                  linkedin: "#"
                }
              },
              {
                name: "Rajesh Sharma",
                position: "Head of Operations",
                image: "/placeholder-user.jpg",
                bio: "15+ years in food industry. Expert in franchise operations and quality control.",
                achievements: ["Franchise Training", "Quality Standards", "Supply Chain"],
                contact: {
                  email: "rajesh@chatarpatar.com",
                  phone: "+91 90093 24245",
                  linkedin: "#"
                }
              }
            ].map((member, index) => (
              <Card key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-2">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-12 w-12" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-[#8f0d0d] font-semibold mb-3">{member.position}</p>
                  <p className="text-gray-600 text-sm mb-4">{member.bio}</p>
                  
                  <div className="space-y-2 mb-4">
                    {member.achievements.map((achievement, idx) => (
                      <div key={idx} className="text-xs bg-yellow-50 text-[#8f0d0d] px-2 py-1 rounded-full">
                        {achievement}
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-center space-x-2">
                    <Button size="sm" className="bg-[#8f0d0d] hover:bg-[#6c0a0a] text-white">
                      <Mail className="h-3 w-3" />
                    </Button>
                    <Button size="sm" className="bg-[#FFED00] hover:bg-[#ffe800] text-black">
                      <Phone className="h-3 w-3" />
                    </Button>
                    <Button size="sm" className="bg-[#8f0d0d] hover:bg-[#6c0a0a] text-white">
                      <Linkedin className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-[#fffef5]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Excellence",
                description: "We strive for excellence in every aspect of our business, from food quality to customer service.",
                icon: Star,
                color: "from-[#FFED00] to-[#8f0d0d]"
              },
              {
                title: "Innovation",
                description: "Constantly innovating our menu, processes, and business model to stay ahead of the competition.",
                icon: Award,
                color: "from-[#8f0d0d] to-[#FFED00]"
              },
              {
                title: "Integrity",
                description: "Building trust through honest, transparent relationships with franchisees and customers.",
                icon: Users,
                color: "from-[#FFED00] to-[#8f0d0d]"
              },
              {
                title: "Growth",
                description: "Supporting the growth and success of our franchisees and team members.",
                icon: Star,
                color: "from-[#8f0d0d] to-[#FFED00]"
              },
              {
                title: "Quality",
                description: "Maintaining the highest standards of food safety, hygiene, and taste across all outlets.",
                icon: Award,
                color: "from-[#FFED00] to-[#8f0d0d]"
              },
              {
                title: "Community",
                description: "Building strong communities through our franchise network and local partnerships.",
                icon: Users,
                color: "from-[#8f0d0d] to-[#FFED00]"
              }
            ].map((value, index) => (
              <Card key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-2">
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 bg-gradient-to-r ${value.color} text-white rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <value.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Join Our Growing Team! 🚀</h2>
          <p className="text-xl text-gray-600 mb-8">
            We're always looking for passionate individuals who share our vision of transforming the street food industry.
            Explore career opportunities with Chatar Patar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-gradient">
              🎯 View Open Positions
            </Button>
            <Button className="border-2 border-[#8f0d0d] text-[#8f0d0d] hover:bg-[#fff9bf] px-8 py-4 font-semibold bg-transparent rounded-full">
              📧 Send Resume
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-black mb-6">Ready to Work with the Best? 🚀</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Join our team and be part of India's fastest-growing street food franchise. We offer competitive salaries,
            growth opportunities, and a dynamic work environment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-[#8f0d0d] hover:bg-gray-100 px-8 py-4 text-lg font-bold rounded-full shadow-xl">
              🚀 Apply Now
            </Button>
            <Button className="border-2 border-white text-white hover:bg-white hover:text-[#8f0d0d] px-8 py-4 text-lg font-bold bg-transparent rounded-full">
              📞 Call: +91 90093 24243
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
