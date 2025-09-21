import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { UserPlus, Sparkles, TrendingUp, ArrowRight, CheckCircle, Smartphone, Globe, BarChart } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Onboard",
    subtitle: "Get Started in Minutes",
    description:
      "Simple registration process with multilingual support and voice guidance. Upload your first product and tell us about your craft tradition.",
    icon: UserPlus,
    features: [
      "Voice-guided setup in your language",
      "Upload photos with basic details",
      "Connect your craft heritage",
      "Set up your artisan profile",
    ],
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    number: "02",
    title: "Create",
    subtitle: "AI-Powered Content Generation",
    description:
      "Our AI transforms your craft into compelling stories, optimized product catalogs, and marketing content that resonates with customers.",
    icon: Sparkles,
    features: [
      "AI generates product stories",
      "Automated catalog organization",
      "Marketing content creation",
      "Pricing recommendations",
    ],
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    number: "03",
    title: "Grow",
    subtitle: "Scale Your Business",
    description:
      "Export to marketplaces, track performance, and grow your customer base with data-driven insights and automated marketing tools.",
    icon: TrendingUp,
    features: [
      "Multi-platform marketplace sync",
      "Performance analytics dashboard",
      "Customer behavior insights",
      "Automated growth recommendations",
    ],
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-br from-[#F8FAFC] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#4A90E2]/10 text-[#4A90E2] hover:bg-[#4A90E2]/20">Simple Process</Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-[#1C2A39] mb-6 text-balance">
            How It <span className="text-[#4A90E2]">Works</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
            Transform your artisan business in three simple steps. From onboarding to growth, our AI-powered platform
            guides you every step of the way.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-12 lg:space-y-20">
          {steps.map((step, index) => {
            const IconComponent = step.icon
            const isEven = index % 2 === 1

            return (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${isEven ? "lg:grid-flow-col-dense" : ""}`}
              >
                {/* Content */}
                <div className={`${isEven ? "lg:col-start-2" : ""}`}>
                  <div className="flex items-center space-x-4 mb-6">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center text-white font-bold text-xl shadow-lg`}
                    >
                      {step.number}
                    </div>
                    <div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-[#1C2A39]">{step.title}</h3>
                      <p className="text-[#4A90E2] font-medium">{step.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">{step.description}</p>

                  <div className="space-y-3 mb-8">
                    {step.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    size="lg"
                    className="bg-[#F59E0B] hover:bg-[#D97706] text-white px-8 py-3 rounded-lg font-semibold"
                  >
                    {index === 0 ? "Start Onboarding" : index === 1 ? "See AI in Action" : "View Success Stories"}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>

                {/* Visual */}
                <div className={`${isEven ? "lg:col-start-1" : ""} relative`}>
                  <Card className={`${step.bgColor} border-0 shadow-2xl rounded-2xl overflow-hidden`}>
                    <CardContent className="p-8">
                      <div className="flex items-center justify-center mb-6">
                        <div
                          className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center shadow-lg`}
                        >
                          <IconComponent className="w-10 h-10 text-white" />
                        </div>
                      </div>

                      {/* Step-specific content */}
                      {index === 0 && (
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 shadow-sm">
                            <div className="flex items-center space-x-3 mb-2">
                              <Smartphone className="w-5 h-5 text-[#4A90E2]" />
                              <span className="font-medium text-[#1C2A39]">Mobile-First Setup</span>
                            </div>
                            <p className="text-sm text-gray-600">
                              Complete registration using voice commands in Hindi, Tamil, Bengali, and 12+ other
                              languages
                            </p>
                          </div>
                          <div className="flex justify-center">
                            <Badge className="bg-white text-[#4A90E2]">✓ 5 min setup time</Badge>
                          </div>
                        </div>
                      )}

                      {index === 1 && (
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 shadow-sm">
                            <div className="text-sm text-gray-600 mb-2">AI Generated Story:</div>
                            <p className="text-sm font-medium text-[#1C2A39] italic">
                              "This intricate Madhubani painting tells the story of harvest celebrations, hand-painted
                              by Sita Devi using natural pigments passed down through generations..."
                            </p>
                          </div>
                          <div className="flex justify-center">
                            <Badge className="bg-white text-[#4A90E2]">✓ Generated in 30 seconds</Badge>
                          </div>
                        </div>
                      )}

                      {index === 2 && (
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-[#1C2A39]">Monthly Growth</span>
                              <BarChart className="w-5 h-5 text-green-500" />
                            </div>
                            <div className="flex items-center space-x-4">
                              <div className="text-center">
                                <div className="text-lg font-bold text-green-600">+250%</div>
                                <div className="text-xs text-gray-600">Sales</div>
                              </div>
                              <div className="text-center">
                                <div className="text-lg font-bold text-blue-600">+180%</div>
                                <div className="text-xs text-gray-600">Reach</div>
                              </div>
                              <div className="text-center">
                                <div className="text-lg font-bold text-purple-600">+320%</div>
                                <div className="text-xs text-gray-600">Engagement</div>
                              </div>
                            </div>
                          </div>
                          <div className="flex justify-center">
                            <Badge className="bg-white text-[#4A90E2]">✓ Average results in 3 months</Badge>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Background decoration */}
                  <div
                    className={`absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-r ${step.color} opacity-10 rounded-full blur-2xl`}
                  ></div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Success Story CTA */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-[#4A90E2]/10 to-[#F59E0B]/10 rounded-2xl p-8 lg:p-12">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Globe className="w-6 h-6 text-[#4A90E2]" />
              <Badge className="bg-[#4A90E2] text-white">Success Story</Badge>
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold text-[#1C2A39] mb-4">
              "From Local Craft to Global Market in 90 Days"
            </h3>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              Priya Sharma from Rajasthan increased her block printing business revenue by 400% using our AI-powered
              storytelling and marketplace integration tools.
            </p>
            <Button size="lg" className="bg-[#4A90E2] hover:bg-[#3A7BC8] text-white px-8 py-3 rounded-lg font-semibold">
              Read Full Story
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
