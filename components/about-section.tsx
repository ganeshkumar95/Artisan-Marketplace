import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Users, Globe, Award, Lightbulb, ArrowRight } from "lucide-react"

const mission = {
  title: "Bridging Tradition with Technology",
  description:
    "We believe that India's rich craft heritage deserves to thrive in the digital age. Our mission is to empower artisans with AI-powered tools that preserve cultural authenticity while opening doors to global markets.",
  values: [
    {
      icon: Heart,
      title: "Cultural Preservation",
      description: "Protecting and promoting traditional crafts for future generations",
    },
    {
      icon: Users,
      title: "Artisan Empowerment",
      description: "Providing tools and opportunities for sustainable livelihoods",
    },
    {
      icon: Globe,
      title: "Global Accessibility",
      description: "Making authentic Indian crafts accessible to worldwide audiences",
    },
    {
      icon: Lightbulb,
      title: "Innovation with Respect",
      description: "Using technology to enhance, not replace, traditional methods",
    },
  ],
}

const partners = [
  {
    category: "Government Partners",
    organizations: [
      {
        name: "Ministry of Textiles",
        logo: "🏛️",
        description: "Supporting handloom and handicraft initiatives",
      },
      {
        name: "Development Commissioner (Handicrafts)",
        logo: "🎨",
        description: "Promoting traditional Indian handicrafts",
      },
      {
        name: "Khadi and Village Industries Commission",
        logo: "🧵",
        description: "Rural employment and village industry development",
      },
    ],
  },
  {
    category: "NGO Partners",
    organizations: [
      {
        name: "Craft Council of India",
        logo: "🏺",
        description: "Preserving and promoting Indian crafts",
      },
      {
        name: "Self Employed Women's Association (SEWA)",
        logo: "👥",
        description: "Empowering women artisans and entrepreneurs",
      },
      {
        name: "Development Alternatives",
        logo: "🌱",
        description: "Sustainable livelihoods and environmental solutions",
      },
      {
        name: "Dastkar",
        logo: "✋",
        description: "Supporting traditional crafts and craftspeople",
      },
    ],
  },
]

const team = [
  {
    name: "Dr. Priya Mehta",
    role: "Founder & CEO",
    background: "Former Google AI researcher with 15 years in machine learning",
    focus: "AI for social impact",
  },
  {
    name: "Rajesh Kumar",
    role: "Co-founder & CTO",
    background: "Ex-Microsoft engineer, expert in scalable platforms",
    focus: "Technical architecture",
  },
  {
    name: "Meera Sharma",
    role: "Head of Artisan Relations",
    background: "20+ years working with craft communities across India",
    focus: "Community engagement",
  },
  {
    name: "Dr. Amit Patel",
    role: "AI Research Lead",
    background: "PhD in Natural Language Processing from IIT Delhi",
    focus: "Multilingual AI systems",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#4A90E2]/10 text-[#4A90E2] hover:bg-[#4A90E2]/20">About Us</Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-[#1C2A39] mb-6 text-balance">
            Our <span className="text-[#4A90E2]">Mission</span> &<span className="text-[#4A90E2]"> Partners</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
            Founded by technologists with deep respect for Indian heritage, we're building the future of artisan
            commerce while preserving cultural authenticity.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="mb-20">
          <div className="bg-gradient-to-r from-[#4A90E2]/5 to-[#F59E0B]/5 rounded-2xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-[#1C2A39] mb-6">{mission.title}</h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">{mission.description}</p>
                <Button
                  size="lg"
                  className="bg-[#4A90E2] hover:bg-[#3A7BC8] text-white px-8 py-3 rounded-lg font-semibold"
                >
                  Learn More About Our Impact
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {mission.values.map((value, index) => {
                  const IconComponent = value.icon
                  return (
                    <Card key={index} className="text-center border-0 shadow-lg">
                      <CardContent className="p-6">
                        <div className="w-12 h-12 bg-[#4A90E2]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                          <IconComponent className="w-6 h-6 text-[#4A90E2]" />
                        </div>
                        <h4 className="font-semibold text-[#1C2A39] mb-2 text-sm">{value.title}</h4>
                        <p className="text-xs text-gray-600 leading-relaxed">{value.description}</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Partners */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-[#1C2A39] mb-4">Trusted Partners & Collaborators</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We work closely with government agencies and established NGOs to ensure authentic impact and sustainable
              development for artisan communities.
            </p>
          </div>

          <div className="space-y-12">
            {partners.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h4 className="text-xl font-bold text-[#1C2A39] mb-6 text-center">{category.category}</h4>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {category.organizations.map((org, orgIndex) => (
                    <Card
                      key={orgIndex}
                      className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <CardContent className="p-6">
                        <div className="text-3xl mb-4">{org.logo}</div>
                        <h5 className="font-semibold text-[#1C2A39] mb-2 text-sm">{org.name}</h5>
                        <p className="text-xs text-gray-600 leading-relaxed">{org.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-[#1C2A39] mb-4">Meet Our Team</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A diverse team of technologists, researchers, and community advocates united by a passion for preserving
              cultural heritage through innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="w-20 h-20 bg-[#4A90E2]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#4A90E2] font-bold text-2xl">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <CardTitle className="text-lg font-semibold text-[#1C2A39]">{member.name}</CardTitle>
                  <p className="text-sm text-[#4A90E2] font-medium">{member.role}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-xs text-gray-600 mb-3 leading-relaxed">{member.background}</p>
                  <Badge className="bg-[#4A90E2]/10 text-[#4A90E2] text-xs">{member.focus}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recognition */}
        <div className="text-center">
          <div className="bg-[#1C2A39] rounded-2xl p-8 lg:p-12 text-white">
            <div className="w-16 h-16 bg-[#F59E0B] rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">Recognition & Awards</h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Our work has been recognized by leading organizations for innovation in social impact technology and
              cultural preservation.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Badge className="bg-[#F59E0B] text-white px-4 py-2">🏆 UNESCO Digital Heritage Award 2024</Badge>
              <Badge className="bg-[#4A90E2] text-white px-4 py-2">🌟 Google AI for Social Good Grant</Badge>
              <Badge className="bg-green-600 text-white px-4 py-2">🎯 UN SDG Innovation Challenge Winner</Badge>
            </div>
            <Button size="lg" className="bg-white text-[#1C2A39] hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Read Our Story
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
