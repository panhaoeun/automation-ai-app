"use client"
import { useState } from "react"
import { BarChart3, TrendingUp, Eye, Heart, MessageCircle, Share, DollarSign, Flag, Trash2, Calendar, Facebook, Youtube } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Progress } from "./ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { ScrollArea } from "./ui/scroll-area"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

interface PostMetrics {
  id: string
  title: string
  platform: "facebook" | "youtube"
  publishDate: string
  views: number
  likes: number
  comments: number
  shares: number
  reach: number
  engagement: number
  revenue?: number
  copyrightFlags: number
  status: "active" | "removed" | "flagged"
}

interface AnalyticsData {
  date: string
  views: number
  likes: number
  followers: number
  revenue: number
}

export function AnalyticsMonitoring() {
  const [selectedPeriod, setSelectedPeriod] = useState("7d")
  const [selectedPlatform, setSelectedPlatform] = useState("all")
  
  const posts: PostMetrics[] = [
    {
      id: "1",
      title: "How to Build a React App with Voice Commands",
      platform: "youtube",
      publishDate: "2024-01-20",
      views: 15420,
      likes: 892,
      comments: 156,
      shares: 89,
      reach: 18500,
      engagement: 7.2,
      revenue: 124.50,
      copyrightFlags: 0,
      status: "active"
    },
    {
      id: "2",
      title: "Top 10 Social Media Automation Tools",
      platform: "facebook",
      publishDate: "2024-01-18",
      views: 8920,
      likes: 445,
      comments: 78,
      shares: 156,
      reach: 12400,
      engagement: 5.8,
      copyrightFlags: 1,
      status: "flagged"
    },
    {
      id: "3",
      title: "Voice Assistant Setup Tutorial",
      platform: "youtube",
      publishDate: "2024-01-15",
      views: 22340,
      likes: 1240,
      comments: 234,
      shares: 167,
      reach: 28900,
      engagement: 8.1,
      revenue: 186.75,
      copyrightFlags: 0,
      status: "active"
    }
  ]

  const analyticsData: AnalyticsData[] = [
    { date: "Jan 14", views: 12500, likes: 850, followers: 21180, revenue: 85.20 },
    { date: "Jan 15", views: 18200, likes: 1240, followers: 21195, revenue: 142.30 },
    { date: "Jan 16", views: 9800, likes: 620, followers: 21200, revenue: 67.50 },
    { date: "Jan 17", views: 14600, likes: 890, followers: 21210, revenue: 98.40 },
    { date: "Jan 18", views: 11300, likes: 445, followers: 21205, revenue: 72.15 },
    { date: "Jan 19", views: 16700, likes: 1120, followers: 21225, revenue: 134.80 },
    { date: "Jan 20", views: 19400, likes: 1350, followers: 21250, revenue: 167.90 }
  ]

  const monetizationStatus = {
    youtube: {
      enabled: true,
      totalRevenue: 1247.50,
      monthlyRevenue: 642.30,
      eligibleVideos: 45,
      totalVideos: 52
    },
    facebook: {
      enabled: false,
      totalRevenue: 0,
      monthlyRevenue: 0,
      eligibleVideos: 0,
      totalVideos: 28
    }
  }

  const handleDeletePost = (id: string) => {
    console.log("Deleting post:", id)
  }

  const handleRemoveCopyright = (id: string) => {
    console.log("Removing copyright flag for post:", id)
  }

  const getStatusBadge = (status: PostMetrics["status"]) => {
    switch (status) {
      case "active":
        return <Badge variant="default" className="bg-green-600">Active</Badge>
      case "removed":
        return <Badge variant="destructive">Removed</Badge>
      case "flagged":
        return <Badge variant="secondary" className="bg-yellow-600">Flagged</Badge>
    }
  }

  const getPlatformIcon = (platform: PostMetrics["platform"]) => {
    switch (platform) {
      case "facebook":
        return <Facebook className="h-4 w-4 text-blue-600" />
      case "youtube":
        return <Youtube className="h-4 w-4 text-red-600" />
    }
  }

  const totalStats = {
    totalViews: posts.reduce((sum, post) => sum + post.views, 0),
    totalLikes: posts.reduce((sum, post) => sum + post.likes, 0),
    totalComments: posts.reduce((sum, post) => sum + post.comments, 0),
    totalRevenue: monetizationStatus.youtube.totalRevenue + monetizationStatus.facebook.totalRevenue,
    avgEngagement: posts.reduce((sum, post) => sum + post.engagement, 0) / posts.length
  }

  return (
    <div className="p-6 space-y-6">
      {/* Analytics Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Analytics & Monitoring</h2>
          <p className="text-muted-foreground">Track your social media performance</p>
        </div>
        
        <div className="flex items-center gap-4">
          <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Platforms</SelectItem>
              <SelectItem value="facebook">Facebook</SelectItem>
              <SelectItem value="youtube">YouTube</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-5 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Eye className="h-4 w-4 text-blue-600" />
              Total Views
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStats.totalViews.toLocaleString()}</div>
            <p className="text-xs text-green-600">+12.5% this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Heart className="h-4 w-4 text-red-600" />
              Total Likes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStats.totalLikes.toLocaleString()}</div>
            <p className="text-xs text-green-600">+8.3% this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-green-600" />
              Comments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStats.totalComments.toLocaleString()}</div>
            <p className="text-xs text-green-600">+15.2% this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-purple-600" />
              Engagement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStats.avgEngagement.toFixed(1)}%</div>
            <p className="text-xs text-green-600">+2.1% this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-yellow-600" />
              Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalStats.totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-green-600">+23.4% this month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="posts">Post Performance</TabsTrigger>
          <TabsTrigger value="monetization">Monetization</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Charts */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Views & Engagement</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={analyticsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="views" stroke="#3b82f6" strokeWidth={2} />
                    <Line type="monotone" dataKey="likes" stroke="#ef4444" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Growth</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={analyticsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Follower Growth */}
          <Card>
            <CardHeader>
              <CardTitle>Follower Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={analyticsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="followers" stroke="#8b5cf6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="posts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Post Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-4">
                  {posts.map((post) => (
                    <div key={post.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {getPlatformIcon(post.platform)}
                            <h3 className="font-medium">{post.title}</h3>
                            {getStatusBadge(post.status)}
                            {post.copyrightFlags > 0 && (
                              <Badge variant="destructive" className="flex items-center gap-1">
                                <Flag className="h-3 w-3" />
                                {post.copyrightFlags} Flag{post.copyrightFlags > 1 ? 's' : ''}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">Published: {post.publishDate}</p>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {post.copyrightFlags > 0 && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleRemoveCopyright(post.id)}
                              className="text-yellow-600 hover:text-yellow-700"
                            >
                              <Flag className="h-4 w-4" />
                            </Button>
                          )}
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeletePost(post.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-6 gap-4 text-sm">
                        <div className="text-center">
                          <div className="font-medium">{post.views.toLocaleString()}</div>
                          <div className="text-muted-foreground">Views</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{post.likes.toLocaleString()}</div>
                          <div className="text-muted-foreground">Likes</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{post.comments}</div>
                          <div className="text-muted-foreground">Comments</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{post.shares}</div>
                          <div className="text-muted-foreground">Shares</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{post.engagement}%</div>
                          <div className="text-muted-foreground">Engagement</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">
                            {post.revenue ? `$${post.revenue.toFixed(2)}` : 'N/A'}
                          </div>
                          <div className="text-muted-foreground">Revenue</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monetization" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Youtube className="h-5 w-5 text-red-600" />
                  YouTube Monetization
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Status</span>
                  <Badge variant={monetizationStatus.youtube.enabled ? "default" : "secondary"}>
                    {monetizationStatus.youtube.enabled ? "Enabled" : "Disabled"}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Total Revenue</span>
                    <span className="font-medium">${monetizationStatus.youtube.totalRevenue}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Monthly Revenue</span>
                    <span className="font-medium">${monetizationStatus.youtube.monthlyRevenue}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Monetized Videos</span>
                    <span>{monetizationStatus.youtube.eligibleVideos}/{monetizationStatus.youtube.totalVideos}</span>
                  </div>
                  <Progress 
                    value={(monetizationStatus.youtube.eligibleVideos / monetizationStatus.youtube.totalVideos) * 100} 
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Facebook className="h-5 w-5 text-blue-600" />
                  Facebook Monetization
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Status</span>
                  <Badge variant={monetizationStatus.facebook.enabled ? "default" : "secondary"}>
                    {monetizationStatus.facebook.enabled ? "Enabled" : "Disabled"}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Total Revenue</span>
                    <span className="font-medium">${monetizationStatus.facebook.totalRevenue}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Monthly Revenue</span>
                    <span className="font-medium">${monetizationStatus.facebook.monthlyRevenue}</span>
                  </div>
                </div>
                
                {!monetizationStatus.facebook.enabled && (
                  <Button className="w-full">
                    Apply for Monetization
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}