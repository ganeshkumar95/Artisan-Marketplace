import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Leaf, Shield, Heart, Award, Users, Globe, ArrowRight } from "lucide-react"

const values = [
  {
    icon: Leaf,
    title: "Sustainable Craftsmanship",
    description:
      "Every purchase supports eco-friendly practices and traditional techniques that have minimal environmental impact",
  },
  {
    icon: Shield,
    title: "Authentic Heritage",
    description: "Verified artisans with documented craft lineage ensure you're getting genuine traditional products",
  },
  {
    icon: Heart,
    title: "Direct Impact",
    description: "Your purchase directly supports artisan families and helps preserve centuries-old craft traditions",
  },
  {
    icon: Award,
    title: "Quality Guaranteed",
    description: "AI-powered quality checks and artisan verification ensure premium craftsmanship in every product",
  },
]

const ngoPartners = [
  {
    name: "Craft Council of India",
    focus: "Heritage Preservation",
    impact: "Supporting 5,000+ artisans",
  },
  {
    name: "Self Employed Women's Association",
    focus: "Women Empowerment",
    impact: "Empowering 2,500+ women artisans",
  },
  {
    name: "Development Alternatives",
    focus: "Sustainable Livelihoods",
    impact: "Rural development programs",
  },
]

export function ForConsumersSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#F8FAFC] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#4A90E2]/10 text-[#4A90E2] hover:bg-[#4A90E2]/20">For Conscious Consumers</Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-[#1C2A39] mb-6 text-balance">
            Shop with <span className="text-[#4A90E2]">Purpose</span>, Support{" "}
            <span className="text-[#4A90E2]">Heritage</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
            Discover authentic handcrafted products while directly supporting artisan communities and preserving India's
            rich cultural heritage.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {values.map((value, index) => {
            const IconComponent = value.icon
            return (
              <Card
                key={index}
                className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader className="pb-4">
                  <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-green-600" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-[#1C2A39]">{value.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Impact Story */}
        <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-xl mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-[#1C2A39] mb-6">Every Purchase Tells a Story</h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                When you buy from our platform, you're not just getting a beautiful handcrafted item. You're supporting
                a family, preserving a tradition, and contributing to sustainable development.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Users className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1C2A39] mb-1">Direct Artisan Support</h4>
                    <p className="text-gray-600 text-sm">
                      75% of your purchase goes directly to the artisan, ensuring fair compensation
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Leaf className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1C2A39] mb-1">Sustainable Practices</h4>
                    <p className="text-gray-600 text-sm">
                      Traditional techniques use natural materials and eco-friendly processes
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Globe className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1C2A39] mb-1">Cultural Preservation</h4>
                    <p className="text-gray-600 text-sm">
                      Each purchase helps preserve traditional crafts for future generations
                    </p>
                  </div>
                </div>
              </div>

              <Button
                size="lg"
                className="bg-[#4A90E2] hover:bg-[#3A7BC8] text-white px-8 py-3 rounded-lg font-semibold"
              >
                Explore Authentic Crafts
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

            <div className="relative">
              <Card className="bg-gradient-to-br from-[#4A90E2]/5 to-[#F59E0B]/5 border-0 shadow-2xl">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-[#4A90E2]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart className="w-10 h-10 text-[#4A90E2]" />
                    </div>
                    <h4 className="text-xl font-bold text-[#1C2A39]">Impact Dashboard</h4>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Artisans Supported</span>
                        <span className="text-lg font-bold text-[#4A90E2]">12,450+</span>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Traditions Preserved</span>
                        <span className="text-lg font-bold text-green-600">85+</span>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Sustainable Products</span>
                        <span className="text-lg font-bold text-purple-600">100%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* NGO Partners */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-[#1C2A39] mb-4">Trusted by Leading Organizations</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We partner with established NGOs and government initiatives to ensure authentic impact and sustainable
              development.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {ngoPartners.map((partner, index) => (
              <Card key={index} className="border-0 shadow-lg text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-[#4A90E2]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-[#4A90E2]" />
                  </div>
                  <h4 className="font-bold text-[#1C2A39] mb-2">{partner.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{partner.focus}</p>
                  <Badge className="bg-green-100 text-green-800">{partner.impact}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-[#4A90E2] to-[#3A7BC8] rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">Start Your Conscious Shopping Journey</h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Discover unique handcrafted products while making a positive impact on artisan communities and preserving
              India's cultural heritage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-[#4A90E2] hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold"
              >
                Browse Authentic Crafts
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-[#4A90E2] px-8 py-3 rounded-lg font-semibold bg-transparent"
              >
                Learn About Impact
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
