"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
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
import { Search, Heart, ShoppingCart, Star, MapPin, MessageCircle } from "lucide-react"

interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  images: string[]
  artisan: {
    name: string
    location: string
    rating: number
  }
  rating: number
  reviews: number
  liked: boolean
  aiStory?: string
}

export default function ConsumerDashboard() {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [priceRange, setPriceRange] = useState("all")
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      name: "Handwoven Silk Saree",
      description: "Traditional Banarasi silk saree with intricate gold thread work",
      price: 15000,
      category: "Textiles",
      images: ["/elegant-silk-saree.png"],
      artisan: {
        name: "Priya Sharma",
        location: "Varanasi, UP",
        rating: 4.8,
      },
      rating: 4.9,
      reviews: 24,
      liked: false,
      aiStory: "This exquisite Banarasi silk saree tells the story of generations of master weavers from Varanasi...",
    },
    {
      id: "2",
      name: "Brass Diya Set",
      description: "Set of 5 traditional brass oil lamps for festivals",
      price: 2500,
      category: "Home Decor",
      images: ["/brass-diya.jpg"],
      artisan: {
        name: "Rajesh Kumar",
        location: "Moradabad, UP",
        rating: 4.6,
      },
      rating: 4.7,
      reviews: 18,
      liked: true,
    },
    {
      id: "3",
      name: "Wooden Elephant Sculpture",
      description: "Hand-carved wooden elephant with intricate details",
      price: 3500,
      category: "Woodwork",
      images: ["/wooden-elephant.jpg"],
      artisan: {
        name: "Arjun Patel",
        location: "Channapatna, Karnataka",
        rating: 4.9,
      },
      rating: 4.8,
      reviews: 31,
      liked: false,
    },
    {
      id: "4",
      name: "Silver Jhumka Earrings",
      description: "Traditional silver earrings with pearl drops",
      price: 4500,
      category: "Jewelry",
      images: ["/silver-jhumka.jpg"],
      artisan: {
        name: "Meera Devi",
        location: "Jaipur, Rajasthan",
        rating: 4.7,
      },
      rating: 4.6,
      reviews: 15,
      liked: false,
    },
    {
      id: "5",
      name: "Blue Pottery Vase",
      description: "Traditional Jaipur blue pottery decorative vase",
      price: 1800,
      category: "Pottery",
      images: ["/blue-pottery-vase.jpg"],
      artisan: {
        name: "Suresh Sharma",
        location: "Jaipur, Rajasthan",
        rating: 4.5,
      },
      rating: 4.4,
      reviews: 22,
      liked: true,
    },
    {
      id: "6",
      name: "Pashmina Shawl",
      description: "Pure cashmere pashmina shawl from Kashmir",
      price: 8500,
      category: "Textiles",
      images: ["/pashmina-shawl.jpg"],
      artisan: {
        name: "Abdul Rahman",
        location: "Srinagar, Kashmir",
        rating: 4.9,
      },
      rating: 4.9,
      reviews: 28,
      liked: false,
    },
  ])

  const toggleLike = (productId: string) => {
    setProducts(products.map((p) => (p.id === productId ? { ...p, liked: !p.liked } : p)))
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.artisan.name.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory

    const matchesPrice =
      priceRange === "all" ||
      (priceRange === "under-5000" && product.price < 5000) ||
      (priceRange === "5000-10000" && product.price >= 5000 && product.price <= 10000) ||
      (priceRange === "above-10000" && product.price > 10000)

    return matchesSearch && matchesCategory && matchesPrice
  })

  const categories = ["all", "Textiles", "Jewelry", "Home Decor", "Pottery", "Woodwork", "Metalwork"]
  const likedProducts = products.filter((p) => p.liked)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Discover Authentic Artisan Products</h1>
          <p className="text-gray-600 mt-2">Support local artisans and find unique handcrafted treasures</p>
        </div>

        <Tabs defaultValue="marketplace" className="space-y-6">
          <TabsList>
            <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
            <TabsTrigger value="favorites">My Favorites ({likedProducts.length})</TabsTrigger>
            <TabsTrigger value="orders">My Orders</TabsTrigger>
          </TabsList>

          <TabsContent value="marketplace" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="Search products, artisans, or locations..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category === "all" ? "All Categories" : category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select value={priceRange} onValueChange={setPriceRange}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Price Range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Prices</SelectItem>
                        <SelectItem value="under-5000">Under ₹5,000</SelectItem>
                        <SelectItem value="5000-10000">₹5,000 - ₹10,000</SelectItem>
                        <SelectItem value="above-10000">Above ₹10,000</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-square relative">
                    <img
                      src={product.images[0] || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`absolute top-2 right-2 h-8 w-8 rounded-full ${
                        product.liked ? "text-red-500" : "text-gray-400"
                      }`}
                      onClick={() => toggleLike(product.id)}
                    >
                      <Heart className={`h-4 w-4 ${product.liked ? "fill-current" : ""}`} />
                    </Button>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg">{product.name}</h3>
                      <Badge variant="outline">{product.category}</Badge>
                    </div>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>

                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{product.artisan.name}</span>
                      <span className="text-sm text-gray-400">•</span>
                      <span className="text-sm text-gray-600">{product.artisan.location}</span>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium ml-1">{product.rating}</span>
                      </div>
                      <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                    </div>

                    <div className="flex justify-between items-center mb-4">
                      <span className="text-2xl font-bold text-[#4A90E2]">₹{product.price.toLocaleString()}</span>
                    </div>

                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            className="flex-1 bg-transparent"
                            onClick={() => setSelectedProduct(product)}
                          >
                            View Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          {selectedProduct && (
                            <>
                              <DialogHeader>
                                <DialogTitle>{selectedProduct.name}</DialogTitle>
                                <DialogDescription>by {selectedProduct.artisan.name}</DialogDescription>
                              </DialogHeader>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                  <img
                                    src={selectedProduct.images[0] || "/placeholder.svg"}
                                    alt={selectedProduct.name}
                                    className="w-full aspect-square object-cover rounded-lg"
                                  />
                                </div>
                                <div className="space-y-4">
                                  <div>
                                    <h3 className="font-semibold mb-2">Description</h3>
                                    <p className="text-gray-600">{selectedProduct.description}</p>
                                  </div>

                                  {selectedProduct.aiStory && (
                                    <div>
                                      <h3 className="font-semibold mb-2">Story Behind the Craft</h3>
                                      <p className="text-gray-600 bg-blue-50 p-3 rounded-lg">
                                        {selectedProduct.aiStory}
                                      </p>
                                    </div>
                                  )}

                                  <div>
                                    <h3 className="font-semibold mb-2">Artisan Details</h3>
                                    <div className="space-y-2">
                                      <p className="text-gray-600">Name: {selectedProduct.artisan.name}</p>
                                      <p className="text-gray-600">Location: {selectedProduct.artisan.location}</p>
                                      <div className="flex items-center">
                                        <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                                        <span>{selectedProduct.artisan.rating} artisan rating</span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="pt-4 border-t">
                                    <div className="flex items-center justify-between mb-4">
                                      <span className="text-3xl font-bold text-[#4A90E2]">
                                        ₹{selectedProduct.price.toLocaleString()}
                                      </span>
                                      <div className="flex items-center">
                                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                        <span className="ml-1">
                                          {selectedProduct.rating} ({selectedProduct.reviews} reviews)
                                        </span>
                                      </div>
                                    </div>
                                    <div className="flex gap-2">
                                      <Button className="flex-1 bg-[#4A90E2] hover:bg-[#357ABD]">
                                        <ShoppingCart className="mr-2 h-4 w-4" />
                                        Add to Cart
                                      </Button>
                                      <Button variant="outline" className="flex-1 bg-transparent">
                                        <MessageCircle className="mr-2 h-4 w-4" />
                                        Contact Artisan
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </>
                          )}
                        </DialogContent>
                      </Dialog>
                      <Button className="bg-[#4A90E2] hover:bg-[#357ABD]">
                        <ShoppingCart className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <Card>
                <CardContent className="p-12 text-center">
                  <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                  <p className="text-gray-400 mt-2">Try adjusting your search or filters.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="favorites" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {likedProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden">
                  <div className="aspect-square relative">
                    <img
                      src={product.images[0] || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 right-2 h-8 w-8 rounded-full text-red-500"
                      onClick={() => toggleLike(product.id)}
                    >
                      <Heart className="h-4 w-4 fill-current" />
                    </Button>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-3">
                      {product.artisan.name} • {product.artisan.location}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-[#4A90E2]">₹{product.price.toLocaleString()}</span>
                      <Button size="sm" className="bg-[#4A90E2] hover:bg-[#357ABD]">
                        <ShoppingCart className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {likedProducts.length === 0 && (
              <Card>
                <CardContent className="p-12 text-center">
                  <Heart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">No favorites yet</p>
                  <p className="text-gray-400 mt-2">Start exploring and save products you love!</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardContent className="p-12 text-center">
                <ShoppingCart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No orders yet</p>
                <p className="text-gray-400 mt-2">
                  Your order history will appear here once you make your first purchase.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
