import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function ContactSection() {
  return (
          <section className="section-padding bg-[#fffef5]">
      <div className="container-standard">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
            Ready to start your franchise journey? Contact our team today for personalized guidance
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="card-standard">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Get Franchise Information</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input placeholder="Your Name" className="h-12" />
                  <Input placeholder="Phone Number" className="h-12" />
                </div>
                <Input placeholder="Email Address" className="h-12" />
                <Input placeholder="City/State" className="h-12" />
                <Input placeholder="Investment Budget" className="h-12" />
                <Textarea placeholder="Tell us about your business goals..." className="min-h-[120px]" />
                <Button className="btn-gradient w-full">
                    📧 Send Message
                  </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="card-standard">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-[#8f0d0d] text-white p-3 rounded-lg">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Call Us</h4>
                    <p className="text-gray-600">+91 90093 24243</p>
                    <p className="text-gray-600">+91 87654 32109</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-standard">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-[#8f0d0d] text-white p-3 rounded-lg">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Email Us</h4>
                    <p className="text-gray-600">franchise@chatarpatar.in</p>
                    <p className="text-gray-600">info@chatarpatar.in</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-standard">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-[#FFED00] text-black p-3 rounded-lg">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Visit Us</h4>
                    <p className="text-gray-600">123 Business Hub, MG Road</p>
                    <p className="text-gray-600">Mumbai, Maharashtra 400001</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-standard">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-[#8f0d0d] text-white p-3 rounded-lg">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Business Hours</h4>
                    <p className="text-gray-600">Monday - Saturday: 9:00 AM - 7:00 PM</p>
                    <p className="text-gray-600">Sunday: 10:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
