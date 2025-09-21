"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Users,
  ShoppingBag,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Plus,
  DollarSign,
  Star,
} from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  role: "artisan" | "consumer" | "admin"
  status: "active" | "suspended" | "pending"
  joinDate: string
  lastActive: string
  totalOrders?: number
  totalRevenue?: number
}

interface Product {
  id: string
  name: string
  artisan: string
  category: string
  price: number
  status: "approved" | "pending" | "rejected"
  views: number
  orders: number
  rating: number
  reportCount: number
}

interface PlatformConfig {
  commissionRate: number
  minProductPrice: number
  maxProductPrice: number
  autoApproveProducts: boolean
  requireArtisanVerification: boolean
  enableAIStoryGeneration: boolean
  maintenanceMode: boolean
}

export default function AdminDashboard() {
  const { user } = useAuth()
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const [users, setUsers] = useState<User[]>([
    {
      id: "1",
      name: "Priya Sharma",
      email: "priya@example.com",
      role: "artisan",
      status: "active",
      joinDate: "2024-01-15",
      lastActive: "2024-01-20",
      totalOrders: 45,
      totalRevenue: 125000,
    },
    {
      id: "2",
      name: "Rajesh Kumar",
      email: "rajesh@example.com",
      role: "artisan",
      status: "pending",
      joinDate: "2024-01-18",
      lastActive: "2024-01-19",
      totalOrders: 0,
      totalRevenue: 0,
    },
    {
      id: "3",
      name: "Amit Patel",
      email: "amit@example.com",
      role: "consumer",
      status: "active",
      joinDate: "2024-01-10",
      lastActive: "2024-01-20",
      totalOrders: 12,
    },
    {
      id: "4",
      name: "Sarah Johnson",
      email: "sarah@example.com",
      role: "consumer",
      status: "active",
      joinDate: "2024-01-12",
      lastActive: "2024-01-19",
      totalOrders: 8,
    },
  ])

  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      name: "Handwoven Silk Saree",
      artisan: "Priya Sharma",
      category: "Textiles",
      price: 15000,
      status: "approved",
      views: 245,
      orders: 12,
      rating: 4.9,
      reportCount: 0,
    },
    {
      id: "2",
      name: "Brass Diya Set",
      artisan: "Rajesh Kumar",
      category: "Home Decor",
      price: 2500,
      status: "pending",
      views: 89,
      orders: 0,
      rating: 0,
      reportCount: 0,
    },
    {
      id: "3",
      name: "Silver Jewelry Set",
      artisan: "Meera Devi",
      category: "Jewelry",
      price: 8500,
      status: "approved",
      views: 156,
      orders: 8,
      rating: 4.7,
      reportCount: 1,
    },
  ])

  const [config, setConfig] = useState<PlatformConfig>({
    commissionRate: 10,
    minProductPrice: 100,
    maxProductPrice: 100000,
    autoApproveProducts: false,
    requireArtisanVerification: true,
    enableAIStoryGeneration: true,
    maintenanceMode: false,
  })

  const updateUserStatus = (userId: string, status: "active" | "suspended" | "pending") => {
    setUsers(users.map((u) => (u.id === userId ? { ...u, status } : u)))
  }

  const updateProductStatus = (productId: string, status: "approved" | "pending" | "rejected") => {
    setProducts(products.map((p) => (p.id === productId ? { ...p, status } : p)))
  }

  const updateConfig = (key: keyof PlatformConfig, value: any) => {
    setConfig({ ...config, [key]: value })
  }

  // Analytics data
  const analytics = {
    totalUsers: users.length,
    totalArtisans: users.filter((u) => u.role === "artisan").length,
    totalConsumers: users.filter((u) => u.role === "consumer").length,
    totalProducts: products.length,
    pendingProducts: products.filter((p) => p.status === "pending").length,
    totalRevenue: 450000,
    monthlyGrowth: 15.2,
    averageOrderValue: 3500,
    topCategories: [
      { name: "Textiles", count: 45, revenue: 180000 },
      { name: "Jewelry", count: 32, revenue: 125000 },
      { name: "Home Decor", count: 28, revenue: 95000 },
      { name: "Pottery", count: 22, revenue: 50000 },
    ],
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage platform operations and monitor performance</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics.totalUsers}</div>
                  <p className="text-xs text-muted-foreground">
                    {analytics.totalArtisans} artisans, {analytics.totalConsumers} consumers
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                  <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics.totalProducts}</div>
                  <p className="text-xs text-muted-foreground">{analytics.pendingProducts} pending approval</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{analytics.totalRevenue.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">+{analytics.monthlyGrowth}% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{analytics.averageOrderValue.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Across all categories</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity & Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="text-sm font-medium">Product approved</p>
                      <p className="text-xs text-gray-500">Handwoven Silk Saree by Priya Sharma</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="text-sm font-medium">New artisan registered</p>
                      <p className="text-xs text-gray-500">Rajesh Kumar from Moradabad</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-500" />
                    <div>
                      <p className="text-sm font-medium">Product reported</p>
                      <p className="text-xs text-gray-500">Silver Jewelry Set - 1 report</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>System Alerts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-500" />
                    <div>
                      <p className="text-sm font-medium">{analytics.pendingProducts} products pending approval</p>
                      <p className="text-xs text-gray-500">Review required</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="text-sm font-medium">System running normally</p>
                      <p className="text-xs text-gray-500">All services operational</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">User Management</h2>
              <Button className="bg-[#4A90E2] hover:bg-[#357ABD]">
                <Plus className="mr-2 h-4 w-4" />
                Add User
              </Button>
            </div>

            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          User
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Role
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Join Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Performance
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{user.name}</div>
                              <div className="text-sm text-gray-500">{user.email}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge
                              variant={
                                user.role === "admin"
                                  ? "destructive"
                                  : user.role === "artisan"
                                    ? "default"
                                    : "secondary"
                              }
                            >
                              {user.role}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge
                              variant={
                                user.status === "active"
                                  ? "default"
                                  : user.status === "suspended"
                                    ? "destructive"
                                    : "secondary"
                              }
                            >
                              {user.status}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(user.joinDate).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {user.role === "artisan" ? (
                              <div>
                                <div>{user.totalOrders} orders</div>
                                <div>₹{user.totalRevenue?.toLocaleString()}</div>
                              </div>
                            ) : (
                              <div>{user.totalOrders} orders</div>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="sm" onClick={() => setSelectedUser(user)}>
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                {selectedUser && (
                                  <>
                                    <DialogHeader>
                                      <DialogTitle>User Details</DialogTitle>
                                      <DialogDescription>{selectedUser.email}</DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4">
                                      <div>
                                        <Label>Status</Label>
                                        <Select
                                          value={selectedUser.status}
                                          onValueChange={(value: "active" | "suspended" | "pending") =>
                                            updateUserStatus(selectedUser.id, value)
                                          }
                                        >
                                          <SelectTrigger>
                                            <SelectValue />
                                          </SelectTrigger>
                                          <SelectContent>
                                            <SelectItem value="active">Active</SelectItem>
                                            <SelectItem value="suspended">Suspended</SelectItem>
                                            <SelectItem value="pending">Pending</SelectItem>
                                          </SelectContent>
                                        </Select>
                                      </div>
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <Label>Join Date</Label>
                                          <p className="text-sm text-gray-600">
                                            {new Date(selectedUser.joinDate).toLocaleDateString()}
                                          </p>
                                        </div>
                                        <div>
                                          <Label>Last Active</Label>
                                          <p className="text-sm text-gray-600">
                                            {new Date(selectedUser.lastActive).toLocaleDateString()}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </>
                                )}
                              </DialogContent>
                            </Dialog>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                updateUserStatus(user.id, user.status === "active" ? "suspended" : "active")
                              }
                            >
                              {user.status === "active" ? (
                                <XCircle className="h-4 w-4 text-red-500" />
                              ) : (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              )}
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Product Management</h2>
              <div className="flex gap-2">
                <Select defaultValue="all">
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Products</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Product
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Artisan
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Performance
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Reports
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {products.map((product) => (
                        <tr key={product.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{product.name}</div>
                              <div className="text-sm text-gray-500">
                                {product.category} • ₹{product.price.toLocaleString()}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.artisan}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge
                              variant={
                                product.status === "approved"
                                  ? "default"
                                  : product.status === "rejected"
                                    ? "destructive"
                                    : "secondary"
                              }
                            >
                              {product.status}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <div>
                              <div>{product.views} views</div>
                              <div>{product.orders} orders</div>
                              {product.rating > 0 && (
                                <div className="flex items-center">
                                  <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                                  {product.rating}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {product.reportCount > 0 ? (
                              <Badge variant="destructive">{product.reportCount} reports</Badge>
                            ) : (
                              <span className="text-sm text-gray-500">None</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateProductStatus(product.id, "approved")}
                              disabled={product.status === "approved"}
                            >
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateProductStatus(product.id, "rejected")}
                              disabled={product.status === "rejected"}
                            >
                              <XCircle className="h-4 w-4 text-red-500" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-xl font-semibold">Platform Analytics</h2>

            {/* Category Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Top Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.topCategories.map((category, index) => (
                    <div key={category.name} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-[#4A90E2] text-white rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium">{category.name}</p>
                          <p className="text-sm text-gray-500">{category.count} products</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">₹{category.revenue.toLocaleString()}</p>
                        <p className="text-sm text-gray-500">Revenue</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Growth Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Monthly Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">+{analytics.monthlyGrowth}%</div>
                  <p className="text-sm text-gray-500">Revenue increase</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">User Retention</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">78%</div>
                  <p className="text-sm text-gray-500">30-day retention</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Conversion Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-600">12.5%</div>
                  <p className="text-sm text-gray-500">Visitor to buyer</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <h2 className="text-xl font-semibold">Platform Configuration</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>General Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Maintenance Mode</Label>
                      <p className="text-sm text-gray-500">Temporarily disable public access</p>
                    </div>
                    <Switch
                      checked={config.maintenanceMode}
                      onCheckedChange={(checked) => updateConfig("maintenanceMode", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Auto-approve Products</Label>
                      <p className="text-sm text-gray-500">Skip manual product review</p>
                    </div>
                    <Switch
                      checked={config.autoApproveProducts}
                      onCheckedChange={(checked) => updateConfig("autoApproveProducts", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Require Artisan Verification</Label>
                      <p className="text-sm text-gray-500">Verify artisan identity before approval</p>
                    </div>
                    <Switch
                      checked={config.requireArtisanVerification}
                      onCheckedChange={(checked) => updateConfig("requireArtisanVerification", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Enable AI Story Generation</Label>
                      <p className="text-sm text-gray-500">Allow AI-generated product stories</p>
                    </div>
                    <Switch
                      checked={config.enableAIStoryGeneration}
                      onCheckedChange={(checked) => updateConfig("enableAIStoryGeneration", checked)}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Financial Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Commission Rate (%)</Label>
                    <Input
                      type="number"
                      value={config.commissionRate}
                      onChange={(e) => updateConfig("commissionRate", Number.parseFloat(e.target.value))}
                      min="0"
                      max="50"
                    />
                    <p className="text-sm text-gray-500 mt-1">Platform commission on each sale</p>
                  </div>

                  <div>
                    <Label>Minimum Product Price (₹)</Label>
                    <Input
                      type="number"
                      value={config.minProductPrice}
                      onChange={(e) => updateConfig("minProductPrice", Number.parseFloat(e.target.value))}
                      min="1"
                    />
                  </div>

                  <div>
                    <Label>Maximum Product Price (₹)</Label>
                    <Input
                      type="number"
                      value={config.maxProductPrice}
                      onChange={(e) => updateConfig("maxProductPrice", Number.parseFloat(e.target.value))}
                      min="1"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>System Notifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label>Admin Email Notifications</Label>
                    <Textarea placeholder="Enter email addresses separated by commas" className="mt-2" />
                  </div>
                  <Button className="bg-[#4A90E2] hover:bg-[#357ABD]">Save Configuration</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
