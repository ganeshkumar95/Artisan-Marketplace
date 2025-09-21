"use client"

import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { ForArtisansSection } from "@/components/for-artisans-section"
import { ForConsumersSection } from "@/components/for-consumers-section"
import { RoadmapSection } from "@/components/roadmap-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <ForArtisansSection />
      <ForConsumersSection />
      <RoadmapSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
