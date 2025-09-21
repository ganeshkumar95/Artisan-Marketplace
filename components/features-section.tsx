import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  UserPlus,
  Sparkles,
  Package,
  Megaphone,
  DollarSign,
  Share2,
  BarChart3,
  ArrowRight,
  CheckCircle,
} from "lucide-react"

const features = [
  {
    icon: UserPlus,
    title: "Artisan Onboarding",
    description: "Simple, multilingual onboarding process designed for craftspeople with varying tech literacy",
    benefits: ["Voice-guided setup", "Regional language support", "Offline capability"],
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Sparkles,
    title: "AI Storytelling",
    description: "Transform your craft into compelling stories that connect with customers emotionally",
    benefits: ["Cultural context awareness", "Heritage preservation", "Emotional engagement"],
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Package,
    title: "Product Catalog Builder",
    description: "Intelligent catalog creation with automated categorization and SEO optimization",
    benefits: ["Smart categorization", "SEO optimization", "Bulk upload support"],
    color: "bg-green-50 text-green-600",
  },
  {
    icon: Megaphone,
    title: "Marketing Content Generator",
    description: "AI-powered content creation for social media, product descriptions, and promotional materials",
    benefits: ["Multi-platform content", "Brand consistency", "Trend awareness"],
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: DollarSign,
    title: "Pricing Assistant",
    description: "Smart pricing recommendations based on materials, time, market demand, and competitor analysis",
    benefits: ["Market analysis", "Cost calculation", "Profit optimization"],
    color: "bg-yellow-50 text-yellow-600",
  },
  {
    icon: Share2,
    title: "Marketplace Export",
    description: "Seamlessly export your products to major marketplaces and social commerce platforms",
    benefits: ["Multi-platform sync", "Inventory management", "Order tracking"],
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Comprehensive insights into sales performance, customer behavior, and market trends",
    benefits: ["Sales insights", "Customer analytics", "Growth tracking"],
    color: "bg-pink-50 text-pink-600",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#4A90E2]/10 text-[#4A90E2] hover:bg-[#4A90E2]/20">Powerful Features</Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-[#1C2A39] mb-6 text-balance">
            Everything You Need to
            <span className="text-[#4A90E2]"> Grow Your Craft</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
            Our comprehensive suite of AI-powered tools is specifically designed to help Indian artisans showcase their
            heritage, reach global markets, and build sustainable businesses.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-1"
              >
                <CardHeader className="pb-4">
                  <div
                    className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-[#1C2A39] group-hover:text-[#4A90E2] transition-colors">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">{feature.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-center text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Feature Highlight */}
        <div className="bg-gradient-to-r from-[#4A90E2]/5 to-[#F59E0B]/5 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-[#1C2A39] mb-4">
                Built for Indian Artisans, By Understanding Their Needs
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our platform recognizes the unique challenges faced by traditional craftspeople - from language barriers
                to limited tech access. Every feature is designed with cultural sensitivity and practical usability in
                mind.
              </p>
              <div className="flex flex-wrap gap-3 mb-6">
                <Badge variant="secondary" className="bg-white text-[#4A90E2]">
                  15+ Regional Languages
                </Badge>
                <Badge variant="secondary" className="bg-white text-[#4A90E2]">
                  Offline Capability
                </Badge>
                <Badge variant="secondary" className="bg-white text-[#4A90E2]">
                  Voice Navigation
                </Badge>
                <Badge variant="secondary" className="bg-white text-[#4A90E2]">
                  Low Bandwidth Optimized
                </Badge>
              </div>
              <Button
                size="lg"
                className="bg-[#4A90E2] hover:bg-[#3A7BC8] text-white px-8 py-3 rounded-lg font-semibold"
              >
                Explore All Features
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
            <div className="relative">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-[#4A90E2]/10 rounded-full flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-[#4A90E2]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1C2A39]">AI Story Generator</h4>
                    <p className="text-sm text-gray-600">Creating your product story...</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                  <p className="text-sm text-gray-700">
                    "यह हस्तनिर्मित कांसे का दीपक वाराणसी की पारंपरिक कारीगरी का प्रतीक है..."
                  </p>
                  <p className="text-xs text-gray-500 mt-2">Hindi → English translation available</p>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-green-600 font-medium">✓ Story generated in 3 languages</span>
                  <Button size="sm" variant="outline" className="text-[#4A90E2] border-[#4A90E2] bg-transparent">
                    Use Story
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
