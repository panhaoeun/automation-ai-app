"use client"
import { useState } from "react"
import { Calendar, Clock, Plus, Edit, Trash2, Play, Pause, Facebook, Youtube } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Textarea } from "./ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Switch } from "./ui/switch"
import { ScrollArea } from "./ui/scroll-area"

interface ScheduledPost {
  id: string
  title: string
  content: string
  platform: "facebook" | "youtube"
  account: string
  scheduledDate: string
  scheduledTime: string
  status: "pending" | "posted" | "failed" | "paused"
  timezone: string
  repeatSchedule?: "daily" | "weekly" | "monthly"
}

export function SchedulePanel() {
  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>([
    {
      id: "1",
      title: "Tech Tutorial Video",
      content: "New React tutorial coming tomorrow! Learn advanced hooks and state management.",
      platform: "youtube",
      account: "Tech Channel",
      scheduledDate: "2024-01-21",
      scheduledTime: "15:00",
      status: "pending",
      timezone: "UTC+7",
      repeatSchedule: "weekly"
    },
    {
      id: "2",
      title: "Product Launch Post",
      content: "Excited to announce our new VoicePost Pro features! 🚀",
      platform: "facebook",
      account: "Business Page",
      scheduledDate: "2024-01-21",
      scheduledTime: "09:00",
      status: "pending",
      timezone: "UTC+7"
    },
    {
      id: "3",
      title: "Weekly Tips",
      content: "Weekly social media automation tips for content creators",
      platform: "facebook",
      account: "My Facebook Page",
      scheduledDate: "2024-01-20",
      scheduledTime: "12:00",
      status: "posted",
      timezone: "UTC+7",
      repeatSchedule: "weekly"
    }
  ])

  const [isCreateScheduleOpen, setIsCreateScheduleOpen] = useState(false)
  const [newSchedule, setNewSchedule] = useState({
    title: "",
    content: "",
    platform: "",
    account: "",
    scheduledDate: "",
    scheduledTime: "",
    timezone: "UTC+7",
    repeatSchedule: ""
  })

  const [globalSettings, setGlobalSettings] = useState({
    autoPosting: true,
    timezone: "UTC+7",
    primaryLocation: "Phnom Penh, Cambodia",
    checkPrimaryLocation: true,
    maxRetries: 3,
    retryInterval: 30
  })

  const handleCreateSchedule = () => {
    const schedule: ScheduledPost = {
      id: Date.now().toString(),
      title: newSchedule.title,
      content: newSchedule.content,
      platform: newSchedule.platform as ScheduledPost["platform"],
      account: newSchedule.account,
      scheduledDate: newSchedule.scheduledDate,
      scheduledTime: newSchedule.scheduledTime,
      status: "pending",
      timezone: newSchedule.timezone,
      repeatSchedule: newSchedule.repeatSchedule as ScheduledPost["repeatSchedule"]
    }
    
    setScheduledPosts([schedule, ...scheduledPosts])
    setNewSchedule({
      title: "",
      content: "",
      platform: "",
      account: "",
      scheduledDate: "",
      scheduledTime: "",
      timezone: "UTC+7",
      repeatSchedule: ""
    })
    setIsCreateScheduleOpen(false)
  }

  const handleDeleteSchedule = (id: string) => {
    setScheduledPosts(scheduledPosts.filter(post => post.id !== id))
  }

  const handleToggleStatus = (id: string) => {
    setScheduledPosts(posts => posts.map(post => 
      post.id === id 
        ? { 
            ...post, 
            status: post.status === "pending" ? "paused" : "pending" 
          }
        : post
    ))
  }

  const getStatusBadge = (status: ScheduledPost["status"]) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary" className="bg-blue-600 text-white">Pending</Badge>
      case "posted":
        return <Badge variant="default" className="bg-green-600">Posted</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      case "paused":
        return <Badge variant="secondary">Paused</Badge>
    }
  }

  const getPlatformIcon = (platform: ScheduledPost["platform"]) => {
    switch (platform) {
      case "facebook":
        return <Facebook className="h-4 w-4 text-blue-600" />
      case "youtube":
        return <Youtube className="h-4 w-4 text-red-600" />
    }
  }

  const pendingPosts = scheduledPosts.filter(p => p.status === "pending").length
  const todayPosts = scheduledPosts.filter(p => 
    p.scheduledDate === new Date().toISOString().split('T')[0]
  ).length

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Scheduled Posts</h2>
          <p className="text-muted-foreground">Manage your scheduled content</p>
        </div>
        
        <Dialog open={isCreateScheduleOpen} onOpenChange={setIsCreateScheduleOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Schedule Post
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Schedule New Post</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Post Title</Label>
                  <Input
                    placeholder="Enter post title"
                    value={newSchedule.title}
                    onChange={(e) => setNewSchedule({...newSchedule, title: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Platform</Label>
                  <Select value={newSchedule.platform} onValueChange={(value) => setNewSchedule({...newSchedule, platform: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select platform" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="facebook">Facebook</SelectItem>
                      <SelectItem value="youtube">YouTube</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Content</Label>
                <Textarea
                  placeholder="Write your post content here..."
                  value={newSchedule.content}
                  onChange={(e) => setNewSchedule({...newSchedule, content: e.target.value})}
                  className="min-h-24"
                />
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={newSchedule.scheduledDate}
                    onChange={(e) => setNewSchedule({...newSchedule, scheduledDate: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Time</Label>
                  <Input
                    type="time"
                    value={newSchedule.scheduledTime}
                    onChange={(e) => setNewSchedule({...newSchedule, scheduledTime: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Timezone</Label>
                  <Select value={newSchedule.timezone} onValueChange={(value) => setNewSchedule({...newSchedule, timezone: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC+7">UTC+7 (Cambodia)</SelectItem>
                      <SelectItem value="UTC+0">UTC+0 (GMT)</SelectItem>
                      <SelectItem value="UTC-5">UTC-5 (EST)</SelectItem>
                      <SelectItem value="UTC-8">UTC-8 (PST)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Account</Label>
                  <Select value={newSchedule.account} onValueChange={(value) => setNewSchedule({...newSchedule, account: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select account" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Tech Channel">Tech Channel</SelectItem>
                      <SelectItem value="Business Page">Business Page</SelectItem>
                      <SelectItem value="My Facebook Page">My Facebook Page</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Repeat Schedule</Label>
                  <Select value={newSchedule.repeatSchedule} onValueChange={(value) => setNewSchedule({...newSchedule, repeatSchedule: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="No repeat" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">No repeat</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <Button onClick={handleCreateSchedule} className="w-full">
                Schedule Post
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Scheduled</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scheduledPosts.length}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{pendingPosts}</div>
            <p className="text-xs text-muted-foreground">Awaiting publish</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{todayPosts}</div>
            <p className="text-xs text-muted-foreground">Scheduled today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">94%</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Scheduled Posts List */}
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96">
              <div className="space-y-4">
                {scheduledPosts.map((post) => (
                  <div key={post.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {getPlatformIcon(post.platform)}
                          <h3 className="font-medium">{post.title}</h3>
                          {getStatusBadge(post.status)}
                          {post.repeatSchedule && (
                            <Badge variant="outline" className="text-xs">
                              {post.repeatSchedule}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {post.content.substring(0, 100)}...
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{post.scheduledDate} at {post.scheduledTime}</span>
                          <span>{post.timezone}</span>
                          <span>{post.account}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleToggleStatus(post.id)}
                        >
                          {post.status === "pending" ? (
                            <Pause className="h-4 w-4" />
                          ) : (
                            <Play className="h-4 w-4" />
                          )}
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDeleteSchedule(post.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Settings Panel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Scheduler Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Auto Posting</Label>
                <Switch
                  checked={globalSettings.autoPosting}
                  onCheckedChange={(checked) => 
                    setGlobalSettings(prev => ({ ...prev, autoPosting: checked }))
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Default Timezone</Label>
                <Select 
                  value={globalSettings.timezone} 
                  onValueChange={(value) => 
                    setGlobalSettings(prev => ({ ...prev, timezone: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="UTC+7">UTC+7 (Cambodia)</SelectItem>
                    <SelectItem value="UTC+0">UTC+0 (GMT)</SelectItem>
                    <SelectItem value="UTC-5">UTC-5 (EST)</SelectItem>
                    <SelectItem value="UTC-8">UTC-8 (PST)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Primary Location</Label>
                <Input
                  value={globalSettings.primaryLocation}
                  onChange={(e) => setGlobalSettings(prev => ({ ...prev, primaryLocation: e.target.value }))}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label className="text-sm">Check Primary Location</Label>
                <Switch
                  checked={globalSettings.checkPrimaryLocation}
                  onCheckedChange={(checked) => 
                    setGlobalSettings(prev => ({ ...prev, checkPrimaryLocation: checked }))
                  }
                />
              </div>
            </div>

            <div className="pt-4 border-t">
              <h4 className="font-medium mb-4">Retry Settings</h4>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Max Retries: {globalSettings.maxRetries}</Label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={globalSettings.maxRetries}
                    onChange={(e) => setGlobalSettings(prev => ({ ...prev, maxRetries: parseInt(e.target.value) }))}
                    className="w-full"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Retry Interval: {globalSettings.retryInterval} min</Label>
                  <input
                    type="range"
                    min="5"
                    max="120"
                    step="5"
                    value={globalSettings.retryInterval}
                    onChange={(e) => setGlobalSettings(prev => ({ ...prev, retryInterval: parseInt(e.target.value) }))}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}