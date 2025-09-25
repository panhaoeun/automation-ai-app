"use client"
import { useState } from "react"
import { Send, Image, Video, Calendar, Facebook, Youtube, Upload, X } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { Button } from "./ui/button"
import { Textarea } from "./ui/textarea"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Badge } from "./ui/badge"
import { Separator } from "./ui/separator"

interface PostContent {
  text: string
  media: File[]
  platform: string
  account: string
  scheduledDate?: string
  scheduledTime?: string
}

export function PostCenter() {
  const [activeTab, setActiveTab] = useState("reel")
  const [postContent, setPostContent] = useState<PostContent>({
    text: "",
    media: [],
    platform: "",
    account: ""
  })

  const platforms = [
    { value: "facebook", label: "Facebook", icon: Facebook },
    { value: "youtube", label: "YouTube", icon: Youtube }
  ]

  const accounts = {
    facebook: [
      { value: "fb1", label: "My Facebook Page (12.5k followers)" },
      { value: "fb2", label: "Personal Facebook (450 followers)" }
    ],
    youtube: [
      { value: "yt1", label: "Tech Channel (8.2k subscribers)" },
      { value: "yt2", label: "Gaming Channel (2.1k subscribers)" }
    ]
  }

  const handleMediaUpload = (files: FileList | null) => {
    if (files) {
      const newFiles = Array.from(files)
      setPostContent(prev => ({
        ...prev,
        media: [...prev.media, ...newFiles]
      }))
    }
  }

  const removeMedia = (index: number) => {
    setPostContent(prev => ({
      ...prev,
      media: prev.media.filter((_, i) => i !== index)
    }))
  }

  const handlePostNow = () => {
    console.log("Posting now:", postContent)
    // Reset form
    setPostContent({
      text: "",
      media: [],
      platform: "",
      account: ""
    })
  }

  const handleSchedulePost = () => {
    console.log("Scheduling post:", postContent)
    // Reset form
    setPostContent({
      text: "",
      media: [],
      platform: "",
      account: ""
    })
  }

  const getContentPlaceholder = () => {
    switch (activeTab) {
      case "reel":
        return "Write your reel caption here... Include hashtags and mentions for better reach."
      case "image":
        return "Write your image post caption... Describe what's in the image and add context."
      case "story":
        return "Add story text overlay... Keep it short and engaging for stories."
      default:
        return "Write your post content here..."
    }
  }

  const getCharacterLimit = () => {
    if (postContent.platform === "facebook") return 63206
    if (postContent.platform === "youtube") return 5000
    return 2200 // Default limit
  }

  const characterCount = postContent.text.length
  const characterLimit = getCharacterLimit()
  const isOverLimit = characterCount > characterLimit

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Send className="h-5 w-5 text-blue-600" />
            Post Center
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="reel" className="flex items-center gap-2">
                <Video className="h-4 w-4" />
                Post Reel
              </TabsTrigger>
              <TabsTrigger value="image" className="flex items-center gap-2">
                <Image className="h-4 w-4" />
                Post Image
              </TabsTrigger>
              <TabsTrigger value="story" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Post Story
              </TabsTrigger>
            </TabsList>

            <div className="mt-6 space-y-6">
              {/* Platform and Account Selection */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Platform</Label>
                  <Select 
                    value={postContent.platform} 
                    onValueChange={(value) => 
                      setPostContent(prev => ({ ...prev, platform: value, account: "" }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select platform" />
                    </SelectTrigger>
                    <SelectContent>
                      {platforms.map((platform) => {
                        const Icon = platform.icon
                        return (
                          <SelectItem key={platform.value} value={platform.value}>
                            <div className="flex items-center gap-2">
                              <Icon className="h-4 w-4" />
                              {platform.label}
                            </div>
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Account</Label>
                  <Select 
                    value={postContent.account} 
                    onValueChange={(value) => 
                      setPostContent(prev => ({ ...prev, account: value }))
                    }
                    disabled={!postContent.platform}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select account" />
                    </SelectTrigger>
                    <SelectContent>
                      {postContent.platform && accounts[postContent.platform as keyof typeof accounts]?.map((account) => (
                        <SelectItem key={account.value} value={account.value}>
                          {account.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <TabsContent value="reel" className="mt-0">
                <div className="space-y-4">
                  {/* Content Input */}
                  <div className="space-y-2">
                    <Label>Reel Caption</Label>
                    <Textarea
                      placeholder={getContentPlaceholder()}
                      value={postContent.text}
                      onChange={(e) => setPostContent(prev => ({ ...prev, text: e.target.value }))}
                      className="min-h-32"
                    />
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Add hashtags for better reach</span>
                      <span className={isOverLimit ? "text-red-600" : "text-muted-foreground"}>
                        {characterCount}/{characterLimit}
                      </span>
                    </div>
                  </div>

                  {/* Video Upload */}
                  <div className="space-y-2">
                    <Label>Video File</Label>
                    <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center">
                      <Input
                        type="file"
                        accept="video/*"
                        onChange={(e) => handleMediaUpload(e.target.files)}
                        className="hidden"
                        id="video-upload"
                      />
                      <label htmlFor="video-upload" className="cursor-pointer">
                        <Video className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Click to upload video or drag and drop
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          MP4, MOV, AVI up to 100MB
                        </p>
                      </label>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="image" className="mt-0">
                <div className="space-y-4">
                  {/* Content Input */}
                  <div className="space-y-2">
                    <Label>Image Caption</Label>
                    <Textarea
                      placeholder={getContentPlaceholder()}
                      value={postContent.text}
                      onChange={(e) => setPostContent(prev => ({ ...prev, text: e.target.value }))}
                      className="min-h-32"
                    />
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Describe your image</span>
                      <span className={isOverLimit ? "text-red-600" : "text-muted-foreground"}>
                        {characterCount}/{characterLimit}
                      </span>
                    </div>
                  </div>

                  {/* Image Upload */}
                  <div className="space-y-2">
                    <Label>Image Files</Label>
                    <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center">
                      <Input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => handleMediaUpload(e.target.files)}
                        className="hidden"
                        id="image-upload"
                      />
                      <label htmlFor="image-upload" className="cursor-pointer">
                        <Image className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Click to upload images or drag and drop
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          JPG, PNG, GIF up to 10MB each
                        </p>
                      </label>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="story" className="mt-0">
                <div className="space-y-4">
                  {/* Content Input */}
                  <div className="space-y-2">
                    <Label>Story Text</Label>
                    <Textarea
                      placeholder={getContentPlaceholder()}
                      value={postContent.text}
                      onChange={(e) => setPostContent(prev => ({ ...prev, text: e.target.value }))}
                      className="min-h-24"
                    />
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Keep it short and engaging</span>
                      <span className={isOverLimit ? "text-red-600" : "text-muted-foreground"}>
                        {characterCount}/500
                      </span>
                    </div>
                  </div>

                  {/* Story Media Upload */}
                  <div className="space-y-2">
                    <Label>Story Media</Label>
                    <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center">
                      <Input
                        type="file"
                        accept="image/*,video/*"
                        onChange={(e) => handleMediaUpload(e.target.files)}
                        className="hidden"
                        id="story-upload"
                      />
                      <label htmlFor="story-upload" className="cursor-pointer">
                        <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Upload story media
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          9:16 aspect ratio recommended
                        </p>
                      </label>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Media Preview */}
              {postContent.media.length > 0 && (
                <div className="space-y-2">
                  <Label>Uploaded Media</Label>
                  <div className="flex flex-wrap gap-2">
                    {postContent.media.map((file, index) => (
                      <div key={index} className="relative">
                        <Badge variant="secondary" className="pr-6">
                          {file.name}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute -top-1 -right-1 h-4 w-4 p-0 hover:bg-red-100"
                          onClick={() => removeMedia(index)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Scheduling Options */}
              <div className="space-y-4">
                <Separator />
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Schedule Date (Optional)</Label>
                    <Input
                      type="date"
                      value={postContent.scheduledDate || ""}
                      onChange={(e) => setPostContent(prev => ({ ...prev, scheduledDate: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Schedule Time (Optional)</Label>
                    <Input
                      type="time"
                      value={postContent.scheduledTime || ""}
                      onChange={(e) => setPostContent(prev => ({ ...prev, scheduledTime: e.target.value }))}
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button 
                  onClick={handlePostNow}
                  disabled={!postContent.text || !postContent.platform || !postContent.account || isOverLimit}
                  className="flex-1"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Post Now
                </Button>
                <Button 
                  variant="outline"
                  onClick={handleSchedulePost}
                  disabled={!postContent.text || !postContent.platform || !postContent.account || 
                            !postContent.scheduledDate || !postContent.scheduledTime || isOverLimit}
                  className="flex-1"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Post
                </Button>
              </div>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}