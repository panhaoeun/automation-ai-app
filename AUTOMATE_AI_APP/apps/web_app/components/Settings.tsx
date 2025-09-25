"use client"
import { useState } from "react"
import { Settings as SettingsIcon, Mic, Globe, Bell, Shield, Palette, Volume2, User, Key, Database, Smartphone } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { Button } from "./ui/button"
import { Switch } from "./ui/switch"
import { Label } from "./ui/label"
import { Input } from "./ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Slider } from "./ui/slider"
import { Separator } from "./ui/separator"
import { Badge } from "./ui/badge"
import { Avatar, AvatarFallback } from "./ui/avatar"

interface UserProfile {
  name: string
  email: string
  plan: "free" | "pro" | "enterprise"
  joinDate: string
}

export function Settings() {
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: "VoicePost User",
    email: "user@voicepost.com",
    plan: "free",
    joinDate: "2024-01-15"
  })

  const [voiceSettings, setVoiceSettings] = useState({
    enabled: true,
    sensitivity: [70],
    language: "en-US",
    wakeWord: "Hey VoicePost",
    autoExecution: true,
    confirmCommands: false,
    voiceSpeed: [1.0],
    microphoneDevice: "default"
  })

  const [platformSettings, setPlatformSettings] = useState({
    facebook: {
      connected: true,
      autoPost: true,
      defaultPrivacy: "public",
      tagSuggestions: true
    },
    youtube: {
      connected: true,
      autoUpload: false,
      defaultVisibility: "public",
      monetization: true
    }
  })

  const [automationSettings, setAutomationSettings] = useState({
    schedulingEnabled: true,
    batchProcessing: true,
    retryFailedPosts: true,
    maxRetries: [3],
    queueManagement: true,
    smartPosting: true
  })

  const [notificationSettings, setNotificationSettings] = useState({
    postSuccess: true,
    postFailed: true,
    scheduledReminders: true,
    voiceCommands: false,
    systemUpdates: true,
    marketingEmails: false,
    soundEnabled: true,
    desktopNotifications: true
  })

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    sessionTimeout: [30],
    dataEncryption: true,
    privacyMode: false,
    activityLogging: true,
    deviceLimit: [3]
  })

  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: "system",
    accentColor: "blue",
    compactMode: false,
    animations: true,
    language: "en-US",
    fontSize: [16]
  })

  const [emulatorSettings, setEmulatorSettings] = useState({
    ldplayerPath: "/Applications/LDPlayer/LDPlayer.app",
    autoLaunch: true,
    syncData: true,
    phoneConnection: false,
    rootAccess: false,
    deviceProfile: "samsung_galaxy"
  })

  const handleSaveProfile = () => {
    console.log("Saving profile:", userProfile)
  }

  const handleResetSettings = () => {
    console.log("Resetting all settings to defaults")
  }

  const handleExportSettings = () => {
    console.log("Exporting settings")
  }

  const handleImportSettings = () => {
    console.log("Importing settings")
  }

  const planBadgeColor = {
    free: "secondary",
    pro: "default", 
    enterprise: "destructive"
  } as const

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Settings</h2>
          <p className="text-muted-foreground">Customize your VoicePost Pro experience</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleExportSettings}>
            Export Settings
          </Button>
          <Button variant="outline" onClick={handleImportSettings}>
            Import Settings
          </Button>
          <Button variant="destructive" onClick={handleResetSettings}>
            Reset All
          </Button>
        </div>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="voice">Voice</TabsTrigger>
          <TabsTrigger value="platforms">Platforms</TabsTrigger>
          <TabsTrigger value="automation">Automation</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                User Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="bg-blue-600 text-white text-xl">
                    {userProfile.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-medium">{userProfile.name}</h3>
                    <Badge variant={planBadgeColor[userProfile.plan]}>
                      {userProfile.plan.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">{userProfile.email}</p>
                  <p className="text-sm text-muted-foreground">Member since {userProfile.joinDate}</p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Display Name</Label>
                  <Input
                    value={userProfile.name}
                    onChange={(e) => setUserProfile(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input
                    type="email"
                    value={userProfile.email}
                    onChange={(e) => setUserProfile(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
              </div>

              <Button onClick={handleSaveProfile}>
                Save Profile
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="voice" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="h-5 w-5" />
                Voice Assistant Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Enable Voice Assistant</Label>
                    <Switch
                      checked={voiceSettings.enabled}
                      onCheckedChange={(checked) => 
                        setVoiceSettings(prev => ({ ...prev, enabled: checked }))
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Language</Label>
                    <Select 
                      value={voiceSettings.language} 
                      onValueChange={(value) => 
                        setVoiceSettings(prev => ({ ...prev, language: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en-US">English (US)</SelectItem>
                        <SelectItem value="en-GB">English (UK)</SelectItem>
                        <SelectItem value="es-ES">Spanish</SelectItem>
                        <SelectItem value="fr-FR">French</SelectItem>
                        <SelectItem value="de-DE">German</SelectItem>
                        <SelectItem value="km-KH">Khmer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Wake Word</Label>
                    <Input
                      value={voiceSettings.wakeWord}
                      onChange={(e) => setVoiceSettings(prev => ({ ...prev, wakeWord: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Microphone Device</Label>
                    <Select 
                      value={voiceSettings.microphoneDevice} 
                      onValueChange={(value) => 
                        setVoiceSettings(prev => ({ ...prev, microphoneDevice: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">Default Microphone</SelectItem>
                        <SelectItem value="built-in">Built-in Microphone</SelectItem>
                        <SelectItem value="usb">USB Microphone</SelectItem>
                        <SelectItem value="bluetooth">Bluetooth Headset</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Auto Execute Commands</Label>
                    <Switch
                      checked={voiceSettings.autoExecution}
                      onCheckedChange={(checked) => 
                        setVoiceSettings(prev => ({ ...prev, autoExecution: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Confirm Commands</Label>
                    <Switch
                      checked={voiceSettings.confirmCommands}
                      onCheckedChange={(checked) => 
                        setVoiceSettings(prev => ({ ...prev, confirmCommands: checked }))
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Sensitivity: {voiceSettings.sensitivity[0]}%</Label>
                    <Slider
                      value={voiceSettings.sensitivity}
                      onValueChange={(value) => 
                        setVoiceSettings(prev => ({ ...prev, sensitivity: value }))
                      }
                      max={100}
                      min={0}
                      step={1}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Voice Speed: {voiceSettings.voiceSpeed[0]}x</Label>
                    <Slider
                      value={voiceSettings.voiceSpeed}
                      onValueChange={(value) => 
                        setVoiceSettings(prev => ({ ...prev, voiceSpeed: value }))
                      }
                      max={2}
                      min={0.5}
                      step={0.1}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="platforms" className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Platform Connections
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold">f</span>
                      </div>
                      <div>
                        <h4 className="font-medium">Facebook</h4>
                        <p className="text-sm text-muted-foreground">Social media platform</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={platformSettings.facebook.connected ? "default" : "secondary"}>
                        {platformSettings.facebook.connected ? "Connected" : "Disconnected"}
                      </Badge>
                      <Button variant="outline" size="sm">
                        {platformSettings.facebook.connected ? "Reconnect" : "Connect"}
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold">▶</span>
                      </div>
                      <div>
                        <h4 className="font-medium">YouTube</h4>
                        <p className="text-sm text-muted-foreground">Video sharing platform</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={platformSettings.youtube.connected ? "default" : "secondary"}>
                        {platformSettings.youtube.connected ? "Connected" : "Disconnected"}
                      </Badge>
                      <Button variant="outline" size="sm">
                        {platformSettings.youtube.connected ? "Reconnect" : "Connect"}
                      </Button>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Facebook Settings</h4>
                    <div className="flex items-center justify-between">
                      <Label>Auto Post</Label>
                      <Switch
                        checked={platformSettings.facebook.autoPost}
                        onCheckedChange={(checked) => 
                          setPlatformSettings(prev => ({ 
                            ...prev, 
                            facebook: { ...prev.facebook, autoPost: checked } 
                          }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Tag Suggestions</Label>
                      <Switch
                        checked={platformSettings.facebook.tagSuggestions}
                        onCheckedChange={(checked) => 
                          setPlatformSettings(prev => ({ 
                            ...prev, 
                            facebook: { ...prev.facebook, tagSuggestions: checked } 
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">YouTube Settings</h4>
                    <div className="flex items-center justify-between">
                      <Label>Auto Upload</Label>
                      <Switch
                        checked={platformSettings.youtube.autoUpload}
                        onCheckedChange={(checked) => 
                          setPlatformSettings(prev => ({ 
                            ...prev, 
                            youtube: { ...prev.youtube, autoUpload: checked } 
                          }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Monetization</Label>
                      <Switch
                        checked={platformSettings.youtube.monetization}
                        onCheckedChange={(checked) => 
                          setPlatformSettings(prev => ({ 
                            ...prev, 
                            youtube: { ...prev.youtube, monetization: checked } 
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="automation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="h-5 w-5" />
                Automation Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Enable Scheduling</Label>
                    <Switch
                      checked={automationSettings.schedulingEnabled}
                      onCheckedChange={(checked) => 
                        setAutomationSettings(prev => ({ ...prev, schedulingEnabled: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Batch Processing</Label>
                    <Switch
                      checked={automationSettings.batchProcessing}
                      onCheckedChange={(checked) => 
                        setAutomationSettings(prev => ({ ...prev, batchProcessing: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Queue Management</Label>
                    <Switch
                      checked={automationSettings.queueManagement}
                      onCheckedChange={(checked) => 
                        setAutomationSettings(prev => ({ ...prev, queueManagement: checked }))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Retry Failed Posts</Label>
                    <Switch
                      checked={automationSettings.retryFailedPosts}
                      onCheckedChange={(checked) => 
                        setAutomationSettings(prev => ({ ...prev, retryFailedPosts: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Smart Posting</Label>
                    <Switch
                      checked={automationSettings.smartPosting}
                      onCheckedChange={(checked) => 
                        setAutomationSettings(prev => ({ ...prev, smartPosting: checked }))
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Max Retries: {automationSettings.maxRetries[0]}</Label>
                    <Slider
                      value={automationSettings.maxRetries}
                      onValueChange={(value) => 
                        setAutomationSettings(prev => ({ ...prev, maxRetries: value }))
                      }
                      max={10}
                      min={1}
                      step={1}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Post Notifications</h4>
                  <div className="flex items-center justify-between">
                    <Label>Post Success</Label>
                    <Switch
                      checked={notificationSettings.postSuccess}
                      onCheckedChange={(checked) => 
                        setNotificationSettings(prev => ({ ...prev, postSuccess: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Post Failed</Label>
                    <Switch
                      checked={notificationSettings.postFailed}
                      onCheckedChange={(checked) => 
                        setNotificationSettings(prev => ({ ...prev, postFailed: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Scheduled Reminders</Label>
                    <Switch
                      checked={notificationSettings.scheduledReminders}
                      onCheckedChange={(checked) => 
                        setNotificationSettings(prev => ({ ...prev, scheduledReminders: checked }))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">System Notifications</h4>
                  <div className="flex items-center justify-between">
                    <Label>Voice Commands</Label>
                    <Switch
                      checked={notificationSettings.voiceCommands}
                      onCheckedChange={(checked) => 
                        setNotificationSettings(prev => ({ ...prev, voiceCommands: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>System Updates</Label>
                    <Switch
                      checked={notificationSettings.systemUpdates}
                      onCheckedChange={(checked) => 
                        setNotificationSettings(prev => ({ ...prev, systemUpdates: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Sound Enabled</Label>
                    <Switch
                      checked={notificationSettings.soundEnabled}
                      onCheckedChange={(checked) => 
                        setNotificationSettings(prev => ({ ...prev, soundEnabled: checked }))
                      }
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Two-Factor Authentication</Label>
                    <Switch
                      checked={securitySettings.twoFactorAuth}
                      onCheckedChange={(checked) => 
                        setSecuritySettings(prev => ({ ...prev, twoFactorAuth: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Data Encryption</Label>
                    <Switch
                      checked={securitySettings.dataEncryption}
                      onCheckedChange={(checked) => 
                        setSecuritySettings(prev => ({ ...prev, dataEncryption: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Privacy Mode</Label>
                    <Switch
                      checked={securitySettings.privacyMode}
                      onCheckedChange={(checked) => 
                        setSecuritySettings(prev => ({ ...prev, privacyMode: checked }))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Session Timeout: {securitySettings.sessionTimeout[0]} minutes</Label>
                    <Slider
                      value={securitySettings.sessionTimeout}
                      onValueChange={(value) => 
                        setSecuritySettings(prev => ({ ...prev, sessionTimeout: value }))
                      }
                      max={120}
                      min={5}
                      step={5}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Device Limit: {securitySettings.deviceLimit[0]} devices</Label>
                    <Slider
                      value={securitySettings.deviceLimit}
                      onValueChange={(value) => 
                        setSecuritySettings(prev => ({ ...prev, deviceLimit: value }))
                      }
                      max={10}
                      min={1}
                      step={1}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Activity Logging</Label>
                    <Switch
                      checked={securitySettings.activityLogging}
                      onCheckedChange={(checked) => 
                        setSecuritySettings(prev => ({ ...prev, activityLogging: checked }))
                      }
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Appearance Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Theme</Label>
                    <Select 
                      value={appearanceSettings.theme} 
                      onValueChange={(value) => 
                        setAppearanceSettings(prev => ({ ...prev, theme: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="system">System</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Accent Color</Label>
                    <Select 
                      value={appearanceSettings.accentColor} 
                      onValueChange={(value) => 
                        setAppearanceSettings(prev => ({ ...prev, accentColor: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="blue">Blue</SelectItem>
                        <SelectItem value="green">Green</SelectItem>
                        <SelectItem value="purple">Purple</SelectItem>
                        <SelectItem value="red">Red</SelectItem>
                        <SelectItem value="orange">Orange</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Language</Label>
                    <Select 
                      value={appearanceSettings.language} 
                      onValueChange={(value) => 
                        setAppearanceSettings(prev => ({ ...prev, language: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en-US">English</SelectItem>
                        <SelectItem value="km-KH">Khmer</SelectItem>
                        <SelectItem value="es-ES">Spanish</SelectItem>
                        <SelectItem value="fr-FR">French</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Compact Mode</Label>
                    <Switch
                      checked={appearanceSettings.compactMode}
                      onCheckedChange={(checked) => 
                        setAppearanceSettings(prev => ({ ...prev, compactMode: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Animations</Label>
                    <Switch
                      checked={appearanceSettings.animations}
                      onCheckedChange={(checked) => 
                        setAppearanceSettings(prev => ({ ...prev, animations: checked }))
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Font Size: {appearanceSettings.fontSize[0]}px</Label>
                    <Slider
                      value={appearanceSettings.fontSize}
                      onValueChange={(value) => 
                        setAppearanceSettings(prev => ({ ...prev, fontSize: value }))
                      }
                      max={24}
                      min={12}
                      step={1}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}