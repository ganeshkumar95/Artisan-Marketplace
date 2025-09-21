import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Smartphone, Globe, Heart, TrendingUp, Users, ArrowRight, Play, Star } from "lucide-react"

const benefits = [
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Works perfectly on any smartphone with offline capabilities for areas with poor connectivity",
  },
  {
    icon: Globe,
    title: "15+ Regional Languages",
    description: "Complete interface and voice support in Hindi, Tamil, Bengali, Marathi, and 11 more languages",
  },
  {
    icon: Heart,
    title: "Cultural Preservation",
    description: "AI understands and preserves the cultural context and heritage stories of your craft",
  },
  {
    icon: TrendingUp,
    title: "Proven Results",
    description: "Average 300% increase in sales within 6 months of using our platform",
  },
]

const testimonials = [
  {
    name: "Priya Sharma",
    craft: "Block Printing, Rajasthan",
    quote: "मेरे व्यापार में 400% की वृद्धि हुई है। अब मैं दुनिया भर में अपने कपड़े बेच रही हूं।",
    translation: "My business has grown by 400%. Now I'm selling my fabrics worldwide.",
    rating: 5,
  },
  {
    name: "Ravi Kumar",
    craft: "Wood Carving, Karnataka",
    quote: "AI ने मेरी कहानी को इतना सुंदर बनाया कि ग्राहक तुरंत खरीदारी करते हैं।",
    translation: "AI made my story so beautiful that customers buy immediately.",
    rating: 5,
  },
]

export function ForArtisansSection() {
  return (
    <section id="for-artisans" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#4A90E2]/10 text-[#4A90E2] hover:bg-[#4A90E2]/20">For Artisans</Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-[#1C2A39] mb-6 text-balance">
            Built for <span className="text-[#4A90E2]">Indian Artisans</span>, By Understanding Your Needs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
            We know the challenges you face - from language barriers to limited tech access. Our platform is designed
            with cultural sensitivity and practical usability in mind.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon
            return (
              <Card
                key={index}
                className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader className="pb-4">
                  <div className="w-16 h-16 bg-[#4A90E2]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-[#4A90E2]" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-[#1C2A39]">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Mobile App Screenshots */}
        <div className="bg-gradient-to-r from-[#4A90E2]/5 to-[#F59E0B]/5 rounded-2xl p-8 lg:p-12 mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-[#1C2A39] mb-6">Your Craft Studio in Your Pocket</h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our mobile app puts powerful AI tools right in your hands. Create product stories, manage your catalog,
                and track sales - all from your smartphone.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold text-sm">✓</span>
                  </div>
                  <span className="text-gray-700">Voice commands in your native language</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold text-sm">✓</span>
                  </div>
                  <span className="text-gray-700">Works offline when internet is slow</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold text-sm">✓</span>
                  </div>
                  <span className="text-gray-700">Simple camera-based product uploads</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold text-sm">✓</span>
                  </div>
                  <span className="text-gray-700">Real-time sales and customer insights</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-[#F59E0B] hover:bg-[#D97706] text-white px-8 py-3 rounded-lg font-semibold"
                >
                  Download App
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-[#4A90E2] text-[#4A90E2] hover:bg-[#4A90E2] hover:text-white px-8 py-3 rounded-lg font-semibold bg-transparent"
                >
                  <Play className="mr-2 w-5 h-5" />
                  Watch Demo
                </Button>
              </div>
            </div>

            <div className="relative">
              {/* Mock mobile app interface */}
              <div className="bg-white rounded-3xl p-6 shadow-2xl max-w-sm mx-auto">
                <div className="bg-[#4A90E2] rounded-2xl p-4 text-white mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold">आपका डैशबोर्ड</h4>
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="text-2xl font-bold">₹45,230</div>
                  <div className="text-sm opacity-90">इस महीने की कमाई</div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium">नए ऑर्डर</span>
                    <Badge className="bg-green-100 text-green-800">+12</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium">AI कहानी तैयार</span>
                    <Badge className="bg-blue-100 text-blue-800">3 min</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium">मार्केटप्लेस सिंक</span>
                    <Badge className="bg-purple-100 text-purple-800">✓ Done</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-2xl lg:text-3xl font-bold text-[#1C2A39] text-center mb-12">
            Success Stories from Fellow Artisans
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  <blockquote className="text-lg text-gray-700 mb-4 italic">"{testimonial.quote}"</blockquote>

                  <p className="text-sm text-gray-600 mb-4">Translation: "{testimonial.translation}"</p>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-[#4A90E2]/10 rounded-full flex items-center justify-center mr-4">
                      <span className="text-[#4A90E2] font-bold text-lg">{testimonial.name.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-[#1C2A39]">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.craft}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-[#1C2A39] rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">Ready to Transform Your Craft Business?</h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of artisans who have already started their digital journey. Get started today with our free
              onboarding process.
            </p>
            <Button
              size="lg"
              className="bg-[#F59E0B] hover:bg-[#D97706] text-white px-12 py-4 text-lg font-semibold rounded-lg"
            >
              Start Free Onboarding
              <ArrowRight className="ml-2 w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
