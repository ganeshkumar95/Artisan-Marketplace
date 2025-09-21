import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Sparkles, Users, TrendingUp } from "lucide-react"

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-[#F8FAFC] to-white py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 bg-[#4A90E2]/10 rounded-full text-[#4A90E2] text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              Bridge Tradition & AI
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold text-[#1C2A39] mb-6 text-balance">
              Empower Your
              <span className="text-[#4A90E2]"> Craft</span> with
              <span className="text-[#4A90E2]"> AI</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 text-pretty leading-relaxed">
              Transform your artisan business with intelligent storytelling, automated catalog building, and AI-powered
              marketing tools designed specifically for Indian craftspeople.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-[#F59E0B] hover:bg-[#D97706] text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
              >
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-[#4A90E2] text-[#4A90E2] hover:bg-[#4A90E2] hover:text-white px-8 py-4 text-lg font-semibold rounded-lg transition-all bg-transparent"
              >
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 mt-12">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#1C2A39]">10,000+</div>
                <div className="text-sm text-gray-600">Artisans Empowered</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#1C2A39]">50+</div>
                <div className="text-sm text-gray-600">Craft Categories</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#1C2A39]">300%</div>
                <div className="text-sm text-gray-600">Average Sales Boost</div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            <div className="relative z-10">
              <Card className="p-6 bg-white shadow-2xl rounded-2xl">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-[#4A90E2]/10 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-[#4A90E2]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1C2A39]">AI Storytelling</h3>
                      <p className="text-sm text-gray-600">Craft compelling product stories</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-700 italic">
                      "This handwoven silk saree represents three generations of traditional craftsmanship from
                      Varanasi, featuring intricate gold thread work that takes 45 days to complete..."
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-green-600 font-medium">+85% engagement</span>
                    </div>
                    <Button size="sm" className="bg-[#4A90E2] hover:bg-[#3A7BC8] text-white">
                      Generate More
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* Background decoration */}
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-[#4A90E2]/5 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-[#F59E0B]/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
