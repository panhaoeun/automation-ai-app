"use client"

import { useState } from "react"
import { Send, Facebook, Youtube } from "lucide-react"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Textarea } from "./ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Label } from "./ui/label"

export function ManualPostPanel() {
  const [postContent, setPostContent] = useState("")
  const [selectedPlatform, setSelectedPlatform] = useState("")
  const [selectedAccount, setSelectedAccount] = useState("")

  const platforms = [
    { id: "facebook", name: "Facebook", icon: Facebook },
    { id: "youtube", name: "YouTube", icon: Youtube }
  ]

  const accounts = {
    facebook: [
      { id: "fb1", name: "Personal Account" },
      { id: "fb2", name: "Business Page" },
      { id: "fb3", name: "Marketing Page" }
    ],
    youtube: [
      { id: "yt1", name: "Main Channel" },
      { id: "yt2", name: "Secondary Channel" }
    ]
  }

  const handlePost = () => {
    if (postContent && selectedPlatform && selectedAccount) {
      // Handle post submission
      console.log("Posting:", { postContent, selectedPlatform, selectedAccount })
      setPostContent("")
      setSelectedAccount("")
    }
  }

  return (
    <div className="bg-white p-6 border-l border-r border-gray-200 h-full">
      <Card>
        <CardHeader>
          <CardTitle className="text-gray-900 flex items-center gap-2">
            <Send className="h-5 w-5 text-blue-600" />
            Manual Post
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="content">Post Content</Label>
            <Textarea
              id="content"
              placeholder="What's on your mind?"
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              className="min-h-32 mt-2"
            />
          </div>

          <div>
            <Label>Platform</Label>
            <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select platform" />
              </SelectTrigger>
              <SelectContent>
                {platforms.map((platform) => {
                  const Icon = platform.icon
                  return (
                    <SelectItem key={platform.id} value={platform.id}>
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-blue-600" />
                        {platform.name}
                      </div>
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Account</Label>
            <Select 
              value={selectedAccount} 
              onValueChange={setSelectedAccount}
              disabled={!selectedPlatform}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select account" />
              </SelectTrigger>
              <SelectContent>
                {selectedPlatform && accounts[selectedPlatform as keyof typeof accounts]?.map((account) => (
                  <SelectItem key={account.id} value={account.id}>
                    {account.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button 
            onClick={handlePost}
            className="w-full bg-blue-600 hover:bg-blue-700"
            disabled={!postContent || !selectedPlatform || !selectedAccount}
          >
            <Send className="mr-2 h-4 w-4" />
            Post Now
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}