"use client"
import { useState } from "react"
import { Plus, Settings, Trash2, Users, Facebook, Share, Edit, Crown, UserPlus, UserMinus, Eye, MessageCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Textarea } from "./ui/textarea"
import { Avatar, AvatarFallback } from "./ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Switch } from "./ui/switch"
import { ScrollArea } from "./ui/scroll-area"

interface FacebookPage {
  id: string
  name: string
  description: string
  followers: number
  likes: number
  status: "active" | "inactive"
  category: string
  verified: boolean
  role: "admin" | "editor" | "moderator"
}

interface FacebookGroup {
  id: string
  name: string
  members: number
  privacy: "public" | "private" | "closed"
  joined: boolean
  role?: "admin" | "moderator" | "member"
  lastActivity: string
}

export function PagesGroupsManagement() {
  const [pages, setPages] = useState<FacebookPage[]>([
    {
      id: "1",
      name: "Tech Reviews Pro",
      description: "Latest technology reviews and tutorials",
      followers: 12500,
      likes: 11800,
      status: "active",
      category: "Technology",
      verified: true,
      role: "admin"
    },
    {
      id: "2", 
      name: "Business Solutions",
      description: "Expert business consulting and advice",
      followers: 3200,
      likes: 2900,
      status: "active", 
      category: "Business",
      verified: false,
      role: "admin"
    }
  ])

  const [groups, setGroups] = useState<FacebookGroup[]>([
    {
      id: "1",
      name: "Tech Enthusiasts Community",
      members: 45000,
      privacy: "public",
      joined: true,
      role: "admin",
      lastActivity: "2 hours ago"
    },
    {
      id: "2",
      name: "Digital Marketing Masters",
      members: 28000,
      privacy: "closed",
      joined: true,
      role: "member", 
      lastActivity: "1 day ago"
    },
    {
      id: "3",
      name: "Startup Founders Network",
      members: 15600,
      privacy: "private",
      joined: false,
      lastActivity: "3 days ago"
    }
  ])

  const [isCreatePageOpen, setIsCreatePageOpen] = useState(false)
  const [isJoinGroupOpen, setIsJoinGroupOpen] = useState(false)
  const [newPage, setNewPage] = useState({
    name: "",
    description: "",
    category: "",
    website: ""
  })
  const [groupToJoin, setGroupToJoin] = useState("")

  const handleCreatePage = () => {
    const page: FacebookPage = {
      id: Date.now().toString(),
      name: newPage.name,
      description: newPage.description,
      followers: 0,
      likes: 0,
      status: "active",
      category: newPage.category,
      verified: false,
      role: "admin"
    }
    
    setPages([...pages, page])
    setNewPage({ name: "", description: "", category: "", website: "" })
    setIsCreatePageOpen(false)
  }

  const deletePage = (id: string) => {
    setPages(pages.filter(page => page.id !== id))
  }

  const togglePageStatus = (id: string) => {
    setPages(pages.map(page => 
      page.id === id 
        ? { ...page, status: page.status === "active" ? "inactive" : "active" }
        : page
    ))
  }

  const handleJoinGroup = () => {
    // Simulate joining a group
    const groupIndex = groups.findIndex(g => g.name.toLowerCase().includes(groupToJoin.toLowerCase()))
    if (groupIndex !== -1) {
      setGroups(groups.map((group, index) => 
        index === groupIndex 
          ? { ...group, joined: true, role: "member" }
          : group
      ))
    }
    setGroupToJoin("")
    setIsJoinGroupOpen(false)
  }

  const leaveGroup = (id: string) => {
    setGroups(groups.map(group => 
      group.id === id 
        ? { ...group, joined: false, role: undefined }
        : group
    ))
  }

  const getPrivacyBadge = (privacy: FacebookGroup["privacy"]) => {
    const variants = {
      public: "default",
      closed: "secondary", 
      private: "destructive"
    } as const
    
    return <Badge variant={variants[privacy]}>{privacy}</Badge>
  }

  const getRoleBadge = (role: string) => {
    const colors = {
      admin: "bg-red-600",
      moderator: "bg-blue-600",
      member: "bg-green-600",
      editor: "bg-purple-600"
    } as const
    
    return (
      <Badge className={`${colors[role as keyof typeof colors]} text-white`}>
        {role === "admin" && <Crown className="h-3 w-3 mr-1" />}
        {role}
      </Badge>
    )
  }

  return (
    <div className="p-6">
      <Tabs defaultValue="pages" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pages">Facebook Pages</TabsTrigger>
          <TabsTrigger value="groups">Facebook Groups</TabsTrigger>
        </TabsList>

        <TabsContent value="pages" className="space-y-6">
          {/* Pages Header */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Facebook className="h-5 w-5 text-blue-600" />
                  Facebook Pages Management
                </CardTitle>
                <Dialog open={isCreatePageOpen} onOpenChange={setIsCreatePageOpen}>
                  <DialogTrigger asChild>
                    <Button className="flex items-center gap-2">
                      <Plus className="h-4 w-4" />
                      Create Page
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Create New Facebook Page</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 pt-4">
                      <div className="space-y-2">
                        <Label>Page Name</Label>
                        <Input
                          placeholder="Enter page name"
                          value={newPage.name}
                          onChange={(e) => setNewPage({...newPage, name: e.target.value})}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Category</Label>
                        <Select value={newPage.category} onValueChange={(value) => setNewPage({...newPage, category: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="business">Business</SelectItem>
                            <SelectItem value="technology">Technology</SelectItem>
                            <SelectItem value="entertainment">Entertainment</SelectItem>
                            <SelectItem value="education">Education</SelectItem>
                            <SelectItem value="health">Health & Wellness</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea
                          placeholder="Describe your page"
                          value={newPage.description}
                          onChange={(e) => setNewPage({...newPage, description: e.target.value})}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Website (Optional)</Label>
                        <Input
                          placeholder="https://yourwebsite.com"
                          value={newPage.website}
                          onChange={(e) => setNewPage({...newPage, website: e.target.value})}
                        />
                      </div>
                      
                      <Button onClick={handleCreatePage} className="w-full">
                        Create Page
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">{pages.length}</div>
                  <p className="text-sm text-muted-foreground">Total Pages</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {pages.filter(p => p.status === "active").length}
                  </div>
                  <p className="text-sm text-muted-foreground">Active Pages</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">
                    {pages.reduce((sum, p) => sum + p.followers, 0).toLocaleString()}
                  </div>
                  <p className="text-sm text-muted-foreground">Total Followers</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pages List */}
          <div className="space-y-4">
            {pages.map((page) => (
              <Card key={page.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-16 w-16">
                        <AvatarFallback className="bg-blue-600 text-white text-lg">
                          {page.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium">{page.name}</h3>
                          {page.verified && <Badge variant="default">Verified</Badge>}
                          {getRoleBadge(page.role)}
                        </div>
                        <p className="text-sm text-muted-foreground">{page.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{page.followers.toLocaleString()} followers</span>
                          <span>{page.likes.toLocaleString()} likes</span>
                          <span>{page.category}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">Status:</span>
                        <Switch
                          checked={page.status === "active"}
                          onCheckedChange={() => togglePageStatus(page.id)}
                        />
                      </div>
                      <Button variant="outline" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => deletePage(page.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="groups" className="space-y-6">
          {/* Groups Header */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-green-600" />
                  Facebook Groups Management
                </CardTitle>
                <Dialog open={isJoinGroupOpen} onOpenChange={setIsJoinGroupOpen}>
                  <DialogTrigger asChild>
                    <Button className="flex items-center gap-2">
                      <UserPlus className="h-4 w-4" />
                      Join Group
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Join Facebook Group</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 pt-4">
                      <div className="space-y-2">
                        <Label>Group Name or URL</Label>
                        <Input
                          placeholder="Enter group name or Facebook URL"
                          value={groupToJoin}
                          onChange={(e) => setGroupToJoin(e.target.value)}
                        />
                      </div>
                      <Button onClick={handleJoinGroup} className="w-full">
                        Join Group
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {groups.filter(g => g.joined).length}
                  </div>
                  <p className="text-sm text-muted-foreground">Joined Groups</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {groups.filter(g => g.role === "admin").length}
                  </div>
                  <p className="text-sm text-muted-foreground">Admin Groups</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">
                    {groups
                      .filter(g => g.joined)
                      .reduce((sum, g) => sum + g.members, 0)
                      .toLocaleString()}
                  </div>
                  <p className="text-sm text-muted-foreground">Total Reach</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Groups List */}
          <div className="space-y-4">
            {groups.map((group) => (
              <Card key={group.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-green-600 text-white">
                          {group.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium">{group.name}</h3>
                          {getPrivacyBadge(group.privacy)}
                          {group.role && getRoleBadge(group.role)}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{group.members.toLocaleString()} members</span>
                          <span>Last activity: {group.lastActivity}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {group.joined ? (
                        <>
                          <Button variant="outline" size="sm">
                            <MessageCircle className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => leaveGroup(group.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <UserMinus className="h-4 w-4" />
                          </Button>
                        </>
                      ) : (
                        <Button 
                          size="sm"
                          onClick={() => leaveGroup(group.id)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <UserPlus className="h-4 w-4 mr-2" />
                          Join
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}