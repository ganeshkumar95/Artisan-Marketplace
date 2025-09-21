import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, Zap, Brain, Eye, Rocket, Users, Globe } from "lucide-react"

const phases = [
  {
    phase: "Phase 1",
    title: "MVP Foundation",
    status: "completed",
    timeline: "Q1-Q2 2024",
    description: "Core platform with essential features for artisan onboarding and basic AI storytelling",
    features: [
      "Multilingual artisan onboarding",
      "Basic AI story generation",
      "Product catalog builder",
      "Mobile-first interface",
      "Offline capability",
      "Regional language support",
    ],
    icon: CheckCircle,
    color: "bg-green-500",
    bgColor: "bg-green-50",
  },
  {
    phase: "Phase 2",
    title: "Advanced AI Features",
    status: "in-progress",
    timeline: "Q3-Q4 2024",
    description: "Enhanced AI capabilities with advanced analytics and marketplace integrations",
    features: [
      "Advanced AI content generation",
      "Predictive pricing assistant",
      "Multi-platform marketplace sync",
      "Customer behavior analytics",
      "Automated marketing campaigns",
      "Voice-powered interactions",
    ],
    icon: Brain,
    color: "bg-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    phase: "Phase 3",
    title: "AR & Future Tech",
    status: "planned",
    timeline: "Q1-Q2 2025",
    description: "Cutting-edge features including AR try-on and immersive shopping experiences",
    features: [
      "AR product try-on",
      "Virtual craft workshops",
      "3D product visualization",
      "AI-powered trend prediction",
      "Blockchain authenticity verification",
      "Global marketplace expansion",
    ],
    icon: Eye,
    color: "bg-purple-500",
    bgColor: "bg-purple-50",
  },
]

const milestones = [
  {
    achievement: "10,000+ Artisans Onboarded",
    date: "March 2024",
    icon: Users,
  },
  {
    achievement: "50+ Craft Categories Supported",
    date: "June 2024",
    icon: Globe,
  },
  {
    achievement: "AI Stories in 15+ Languages",
    date: "September 2024",
    icon: Brain,
  },
  {
    achievement: "AR Try-on Beta Launch",
    date: "Q1 2025",
    icon: Eye,
  },
]

export function RoadmapSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#F8FAFC] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#4A90E2]/10 text-[#4A90E2] hover:bg-[#4A90E2]/20">Product Roadmap</Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-[#1C2A39] mb-6 text-balance">
            The Future of <span className="text-[#4A90E2]">Artisan Technology</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
            Our journey from empowering local artisans to revolutionizing global craft commerce through cutting-edge AI
            and immersive technologies.
          </p>
        </div>

        {/* Roadmap Timeline */}
        <div className="space-y-12 mb-16">
          {phases.map((phase, index) => {
            const IconComponent = phase.icon
            const isCompleted = phase.status === "completed"
            const isInProgress = phase.status === "in-progress"

            return (
              <div key={index} className="relative">
                {/* Timeline line */}
                {index < phases.length - 1 && (
                  <div className="absolute left-8 top-20 w-0.5 h-32 bg-gray-200 hidden lg:block"></div>
                )}

                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  {/* Phase indicator */}
                  <div className="lg:col-span-2 flex flex-col items-center lg:items-start">
                    <div
                      className={`w-16 h-16 rounded-2xl ${phase.color} flex items-center justify-center text-white shadow-lg mb-4`}
                    >
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <Badge
                      className={`${
                        isCompleted
                          ? "bg-green-100 text-green-800"
                          : isInProgress
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {phase.status === "completed"
                        ? "✓ Completed"
                        : phase.status === "in-progress"
                          ? "🚀 In Progress"
                          : "📅 Planned"}
                    </Badge>
                  </div>

                  {/* Phase content */}
                  <div className="lg:col-span-10">
                    <Card className={`${phase.bgColor} border-0 shadow-lg`}>
                      <CardHeader className="pb-4">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                          <CardTitle className="text-2xl font-bold text-[#1C2A39]">
                            {phase.phase}: {phase.title}
                          </CardTitle>
                          <Badge variant="outline" className="text-sm font-medium w-fit">
                            {phase.timeline}
                          </Badge>
                        </div>
                        <p className="text-gray-600 leading-relaxed">{phase.description}</p>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="grid md:grid-cols-2 gap-3">
                          {phase.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center space-x-3">
                              <div
                                className={`w-5 h-5 rounded-full ${
                                  isCompleted ? "bg-green-500" : isInProgress ? "bg-blue-500" : "bg-gray-400"
                                } flex items-center justify-center flex-shrink-0`}
                              >
                                {isCompleted ? (
                                  <CheckCircle className="w-3 h-3 text-white" />
                                ) : isInProgress ? (
                                  <Zap className="w-3 h-3 text-white" />
                                ) : (
                                  <Clock className="w-3 h-3 text-white" />
                                )}
                              </div>
                              <span className="text-gray-700 text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Key Milestones */}
        <div className="mb-16">
          <h3 className="text-2xl lg:text-3xl font-bold text-[#1C2A39] text-center mb-12">Key Milestones Achieved</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((milestone, index) => {
              const IconComponent = milestone.icon
              return (
                <Card
                  key={index}
                  className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-[#4A90E2]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-[#4A90E2]" />
                    </div>
                    <h4 className="font-semibold text-[#1C2A39] mb-2 text-sm">{milestone.achievement}</h4>
                    <p className="text-xs text-gray-600">{milestone.date}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Future Vision */}
        <div className="bg-gradient-to-r from-[#4A90E2]/5 to-[#F59E0B]/5 rounded-2xl p-8 lg:p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="w-20 h-20 bg-[#4A90E2]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Rocket className="w-10 h-10 text-[#4A90E2]" />
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold text-[#1C2A39] mb-4">Our Vision for 2025 and Beyond</h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We envision a world where every artisan has access to cutting-edge technology, where traditional crafts
              thrive in digital marketplaces, and where cultural heritage is preserved through innovation. Our platform
              will be the bridge between ancient wisdom and modern commerce.
            </p>
            <Button size="lg" className="bg-[#4A90E2] hover:bg-[#3A7BC8] text-white px-8 py-3 rounded-lg font-semibold">
              Join Our Journey
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
