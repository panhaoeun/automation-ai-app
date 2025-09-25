"use client"

import { useState } from "react"
import { Plus, Facebook, Youtube, Trash2, Settings, CheckCircle, XCircle, AlertCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Avatar, AvatarFallback } from "./ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Separator } from "./ui/separator"

interface Account {
  id: string
  name: string
  platform: "facebook" | "youtube"
  email: string
  status: "active" | "inactive" | "error"
  followers: number
  lastLogin: string
  avatar?: string
}

export function AccountManagement() {
  const [accounts, setAccounts] = useState<Account[]>([
    {
      id: "1",
      name: "My Facebook Page",
      platform: "facebook",
      email: "user@facebook.com",
      status: "active",
      followers: 12500,
      lastLogin: "2 hours ago",
    },
    {
      id: "2", 
      name: "Tech Channel",
      platform: "youtube",
      email: "user@youtube.com",
      status: "active",
      followers: 8200,
      lastLogin: "1 day ago",
    },
    {
      id: "3",
      name: "Personal FB",
      platform: "facebook", 
      email: "personal@facebook.com",
      status: "error",
      followers: 450,
      lastLogin: "3 days ago",
    }
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newAccount, setNewAccount] = useState({
    name: "",
    platform: "",
    email: "",
    password: ""
  })

  const getStatusIcon = (status: Account["status"]) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "inactive":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      case "error":
        return <XCircle className="h-4 w-4 text-red-600" />
    }
  }

  const getStatusColor = (status: Account["status"]) => {
    switch (status) {
      case "active":
        return "default"
      case "inactive":
        return "secondary"
      case "error":
        return "destructive"
    }
  }

  const getPlatformIcon = (platform: Account["platform"]) => {
    switch (platform) {
      case "facebook":
        return <Facebook className="h-4 w-4 text-blue-600" />
      case "youtube":
        return <Youtube className="h-4 w-4 text-red-600" />
    }
  }

  const handleAddAccount = () => {
    const account: Account = {
      id: Date.now().toString(),
      name: newAccount.name,
      platform: newAccount.platform as Account["platform"],
      email: newAccount.email,
      status: "active",
      followers: 0,
      lastLogin: "Just now"
    }
    
    setAccounts([...accounts, account])
    setNewAccount({ name: "", platform: "", email: "", password: "" })
    setIsAddDialogOpen(false)
  }

  const removeAccount = (id: string) => {
    setAccounts(accounts.filter(account => account.id !== id))
  }

  const activeAccounts = accounts.filter(acc => acc.status === "active").length
  const totalFollowers = accounts.reduce((sum, acc) => sum + acc.followers, 0)

  return (
    <div className="p-6 space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Accounts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{accounts.length}</div>
            <p className="text-xs text-muted-foreground">{activeAccounts} active</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Followers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalFollowers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all platforms</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Platform Mix</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Badge variant="outline" className="text-xs">
                <Facebook className="h-3 w-3 mr-1" />
                {accounts.filter(a => a.platform === "facebook").length}
              </Badge>
              <Badge variant="outline" className="text-xs">
                <Youtube className="h-3 w-3 mr-1" />
                {accounts.filter(a => a.platform === "youtube").length}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Account List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Connected Accounts</CardTitle>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Account
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Account</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="account-name">Account Name</Label>
                    <Input
                      id="account-name"
                      placeholder="Enter account name"
                      value={newAccount.name}
                      onChange={(e) => setNewAccount({...newAccount, name: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="platform">Platform</Label>
                    <Select value={newAccount.platform} onValueChange={(value) => setNewAccount({...newAccount, platform: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select platform" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="facebook">Facebook</SelectItem>
                        <SelectItem value="youtube">YouTube</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter email"
                      value={newAccount.email}
                      onChange={(e) => setNewAccount({...newAccount, email: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter password"
                      value={newAccount.password}
                      onChange={(e) => setNewAccount({...newAccount, password: e.target.value})}
                    />
                  </div>
                  
                  <Button onClick={handleAddAccount} className="w-full">
                    Add Account
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {accounts.map((account) => (
              <div key={account.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                      {account.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium">{account.name}</h3>
                      {getPlatformIcon(account.platform)}
                      {getStatusIcon(account.status)}
                    </div>
                    <p className="text-sm text-muted-foreground">{account.email}</p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs text-muted-foreground">
                        {account.followers.toLocaleString()} followers
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Last login: {account.lastLogin}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant={getStatusColor(account.status)}>
                    {account.status}
                  </Badge>
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => removeAccount(account.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}