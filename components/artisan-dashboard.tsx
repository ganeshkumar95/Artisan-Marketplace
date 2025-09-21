"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Plus,
  Package,
  TrendingUp,
  Sparkles,
  Eye,
  Edit,
  Star,
  Target,
  Tag,
  DollarSign,
  Users,
  Copy,
  Check,
  ImageIcon,
  Download,
  Palette,
} from "lucide-react"

interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  images: string[]
  status: "active" | "draft"
  views: number
  likes: number
  aiStory?: string
  aiContent?: {
    stories: Array<{
      id: string
      title: string
      content: string
      confidenceScore: number
    }>
    suggestedTags: string[]
    pricingAnalysis: {
      recommendedPrice: number
      marketRange: { min: number; max: number }
      competitorAverage: number
    }
    targetAudience: {
      primary: string
      demographics: string[]
      interests: string[]
    }
    captions: Array<{
      platform: string
      content: string
      confidenceScore: number
    }>
  }
  aiBanners?: {
    banners: Array<{
      id: string
      title: string
      imageUrl: string
      marketingScript: string
      tags: string[]
      style: string
      confidenceScore: number
    }>
  }
}

interface AIStoryGeneratorProps {
  product: Product
  onUpdate: (productId: string, aiContent: Product["aiContent"]) => void
}

function AIStoryGenerator({ product, onUpdate }: AIStoryGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedStory, setSelectedStory] = useState<string | null>(null)
  const [copiedItems, setCopiedItems] = useState<Set<string>>(new Set())

  const generateAIContent = async () => {
    setIsGenerating(true)

    // Simulate AI generation delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock AI-generated content based on product
    const aiContent: Product["aiContent"] = {
      stories: [
        {
          id: "story-1",
          title: "Heritage Craftsmanship",
          content: `This exquisite ${product.name.toLowerCase()} embodies centuries of traditional Indian artistry. Each intricate detail is meticulously handcrafted by master artisans who have inherited their skills through generations, preserving the authentic techniques that make this piece truly exceptional.`,
          confidenceScore: 92,
        },
        {
          id: "story-2",
          title: "Cultural Legacy",
          content: `Born from the rich cultural tapestry of India, this ${product.name.toLowerCase()} tells a story of artistic excellence and cultural pride. The time-honored methods used in its creation reflect the deep connection between our artisans and their ancestral craft traditions.`,
          confidenceScore: 88,
        },
        {
          id: "story-3",
          title: "Artisan's Journey",
          content: `Every thread, every curve, every detail of this ${product.name.toLowerCase()} represents the passionate dedication of skilled craftspeople. Created with love and precision, it carries the soul of traditional Indian craftsmanship into the modern world.`,
          confidenceScore: 85,
        },
      ],
      suggestedTags: [
        "handmade",
        "traditional",
        "authentic",
        "artisan-crafted",
        "cultural-heritage",
        product.category.toLowerCase(),
        "indian-craft",
        "premium-quality",
        "unique-design",
        "sustainable",
      ],
      pricingAnalysis: {
        recommendedPrice: Math.round(product.price * 1.15),
        marketRange: {
          min: Math.round(product.price * 0.8),
          max: Math.round(product.price * 1.4),
        },
        competitorAverage: Math.round(product.price * 1.05),
      },
      targetAudience: {
        primary: "Cultural Enthusiasts & Premium Buyers",
        demographics: ["Age 25-55", "Urban professionals", "Cultural connoisseurs", "Gift buyers"],
        interests: ["Traditional crafts", "Cultural heritage", "Authentic products", "Sustainable shopping"],
      },
      captions: [
        {
          platform: "Instagram",
          content: `✨ Discover the magic of traditional craftsmanship with our ${product.name.toLowerCase()}! Each piece tells a story of heritage and artistry. #HandmadeWithLove #TraditionalCraft #AuthenticIndia`,
          confidenceScore: 94,
        },
        {
          platform: "Facebook",
          content: `Experience the beauty of authentic Indian craftsmanship with our ${product.name.toLowerCase()}. Handcrafted by skilled artisans using traditional techniques passed down through generations.`,
          confidenceScore: 91,
        },
        {
          platform: "Twitter",
          content: `Celebrating traditional Indian artistry! Our ${product.name.toLowerCase()} showcases the incredible skill of master craftspeople. #IndianCrafts #Handmade #CulturalHeritage`,
          confidenceScore: 87,
        },
      ],
    }

    onUpdate(product.id, aiContent)
    setIsGenerating(false)
  }

  const copyToClipboard = async (text: string, itemId: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedItems((prev) => new Set([...prev, itemId]))
      setTimeout(() => {
        setCopiedItems((prev) => {
          const newSet = new Set(prev)
          newSet.delete(itemId)
          return newSet
        })
      }, 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
          <Sparkles className="h-4 w-4 mr-1" />
          AI Assistant
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Sparkles className="mr-2 h-5 w-5 text-[#4A90E2]" />
            AI Story & Marketing Assistant
          </DialogTitle>
          <DialogDescription>
            Generate compelling stories, pricing insights, and marketing content for {product.name}
          </DialogDescription>
        </DialogHeader>

        {!product.aiContent && !isGenerating && (
          <div className="text-center py-8">
            <Sparkles className="mx-auto h-12 w-12 text-[#4A90E2] mb-4" />
            <h3 className="text-lg font-semibold mb-2">Generate AI-Powered Content</h3>
            <p className="text-gray-600 mb-6">
              Get multiple story variations, pricing analysis, target audience insights, and social media captions
            </p>
            <Button onClick={generateAIContent} className="bg-[#4A90E2] hover:bg-[#357ABD]">
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Content
            </Button>
          </div>
        )}

        {isGenerating && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4A90E2] mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">Generating AI Content...</h3>
            <p className="text-gray-600">Creating stories, analyzing pricing, and generating marketing content</p>
          </div>
        )}

        {product.aiContent && (
          <div className="space-y-6">
            {/* Story Variations */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Sparkles className="mr-2 h-5 w-5" />
                Story Variations
              </h3>
              <div className="grid gap-4">
                {product.aiContent.stories.map((story, index) => (
                  <Card
                    key={story.id}
                    className={`cursor-pointer transition-all ${selectedStory === story.id ? "ring-2 ring-[#4A90E2]" : ""}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium text-[#4A90E2]">{story.title}</h4>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className="text-xs">
                            {story.confidenceScore}% confidence
                          </Badge>
                          <Button variant="ghost" size="sm" onClick={() => copyToClipboard(story.content, story.id)}>
                            {copiedItems.has(story.id) ? (
                              <Check className="h-4 w-4 text-green-500" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">{story.content}</p>
                      <Progress value={story.confidenceScore} className="mt-2 h-1" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Separator />

            {/* Suggested Tags */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Tag className="mr-2 h-5 w-5" />
                Suggested Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.aiContent.suggestedTags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="cursor-pointer hover:bg-[#4A90E2] hover:text-white">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            {/* Pricing Analysis */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <DollarSign className="mr-2 h-5 w-5" />
                Pricing Analysis
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <p className="text-sm text-gray-600">Current Price</p>
                    <p className="text-2xl font-bold">₹{product.price.toLocaleString()}</p>
                  </CardContent>
                </Card>
                <Card className="ring-2 ring-green-500">
                  <CardContent className="p-4 text-center">
                    <p className="text-sm text-gray-600">Recommended</p>
                    <p className="text-2xl font-bold text-green-600">
                      ₹{product.aiContent.pricingAnalysis.recommendedPrice.toLocaleString()}
                    </p>
                    <p className="text-xs text-green-600">
                      +
                      {Math.round(
                        ((product.aiContent.pricingAnalysis.recommendedPrice - product.price) / product.price) * 100,
                      )}
                      %
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <p className="text-sm text-gray-600">Market Range</p>
                    <p className="text-lg font-semibold">
                      ₹{product.aiContent.pricingAnalysis.marketRange.min.toLocaleString()} - ₹
                      {product.aiContent.pricingAnalysis.marketRange.max.toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <Separator />

            {/* Target Audience */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Users className="mr-2 h-5 w-5" />
                Target Audience
              </h3>
              <Card>
                <CardContent className="p-4">
                  <h4 className="font-medium text-[#4A90E2] mb-2">{product.aiContent.targetAudience.primary}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Demographics:</p>
                      <div className="space-y-1">
                        {product.aiContent.targetAudience.demographics.map((demo, index) => (
                          <Badge key={index} variant="outline" className="mr-2 mb-1">
                            {demo}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Interests:</p>
                      <div className="space-y-1">
                        {product.aiContent.targetAudience.interests.map((interest, index) => (
                          <Badge key={index} variant="outline" className="mr-2 mb-1">
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Separator />

            {/* Social Media Captions */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Target className="mr-2 h-5 w-5" />
                Social Media Captions
              </h3>
              <div className="space-y-4">
                {product.aiContent.captions.map((caption, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant="outline" className="bg-[#4A90E2] text-white">
                          {caption.platform}
                        </Badge>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className="text-xs">
                            {caption.confidenceScore}% confidence
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(caption.content, `caption-${index}`)}
                          >
                            {copiedItems.has(`caption-${index}`) ? (
                              <Check className="h-4 w-4 text-green-500" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">{caption.content}</p>
                      <Progress value={caption.confidenceScore} className="mt-2 h-1" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

interface AIBannerGeneratorProps {
  product: Product
  onUpdate: (productId: string, aiBanners: Product["aiBanners"]) => void
}

function AIBannerGenerator({ product, onUpdate }: AIBannerGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedBanner, setSelectedBanner] = useState<string | null>(null)
  const [copiedItems, setCopiedItems] = useState<Set<string>>(new Set())

  const generateAIBanners = async () => {
    setIsGenerating(true)

    // Simulate AI generation delay
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Mock AI-generated banner content
    const aiBanners: Product["aiBanners"] = {
      banners: [
        {
          id: "banner-1",
          title: "Heritage Collection Banner",
          imageUrl: `/placeholder.svg?height=400&width=800&query=elegant ${product.name.toLowerCase()} with traditional Indian patterns and gold accents on rich burgundy background`,
          marketingScript: `🌟 Discover the timeless beauty of our ${product.name}! 

✨ Handcrafted by master artisans using traditional techniques passed down through generations
🎨 Each piece tells a unique story of Indian cultural heritage
💎 Premium quality materials and authentic craftsmanship
🏆 Perfect for special occasions and gifting

Experience the magic of traditional Indian artistry. Shop now and own a piece of history!

#HandmadeInIndia #TraditionalCrafts #CulturalHeritage #AuthenticArt`,
          tags: ["heritage", "traditional", "handmade", "authentic", "premium", "cultural", "artisan", "indian-craft"],
          style: "Heritage & Traditional",
          confidenceScore: 94,
        },
        {
          id: "banner-2",
          title: "Modern Luxury Banner",
          imageUrl: `/placeholder.svg?height=400&width=800&query=modern minimalist ${product.name.toLowerCase()} on clean white background with subtle shadows and elegant typography`,
          marketingScript: `Elevate your style with our exquisite ${product.name} ✨

🔥 Limited Edition Collection
⚡ Crafted with precision and passion
🎯 Perfect blend of tradition and modernity
💫 Exclusive designs you won't find anywhere else

Transform your space with authentic Indian artistry. 
Order now - only a few pieces left!

#LuxuryCrafts #ModernTraditional #ExclusiveDesign #LimitedEdition`,
          tags: ["luxury", "modern", "exclusive", "limited-edition", "premium", "contemporary", "designer", "unique"],
          style: "Modern Luxury",
          confidenceScore: 91,
        },
        {
          id: "banner-3",
          title: "Festival Special Banner",
          imageUrl: `/placeholder.svg?height=400&width=800&query=festive ${product.name.toLowerCase()} with colorful Indian festival decorations, diyas, and celebration elements`,
          marketingScript: `🎉 Festival Special: Celebrate with Authentic ${product.name}! 🎉

🪔 Perfect for Diwali, weddings, and special celebrations
🎨 Handcrafted with love by skilled Indian artisans
✨ Bring prosperity and beauty to your home
🎁 Ideal gift for loved ones

Make this festival season extra special with our traditional collection!
Use code FESTIVAL20 for 20% off!

#FestivalSpecial #Diwali #Celebration #TraditionalGifts #HandmadeWithLove`,
          tags: ["festival", "diwali", "celebration", "gift", "traditional", "special-offer", "handmade", "prosperity"],
          style: "Festival & Celebration",
          confidenceScore: 88,
        },
      ],
    }

    onUpdate(product.id, aiBanners)
    setIsGenerating(false)
  }

  const copyToClipboard = async (text: string, itemId: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedItems((prev) => new Set([...prev, itemId]))
      setTimeout(() => {
        setCopiedItems((prev) => {
          const newSet = new Set(prev)
          newSet.delete(itemId)
          return newSet
        })
      }, 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  const downloadBanner = (banner: any) => {
    // In a real implementation, this would download the generated banner
    console.log("Downloading banner:", banner.title)
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
          <ImageIcon className="h-4 w-4 mr-1" />
          AI Banner
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[95vw] max-w-none max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <ImageIcon className="mr-2 h-5 w-5 text-[#4A90E2]" />
            AI Marketing Banner Generator
          </DialogTitle>
          <DialogDescription>
            Generate professional marketing banners with scripts and tags for {product.name}
          </DialogDescription>
        </DialogHeader>

        {!product.aiBanners && !isGenerating && (
          <div className="text-center py-8">
            <ImageIcon className="mx-auto h-12 w-12 text-[#4A90E2] mb-4" />
            <h3 className="text-lg font-semibold mb-2">Generate AI Marketing Banners</h3>
            <p className="text-gray-600 mb-6">
              Create professional banners with marketing scripts, tags, and multiple design variations
            </p>
            <Button onClick={generateAIBanners} className="bg-[#4A90E2] hover:bg-[#357ABD]">
              <ImageIcon className="mr-2 h-4 w-4" />
              Generate Banners
            </Button>
          </div>
        )}

        {isGenerating && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4A90E2] mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">Creating Marketing Banners...</h3>
            <p className="text-gray-600">Generating images, scripts, and marketing content</p>
          </div>
        )}

        {product.aiBanners && (
          <div className="space-y-6">
            <div className="grid gap-8">
              {product.aiBanners.banners.map((banner, index) => (
                <Card key={banner.id} className="overflow-hidden">
                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                    <div className="xl:col-span-2 relative">
                      <img
                        src={banner.imageUrl || "/placeholder.svg"}
                        alt={banner.title}
                        className="w-full h-80 xl:h-96 object-cover rounded-lg"
                      />
                      <div className="absolute top-4 right-4 flex gap-2">
                        <Badge variant="outline" className="bg-white/90 text-sm font-medium">
                          {banner.confidenceScore}% confidence
                        </Badge>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => downloadBanner(banner)}
                          className="bg-white/90 hover:bg-white"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <Badge className="bg-[#4A90E2] text-white text-sm px-3 py-1">{banner.style}</Badge>
                      </div>
                    </div>

                    <div className="xl:col-span-1 p-6 space-y-6">
                      <div className="flex justify-between items-start">
                        <h3 className="text-xl font-semibold text-[#4A90E2]">{banner.title}</h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(banner.marketingScript, `script-${banner.id}`)}
                        >
                          {copiedItems.has(`script-${banner.id}`) ? (
                            <Check className="h-4 w-4 text-green-500" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>

                      {/* Marketing Script */}
                      <div>
                        <Label className="text-sm font-medium text-gray-700 mb-3 block">Marketing Script:</Label>
                        <div className="bg-gray-50 p-4 rounded-lg max-h-48 overflow-y-auto">
                          <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">
                            {banner.marketingScript}
                          </pre>
                        </div>
                      </div>

                      {/* Tags */}
                      <div>
                        <Label className="text-sm font-medium text-gray-700 mb-3 block">Suggested Tags:</Label>
                        <div className="flex flex-wrap gap-2">
                          {banner.tags.map((tag, tagIndex) => (
                            <Badge
                              key={tagIndex}
                              variant="secondary"
                              className="cursor-pointer hover:bg-[#4A90E2] hover:text-white text-sm px-3 py-1"
                              onClick={() => copyToClipboard(`#${tag}`, `tag-${banner.id}-${tagIndex}`)}
                            >
                              #{tag}
                              {copiedItems.has(`tag-${banner.id}-${tagIndex}`) && (
                                <Check className="h-3 w-3 ml-1 text-green-500" />
                              )}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Confidence Score */}
                      <div>
                        <Label className="text-sm font-medium text-gray-700 mb-3 block">AI Confidence:</Label>
                        <Progress value={banner.confidenceScore} className="h-3" />
                        <p className="text-sm text-gray-500 mt-2">{banner.confidenceScore}% match for your product</p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col gap-3 pt-4">
                        <Button
                          variant="outline"
                          onClick={() => copyToClipboard(banner.marketingScript, `full-${banner.id}`)}
                          className="w-full"
                        >
                          {copiedItems.has(`full-${banner.id}`) ? (
                            <>
                              <Check className="h-4 w-4 mr-2 text-green-500" />
                              Copied Script
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4 mr-2" />
                              Copy Full Script
                            </>
                          )}
                        </Button>
                        <Button
                          onClick={() => downloadBanner(banner)}
                          className="bg-[#4A90E2] hover:bg-[#357ABD] w-full"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download Banner
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Separator />

            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <h4 className="font-medium text-blue-900 mb-4 flex items-center text-lg">
                  <Palette className="h-5 w-5 mr-2" />
                  Marketing Tips & Best Practices
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ul className="text-sm text-blue-800 space-y-2">
                    <li>• Use different banner styles for various marketing campaigns</li>
                    <li>• Copy the marketing scripts for social media posts</li>
                    <li>• Apply suggested tags to improve product discoverability</li>
                  </ul>
                  <ul className="text-sm text-blue-800 space-y-2">
                    <li>• Download banners for use on your website or social platforms</li>
                    <li>• Higher confidence scores indicate better AI-generated content match</li>
                    <li>• Test different banner styles to see what resonates with your audience</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default function ArtisanDashboard() {
  const { user } = useAuth()
  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      name: "Handwoven Silk Saree",
      description: "Traditional Banarasi silk saree with intricate gold thread work",
      price: 15000,
      category: "Textiles",
      images: ["/elegant-silk-saree.png"],
      status: "active",
      views: 245,
      likes: 18,
      aiStory: "This exquisite Banarasi silk saree tells the story of generations of master weavers from Varanasi...",
    },
    {
      id: "2",
      name: "Brass Diya Set",
      description: "Set of 5 traditional brass oil lamps for festivals",
      price: 2500,
      category: "Home Decor",
      images: ["/brass-diya.jpg"],
      status: "active",
      views: 89,
      likes: 12,
    },
  ])

  const [isAddProductOpen, setIsAddProductOpen] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    images: [""],
  })

  const handleAddProduct = () => {
    const product: Product = {
      id: Date.now().toString(),
      name: newProduct.name,
      description: newProduct.description,
      price: Number.parseFloat(newProduct.price),
      category: newProduct.category,
      images: newProduct.images.filter((img) => img.trim() !== ""),
      status: "draft",
      views: 0,
      likes: 0,
    }

    setProducts([...products, product])
    setNewProduct({ name: "", description: "", price: "", category: "", images: [""] })
    setIsAddProductOpen(false)
  }

  const generateAIStory = (productId: string) => {
    const product = products.find((p) => p.id === productId)
    if (!product) return

    // Mock AI story generation
    const stories = [
      `This beautiful ${product.name.toLowerCase()} carries the legacy of traditional Indian craftsmanship. Each piece is meticulously crafted using techniques passed down through generations, representing the rich cultural heritage of our artisans.`,
      `Born from the skilled hands of master craftspeople, this ${product.name.toLowerCase()} embodies centuries of artistic tradition. The intricate details and authentic materials reflect the dedication and passion of Indian artisans.`,
      `Every thread, every curve, every detail of this ${product.name.toLowerCase()} tells a story of cultural pride and artistic excellence. Created using time-honored methods, it represents the finest of Indian craftsmanship.`,
    ]

    const randomStory = stories[Math.floor(Math.random() * stories.length)]

    setProducts(products.map((p) => (p.id === productId ? { ...p, aiStory: randomStory } : p)))
  }

  const stats = {
    totalProducts: products.length,
    activeProducts: products.filter((p) => p.status === "active").length,
    totalViews: products.reduce((sum, p) => sum + p.views, 0),
    totalLikes: products.reduce((sum, p) => sum + p.likes, 0),
  }

  const handleAIContentUpdate = (productId: string, aiContent: Product["aiContent"]) => {
    setProducts(products.map((p) => (p.id === productId ? { ...p, aiContent } : p)))
  }

  const handleAIBannerUpdate = (productId: string, aiBanners: Product["aiBanners"]) => {
    setProducts(products.map((p) => (p.id === productId ? { ...p, aiBanners } : p)))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
          <p className="text-gray-600 mt-2">Manage your products and grow your artisan business</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalProducts}</div>
              <p className="text-xs text-muted-foreground">{stats.activeProducts} active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Views</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalViews}</div>
              <p className="text-xs text-muted-foreground">Across all products</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Likes</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalLikes}</div>
              <p className="text-xs text-muted-foreground">Customer appreciation</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Growth</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+12%</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList>
            <TabsTrigger value="products">My Products</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="ai-tools">AI Tools</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">My Products</h2>
              <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-[#4A90E2] hover:bg-[#357ABD]">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Product
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Add New Product</DialogTitle>
                    <DialogDescription>Create a new product listing for your marketplace</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Product Name</Label>
                      <Input
                        id="name"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        placeholder="Enter product name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={newProduct.description}
                        onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                        placeholder="Describe your product"
                        rows={3}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="price">Price (₹)</Label>
                        <Input
                          id="price"
                          type="number"
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                          placeholder="0"
                        />
                      </div>
                      <div>
                        <Label htmlFor="category">Category</Label>
                        <Select
                          value={newProduct.category}
                          onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Textiles">Textiles</SelectItem>
                            <SelectItem value="Jewelry">Jewelry</SelectItem>
                            <SelectItem value="Home Decor">Home Decor</SelectItem>
                            <SelectItem value="Pottery">Pottery</SelectItem>
                            <SelectItem value="Woodwork">Woodwork</SelectItem>
                            <SelectItem value="Metalwork">Metalwork</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="image">Product Image URL</Label>
                      <Input
                        id="image"
                        value={newProduct.images[0]}
                        onChange={(e) => setNewProduct({ ...newProduct, images: [e.target.value] })}
                        placeholder="Enter image URL"
                      />
                    </div>
                    <Button onClick={handleAddProduct} className="w-full bg-[#4A90E2] hover:bg-[#357ABD]">
                      Add Product
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="overflow-hidden">
                  <div className="aspect-square relative">
                    <img
                      src={product.images[0] || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <Badge
                      className={`absolute top-2 right-2 ${
                        product.status === "active" ? "bg-green-500" : "bg-gray-500"
                      }`}
                    >
                      {product.status}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xl font-bold text-[#4A90E2]">₹{product.price.toLocaleString()}</span>
                      <Badge variant="outline">{product.category}</Badge>
                    </div>
                    <div className="flex justify-between items-center text-sm text-gray-500 mb-3">
                      <span className="flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        {product.views}
                      </span>
                      <span className="flex items-center">
                        <Star className="h-4 w-4 mr-1" />
                        {product.likes}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <AIStoryGenerator product={product} onUpdate={handleAIContentUpdate} />
                      <AIBannerGenerator product={product} onUpdate={handleAIBannerUpdate} />
                    </div>
                    {product.aiStory && (
                      <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm text-gray-700">{product.aiStory}</p>
                      </div>
                    )}
                    {product.aiContent && (
                      <div className="mt-3 p-2 bg-green-50 rounded-lg border border-green-200">
                        <p className="text-xs text-green-700 flex items-center">
                          <Sparkles className="h-3 w-3 mr-1" />
                          AI content generated - {product.aiContent.stories.length} stories, pricing analysis & more
                        </p>
                      </div>
                    )}
                    {product.aiBanners && (
                      <div className="mt-3 p-2 bg-purple-50 rounded-lg border border-purple-200">
                        <p className="text-xs text-purple-700 flex items-center">
                          <ImageIcon className="h-3 w-3 mr-1" />
                          AI banners generated - {product.aiBanners.banners.length} marketing banners with scripts &
                          tags
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Product Performance</CardTitle>
                <CardDescription>Track how your products are performing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {products.map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <img
                          src={product.images[0] || "/placeholder.svg"}
                          alt={product.name}
                          className="w-12 h-12 rounded object-cover"
                        />
                        <div>
                          <h4 className="font-medium">{product.name}</h4>
                          <p className="text-sm text-gray-500">{product.category}</p>
                        </div>
                      </div>
                      <div className="flex space-x-6 text-sm">
                        <div className="text-center">
                          <p className="font-medium">{product.views}</p>
                          <p className="text-gray-500">Views</p>
                        </div>
                        <div className="text-center">
                          <p className="font-medium">{product.likes}</p>
                          <p className="text-gray-500">Likes</p>
                        </div>
                        <div className="text-center">
                          <p className="font-medium">₹{product.price.toLocaleString()}</p>
                          <p className="text-gray-500">Price</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai-tools" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Sparkles className="mr-2 h-5 w-5 text-[#4A90E2]" />
                    AI Storytelling
                  </CardTitle>
                  <CardDescription>Generate compelling stories for your products using AI</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Our AI helps create authentic stories that connect your products with customers, highlighting the
                    cultural significance and craftsmanship behind each piece.
                  </p>
                  <Button className="w-full bg-[#4A90E2] hover:bg-[#357ABD]">Generate Stories for All Products</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="mr-2 h-5 w-5 text-[#F59E0B]" />
                    Pricing Assistant
                  </CardTitle>
                  <CardDescription>Get AI-powered pricing recommendations</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Analyze market trends and competitor pricing to optimize your product prices for maximum sales and
                    fair compensation.
                  </p>
                  <Button variant="outline" className="w-full bg-transparent">
                    Analyze My Pricing
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <ImageIcon className="mr-2 h-5 w-5 text-[#4A90E2]" />
                    AI Banner Generator
                  </CardTitle>
                  <CardDescription>Generate professional marketing banners with scripts and tags</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Our AI helps create visually appealing banners that connect your products with customers,
                    highlighting the cultural significance and craftsmanship behind each piece.
                  </p>
                  <Button className="w-full bg-[#4A90E2] hover:bg-[#357ABD]">Generate Banners for All Products</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
