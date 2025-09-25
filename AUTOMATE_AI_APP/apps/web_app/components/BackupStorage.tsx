"use client"
import { useState } from "react"
import { HardDrive, Cloud, Download, Upload, Trash2, RefreshCw, CheckCircle, AlertCircle, XCircle, Monitor, Smartphone, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Progress } from "./ui/progress"
import { Switch } from "./ui/switch"
import { Label } from "./ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { ScrollArea } from "./ui/scroll-area"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog"
import { Input } from "./ui/input"

interface BackupItem {
  id: string
  name: string
  type: "full" | "posts" | "accounts" | "settings"
  size: number
  date: string
  location: "ldplayer" | "phone" | "cloud"
  status: "completed" | "in_progress" | "failed"
}

interface StorageDevice {
  id: string
  name: string
  type: "ldplayer" | "phone" | "cloud"
  connected: boolean
  totalSpace: number
  usedSpace: number
  lastSync: string
  autoBackup: boolean
}

export function BackupStorage() {
  const [backups, setBackups] = useState<BackupItem[]>([
    {
      id: "1",
      name: "Full Backup - January 2024",
      type: "full",
      size: 2.4,
      date: "2024-01-20",
      location: "ldplayer",
      status: "completed"
    },
    {
      id: "2",
      name: "Posts & Media Backup",
      type: "posts", 
      size: 1.8,
      date: "2024-01-19",
      location: "cloud",
      status: "completed"
    },
    {
      id: "3",
      name: "Account Settings Backup",
      type: "accounts",
      size: 0.2,
      date: "2024-01-18",
      location: "phone",
      status: "failed"
    },
    {
      id: "4",
      name: "Daily Auto Backup",
      type: "settings",
      size: 0.1,
      date: "2024-01-20",
      location: "ldplayer",
      status: "in_progress"
    }
  ])

  const [storageDevices, setStorageDevices] = useState<StorageDevice[]>([
    {
      id: "1",
      name: "LDPlayer Emulator",
      type: "ldplayer",
      connected: true,
      totalSpace: 50,
      usedSpace: 12.4,
      lastSync: "2 hours ago",
      autoBackup: true
    },
    {
      id: "2", 
      name: "Rooted Android Phone",
      type: "phone",
      connected: false,
      totalSpace: 128,
      usedSpace: 45.2,
      lastSync: "3 days ago",
      autoBackup: false
    },
    {
      id: "3",
      name: "Cloud Storage",
      type: "cloud",
      connected: true,
      totalSpace: 100,
      usedSpace: 8.7,
      lastSync: "1 hour ago",
      autoBackup: true
    }
  ])

  const [backupSettings, setBackupSettings] = useState({
    autoBackupEnabled: true,
    backupFrequency: "daily",
    includeMedia: true,
    includeSettings: true,
    includePosts: true,
    compression: true
  })

  const [isCreateBackupOpen, setIsCreateBackupOpen] = useState(false)
  const [newBackup, setNewBackup] = useState({
    name: "",
    type: "full",
    location: "ldplayer"
  })

  const getStatusIcon = (status: BackupItem["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "in_progress":
        return <RefreshCw className="h-4 w-4 text-blue-600 animate-spin" />
      case "failed":
        return <XCircle className="h-4 w-4 text-red-600" />
    }
  }

  const getStatusBadge = (status: BackupItem["status"]) => {
    switch (status) {
      case "completed":
        return <Badge variant="default" className="bg-green-600">Completed</Badge>
      case "in_progress":
        return <Badge variant="secondary" className="bg-blue-600">In Progress</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
    }
  }

  const getLocationIcon = (location: BackupItem["location"]) => {
    switch (location) {
      case "ldplayer":
        return <Monitor className="h-4 w-4 text-blue-600" />
      case "phone":
        return <Smartphone className="h-4 w-4 text-green-600" />
      case "cloud":
        return <Cloud className="h-4 w-4 text-purple-600" />
    }
  }

  const getDeviceIcon = (type: StorageDevice["type"]) => {
    switch (type) {
      case "ldplayer":
        return <Monitor className="h-5 w-5 text-blue-600" />
      case "phone":
        return <Smartphone className="h-5 w-5 text-green-600" />
      case "cloud":
        return <Cloud className="h-5 w-5 text-purple-600" />
    }
  }

  const handleCreateBackup = () => {
    const backup: BackupItem = {
      id: Date.now().toString(),
      name: newBackup.name,
      type: newBackup.type as BackupItem["type"],
      size: Math.random() * 3,
      date: new Date().toISOString().split('T')[0],
      location: newBackup.location as BackupItem["location"],
      status: "in_progress"
    }
    
    setBackups([backup, ...backups])
    setNewBackup({ name: "", type: "full", location: "ldplayer" })
    setIsCreateBackupOpen(false)

    // Simulate backup completion
    setTimeout(() => {
      setBackups(prev => prev.map(b => 
        b.id === backup.id 
          ? { ...b, status: "completed" as const }
          : b
      ))
    }, 3000)
  }

  const handleDeleteBackup = (id: string) => {
    setBackups(backups.filter(backup => backup.id !== id))
  }

  const handleToggleAutoBackup = (deviceId: string) => {
    setStorageDevices(devices => devices.map(device => 
      device.id === deviceId 
        ? { ...device, autoBackup: !device.autoBackup }
        : device
    ))
  }

  const handleSyncDevice = (deviceId: string) => {
    setStorageDevices(devices => devices.map(device => 
      device.id === deviceId 
        ? { ...device, lastSync: "Just now" }
        : device
    ))
  }

  const totalBackupSize = backups.reduce((sum, backup) => sum + backup.size, 0)
  const completedBackups = backups.filter(b => b.status === "completed").length

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Backup & Storage</h2>
          <p className="text-muted-foreground">Manage your data backups and storage</p>
        </div>
        
        <Dialog open={isCreateBackupOpen} onOpenChange={setIsCreateBackupOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Create Backup
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Backup</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Backup Name</Label>
                <Input
                  placeholder="Enter backup name"
                  value={newBackup.name}
                  onChange={(e) => setNewBackup({...newBackup, name: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label>Backup Type</Label>
                <Select value={newBackup.type} onValueChange={(value) => setNewBackup({...newBackup, type: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full">Full Backup</SelectItem>
                    <SelectItem value="posts">Posts & Media</SelectItem>
                    <SelectItem value="accounts">Account Settings</SelectItem>
                    <SelectItem value="settings">App Settings</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Storage Location</Label>
                <Select value={newBackup.location} onValueChange={(value) => setNewBackup({...newBackup, location: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ldplayer">LDPlayer Emulator</SelectItem>
                    <SelectItem value="phone">Rooted Android Phone</SelectItem>
                    <SelectItem value="cloud">Cloud Storage</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <Button onClick={handleCreateBackup} className="w-full">
                Create Backup
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Storage Overview */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Backups</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{backups.length}</div>
            <p className="text-xs text-muted-foreground">{completedBackups} completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBackupSize.toFixed(1)} GB</div>
            <p className="text-xs text-muted-foreground">Across all devices</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Auto Backup</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {storageDevices.filter(d => d.autoBackup).length}/{storageDevices.length}
            </div>
            <p className="text-xs text-muted-foreground">Devices enabled</p>
          </CardContent>
        </Card>
      </div>

      {/* Storage Devices */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HardDrive className="h-5 w-5" />
            Storage Devices
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {storageDevices.map((device) => (
              <div key={device.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {getDeviceIcon(device.type)}
                    <div>
                      <h3 className="font-medium">{device.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Last sync: {device.lastSync}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge variant={device.connected ? "default" : "secondary"}>
                      {device.connected ? "Connected" : "Offline"}
                    </Badge>
                    <div className="flex items-center gap-2">
                      <Label className="text-sm">Auto Backup</Label>
                      <Switch
                        checked={device.autoBackup}
                        onCheckedChange={() => handleToggleAutoBackup(device.id)}
                        disabled={!device.connected}
                      />
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleSyncDevice(device.id)}
                      disabled={!device.connected}
                    >
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Storage</span>
                    <span>{device.usedSpace}GB / {device.totalSpace}GB</span>
                  </div>
                  <Progress value={(device.usedSpace / device.totalSpace) * 100} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Backup History */}
      <Card>
        <CardHeader>
          <CardTitle>Backup History</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-64">
            <div className="space-y-3">
              {backups.map((backup) => (
                <div key={backup.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(backup.status)}
                    <div>
                      <h4 className="font-medium">{backup.name}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{backup.date}</span>
                        <span>•</span>
                        <span>{backup.size.toFixed(1)} GB</span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          {getLocationIcon(backup.location)}
                          <span className="capitalize">{backup.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {getStatusBadge(backup.status)}
                    {backup.status === "completed" && (
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    )}
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleDeleteBackup(backup.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Backup Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Backup Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Auto Backup</Label>
                <Switch
                  checked={backupSettings.autoBackupEnabled}
                  onCheckedChange={(checked) => 
                    setBackupSettings(prev => ({ ...prev, autoBackupEnabled: checked }))
                  }
                />
              </div>
              
              <div className="space-y-2">
                <Label>Backup Frequency</Label>
                <Select 
                  value={backupSettings.backupFrequency} 
                  onValueChange={(value) => 
                    setBackupSettings(prev => ({ ...prev, backupFrequency: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hourly">Every Hour</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Include Media Files</Label>
                <Switch
                  checked={backupSettings.includeMedia}
                  onCheckedChange={(checked) => 
                    setBackupSettings(prev => ({ ...prev, includeMedia: checked }))
                  }
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label>Include Posts</Label>
                <Switch
                  checked={backupSettings.includePosts}
                  onCheckedChange={(checked) => 
                    setBackupSettings(prev => ({ ...prev, includePosts: checked }))
                  }
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label>Include Settings</Label>
                <Switch
                  checked={backupSettings.includeSettings}
                  onCheckedChange={(checked) => 
                    setBackupSettings(prev => ({ ...prev, includeSettings: checked }))
                  }
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label>Enable Compression</Label>
                <Switch
                  checked={backupSettings.compression}
                  onCheckedChange={(checked) => 
                    setBackupSettings(prev => ({ ...prev, compression: checked }))
                  }
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}