import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Mail, Phone, Building, Users, Award } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Careers - Join Chatar Patar Team | Food Franchise Jobs",
  description:
    "Explore career opportunities at Chatar Patar. Join India's #1 street food franchise team. Current openings in franchise operations, marketing, and more.",
  keywords: "chatar patar careers, food franchise jobs, franchise operations jobs, marketing jobs",
}

const jobOpenings = [
  {
    title: "Franchise Business Manager",
    department: "Franchise Operations",
    location: "Mumbai, Maharashtra",
    type: "Full-time",
    experience: "3-5 years",
    description: "Manage franchise operations and support franchisee success across multiple locations",
    salary: "₹8-12 LPA",
    requirements: ["MBA in Business Administration", "Experience in franchise management", "Strong communication skills"],
  },
  {
    title: "Digital Marketing Specialist",
    department: "Marketing",
    location: "Bangalore, Karnataka",
    type: "Full-time",
    experience: "2-4 years",
    description: "Drive digital marketing campaigns and brand awareness for franchise network",
    salary: "₹6-10 LPA",
    requirements: ["Degree in Marketing/Communications", "Experience in digital marketing", "Proficiency in social media"],
  },
  {
    title: "Area Development Manager",
    department: "Business Development",
    location: "Delhi, NCR",
    type: "Full-time",
    experience: "4-6 years",
    description: "Identify and develop new franchise opportunities in assigned territories",
    salary: "₹10-15 LPA",
    requirements: ["MBA in Business Development", "Experience in sales/BD", "Strong networking skills"],
  },
  {
    title: "Quality Assurance Manager",
    department: "Operations",
    location: "Pune, Maharashtra",
    type: "Full-time",
    experience: "3-5 years",
    description: "Ensure quality standards across all franchise outlets and maintain brand consistency",
    salary: "₹7-11 LPA",
    requirements: ["Degree in Food Technology", "Experience in QA", "Knowledge of food safety standards"],
  },
  {
    title: "Franchise Support Executive",
    department: "Franchise Operations",
    location: "Ahmedabad, Gujarat",
    type: "Full-time",
    experience: "1-3 years",
    description: "Provide ongoing support to franchisees and ensure smooth operations",
    salary: "₹4-7 LPA",
    requirements: ["Graduate in any discipline", "Good communication skills", "Willingness to travel"],
  },
  {
    title: "Brand Marketing Manager",
    department: "Marketing",
    location: "Chennai, Tamil Nadu",
    type: "Full-time",
    experience: "5-7 years",
    description: "Develop and execute brand marketing strategies across all channels",
    salary: "₹12-18 LPA",
    requirements: ["MBA in Marketing", "Experience in brand management", "Creative thinking"],
  },
]

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#FFED00] to-[#8f0d0d] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl font-black mb-6">Careers</h1>
            <p className="text-xl mb-8 opacity-90">
              Join India's #1 street food franchise team and be part of our exciting journey
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-[#8f0d0d] hover:bg-gray-100 px-8 py-4 text-lg font-bold rounded-full"
              >
                View All Openings
              </Button>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-[#8f0d0d] px-8 py-4 text-lg font-bold rounded-full"
                >
                  Contact HR Team
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Join Chatar Patar?</h2>
            <p className="text-xl text-gray-600">Be part of India's fastest-growing food franchise network</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {[
              {
                title: "Growth Opportunities",
                description: "Rapid career growth in expanding franchise network",
                icon: "🚀",
              },
              {
                title: "Innovation Culture",
                description: "Work with cutting-edge franchise systems and technology",
                icon: "💡",
              },
              {
                title: "Impact & Recognition",
                description: "Make a real impact in India's food industry",
                icon: "🏆",
              },
            ].map((benefit, index) => (
              <Card key={index} className="text-center shadow-lg bg-white">
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section id="job-openings" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Current Openings</h2>
            <p className="text-xl text-gray-600">Find your perfect role in our team</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {jobOpenings.map((job, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow bg-white">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                      <p className="text-[#8f0d0d] font-semibold">{job.department}</p>
                    </div>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      {job.type}
                    </span>
                  </div>

                  <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {job.location}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {job.experience}
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4">{job.description}</p>
                  
                  <div className="mb-4">
                    <p className="text-sm text-gray-500 mb-2">Salary Range: <span className="font-semibold text-green-600">{job.salary}</span></p>
                    <div className="text-sm text-gray-600">
                      <p className="font-medium mb-1">Requirements:</p>
                      <ul className="list-disc list-inside space-y-1">
                        {job.requirements.map((req, idx) => (
                          <li key={idx}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button className="flex-1 bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] hover:from-[#ffe800] hover:to-[#6c0a0a] text-white font-bold">
                      Apply Now
                    </Button>
                    <Button variant="outline" className="border-[#8f0d0d] text-[#8f0d0d] hover:bg-[#fff9bf]">
                      Save Job
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Now Section */}
      <section className="py-20 bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Join Our Team?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Don't see a role that fits? Send us your resume and we'll keep you in mind for future opportunities!
            </p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">📝 General Application</h3>
                  <p className="text-gray-600 mb-6">
                    Submit your resume and cover letter for general consideration
                  </p>
                  <Button className="w-full bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] hover:from-[#ffe800] hover:to-[#6c0a0a] text-white font-bold py-3">
                    Submit Application
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">💼 Internship Program</h3>
                  <p className="text-gray-600 mb-6">
                    Join our internship program and gain valuable experience
                  </p>
                  <Button className="w-full bg-gradient-to-r from-[#FFED00] to-[#8f0d0d] hover:from-[#ffe800] hover:to-[#6c0a0a] text-white font-bold py-3">
                    Apply for Internship
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact HR Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Get in Touch with HR</h2>
            <p className="text-xl text-gray-600 mb-12">
              Have questions about our openings or application process? Contact our HR team directly!
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-[#8f0d0d]" />
                </div>
                <h4 className="font-bold text-gray-800">Email Us</h4>
                <p className="text-gray-600">careers@chatarpatar.in</p>
                <p className="text-gray-600">hr@chatarpatar.in</p>
              </div>
              
              <div className="text-center">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-[#8f0d0d]" />
                </div>
                <h4 className="font-bold text-gray-800">Call Us</h4>
                <p className="text-gray-600">+91 90093 24243</p>
                <p className="text-gray-600">+91 87654 32109</p>
              </div>
              
              <div className="text-center">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building className="h-8 w-8 text-[#8f0d0d]" />
                </div>
                <h4 className="font-bold text-gray-800">Visit Office</h4>
                <p className="text-gray-600">123 Business Hub, MG Road</p>
                <p className="text-gray-600">Mumbai, Maharashtra 400001</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
