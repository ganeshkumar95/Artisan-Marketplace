"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Mail, Phone, MapPin, MessageCircle, ArrowRight, Users, Sparkles } from "lucide-react"
import { useState } from "react"

export function ContactSection() {
  const [userType, setUserType] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    craftType: "",
    location: "",
    message: "",
    agreeToTerms: false,
  })

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", { userType, ...formData })
  }

  return (
    <section id="get-started" className="py-20 bg-gradient-to-br from-[#F8FAFC] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#4A90E2]/10 text-[#4A90E2] hover:bg-[#4A90E2]/20">Get Started</Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-[#1C2A39] mb-6 text-balance">
            Ready to <span className="text-[#4A90E2]">Transform</span> Your Craft Business?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
            Join thousands of artisans who have already started their digital journey. Choose your path and let's begin
            building your success story together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Sign-up Form */}
          <Card className="border-0 shadow-2xl">
            <CardHeader className="text-center pb-6">
              <div className="w-16 h-16 bg-[#4A90E2]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[#4A90E2]" />
              </div>
              <CardTitle className="text-2xl font-bold text-[#1C2A39]">Start Your Journey</CardTitle>
              <p className="text-gray-600">Complete onboarding in just 5 minutes</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* User Type Selection */}
                <div>
                  <label className="block text-sm font-medium text-[#1C2A39] mb-2">I am a:</label>
                  <Select value={userType} onValueChange={setUserType}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="artisan">Artisan/Craftsperson</SelectItem>
                      <SelectItem value="consumer">Conscious Consumer</SelectItem>
                      <SelectItem value="ngo">NGO/Organization</SelectItem>
                      <SelectItem value="government">Government Agency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Basic Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#1C2A39] mb-2">Full Name *</label>
                    <Input
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1C2A39] mb-2">Email Address *</label>
                    <Input
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#1C2A39] mb-2">Phone Number</label>
                    <Input
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1C2A39] mb-2">Location</label>
                    <Input
                      placeholder="City, State"
                      value={formData.location}
                      onChange={(e) => handleInputChange("location", e.target.value)}
                    />
                  </div>
                </div>

                {/* Artisan-specific fields */}
                {userType === "artisan" && (
                  <div>
                    <label className="block text-sm font-medium text-[#1C2A39] mb-2">Craft Type</label>
                    <Select value={formData.craftType} onValueChange={(value) => handleInputChange("craftType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your craft" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="textiles">Textiles & Weaving</SelectItem>
                        <SelectItem value="pottery">Pottery & Ceramics</SelectItem>
                        <SelectItem value="jewelry">Jewelry & Metalwork</SelectItem>
                        <SelectItem value="woodwork">Woodwork & Carving</SelectItem>
                        <SelectItem value="painting">Painting & Art</SelectItem>
                        <SelectItem value="leather">Leather Goods</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-[#1C2A39] mb-2">
                    Tell us about your {userType === "artisan" ? "craft" : "interest"}
                  </label>
                  <Textarea
                    placeholder={
                      userType === "artisan"
                        ? "Describe your craft, experience, and goals..."
                        : "How can we help you discover authentic crafts?"
                    }
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    rows={4}
                  />
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="terms"
                    checked={formData.agreeToTerms}
                    onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked as boolean)}
                  />
                  <label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed">
                    I agree to the{" "}
                    <a href="#" className="text-[#4A90E2] hover:underline">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="#" className="text-[#4A90E2] hover:underline">
                      Privacy Policy
                    </a>
                    . I consent to receive updates about the platform.
                  </label>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white py-3 rounded-lg font-semibold"
                  disabled={!formData.agreeToTerms || !formData.name || !formData.email}
                >
                  {userType === "artisan" ? "Start Onboarding" : "Get Started"}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information & Support */}
          <div className="space-y-8">
            {/* Contact Info */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="w-16 h-16 bg-[#4A90E2]/10 rounded-2xl flex items-center justify-center mb-4">
                  <MessageCircle className="w-8 h-8 text-[#4A90E2]" />
                </div>
                <CardTitle className="text-xl font-bold text-[#1C2A39]">Need Help?</CardTitle>
                <p className="text-gray-600">Our team is here to support you every step of the way</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-[#4A90E2]" />
                  <div>
                    <p className="font-medium text-[#1C2A39]">Email Support</p>
                    <p className="text-sm text-gray-600">support@artisanai.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-[#4A90E2]" />
                  <div>
                    <p className="font-medium text-[#1C2A39]">Phone Support</p>
                    <p className="text-sm text-gray-600">+91 80 4567 8900</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-[#4A90E2]" />
                  <div>
                    <p className="font-medium text-[#1C2A39]">Office</p>
                    <p className="text-sm text-gray-600">Bangalore, Karnataka, India</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Start Guide */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-[#4A90E2]/5 to-[#F59E0B]/5">
              <CardHeader>
                <div className="w-16 h-16 bg-[#4A90E2]/10 rounded-2xl flex items-center justify-center mb-4">
                  <Sparkles className="w-8 h-8 text-[#4A90E2]" />
                </div>
                <CardTitle className="text-xl font-bold text-[#1C2A39]">What Happens Next?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#4A90E2] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">1</span>
                  </div>
                  <div>
                    <p className="font-medium text-[#1C2A39]">Instant Confirmation</p>
                    <p className="text-sm text-gray-600">You'll receive a welcome email with next steps</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#4A90E2] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">2</span>
                  </div>
                  <div>
                    <p className="font-medium text-[#1C2A39]">Personal Onboarding</p>
                    <p className="text-sm text-gray-600">Our team will guide you through the setup process</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#4A90E2] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">3</span>
                  </div>
                  <div>
                    <p className="font-medium text-[#1C2A39]">Start Creating</p>
                    <p className="text-sm text-gray-600">Begin using AI tools to grow your business</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Proof */}
            <Card className="border-0 shadow-lg bg-[#1C2A39] text-white">
              <CardContent className="p-6 text-center">
                <h4 className="font-bold text-lg mb-2">Join 10,000+ Artisans</h4>
                <p className="text-sm opacity-90 mb-4">Already transforming their businesses with AI</p>
                <div className="flex justify-center space-x-4 text-sm">
                  <div>
                    <div className="font-bold text-[#F59E0B]">300%</div>
                    <div className="opacity-75">Avg. Sales Increase</div>
                  </div>
                  <div>
                    <div className="font-bold text-[#F59E0B]">15+</div>
                    <div className="opacity-75">Languages Supported</div>
                  </div>
                  <div>
                    <div className="font-bold text-[#F59E0B]">50+</div>
                    <div className="opacity-75">Craft Categories</div>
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
