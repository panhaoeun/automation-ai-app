"use client"
import { useState, useEffect } from "react"
import { Mic, MicOff, Volume2, VolumeX, Settings, History, Play, Square } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { ScrollArea } from "./ui/scroll-area"
import { Progress } from "./ui/progress"
import { Separator } from "./ui/separator"
import { Switch } from "./ui/switch"
import { Label } from "./ui/label"
import { Slider } from "./ui/slider"

interface VoiceCommand {
  id: string
  command: string
  timestamp: string
  status: "success" | "failed" | "processing"
  platform?: string
  action?: string
}

type VoiceStatus = "idle" | "listening" | "processing" | "command_executed" | "error"

export function VoiceAssistant() {
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>("idle")
  const [isListening, setIsListening] = useState(false)
  const [audioLevel, setAudioLevel] = useState(0)
  const [voiceSettings, setVoiceSettings] = useState({
    enabled: true,
    sensitivity: [70],
    autoExecution: true,
    confirmCommands: false
  })
  
  const [commands, setCommands] = useState<VoiceCommand[]>([
    {
      id: "1",
      command: "Post to Facebook: Just launched our new product feature!",
      timestamp: "2 minutes ago",
      status: "success",
      platform: "Facebook",
      action: "Post"
    },
    {
      id: "2", 
      command: "Schedule YouTube video for tomorrow 3 PM",
      timestamp: "5 minutes ago",
      status: "processing",
      platform: "YouTube",
      action: "Schedule"
    },
    {
      id: "3",
      command: "Check my Facebook page followers",
      timestamp: "10 minutes ago", 
      status: "success",
      platform: "Facebook",
      action: "Analytics"
    },
    {
      id: "4",
      command: "Create new Facebook page for business",
      timestamp: "1 hour ago",
      status: "failed",
      platform: "Facebook", 
      action: "Create Page"
    }
  ])

  const [currentCommand, setCurrentCommand] = useState("")

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isListening) {
      // Simulate audio level animation
      interval = setInterval(() => {
        setAudioLevel(Math.random() * 100)
      }, 100)
    } else {
      setAudioLevel(0)
    }
    return () => clearInterval(interval)
  }, [isListening])

  const toggleListening = () => {
    if (!voiceSettings.enabled) return
    
    setIsListening(!isListening)
    if (!isListening) {
      setVoiceStatus("listening")
      setCurrentCommand("")
      
      // Simulate voice processing
      setTimeout(() => {
        setVoiceStatus("processing")
        setCurrentCommand("Post to Facebook: New voice command detected")
      }, 3000)
      
      setTimeout(() => {
        setVoiceStatus("command_executed")
        setIsListening(false)
        
        // Add to command history
        const newCommand: VoiceCommand = {
          id: Date.now().toString(),
          command: "Post to Facebook: New voice command detected",
          timestamp: "Just now",
          status: "success",
          platform: "Facebook",
          action: "Post"
        }
        setCommands([newCommand, ...commands])
        
        // Reset after delay
        setTimeout(() => setVoiceStatus("idle"), 2000)
      }, 6000)
    } else {
      setVoiceStatus("idle")
      setCurrentCommand("")
    }
  }

  const getStatusDisplay = () => {
    switch (voiceStatus) {
      case "idle":
        return { text: "Ready for command", color: "text-muted-foreground" }
      case "listening":
        return { text: "Listening...", color: "text-blue-600" }
      case "processing":
        return { text: "Processing command...", color: "text-yellow-600" }
      case "command_executed":
        return { text: "Command executed successfully", color: "text-green-600" }
      case "error":
        return { text: "Error processing command", color: "text-red-600" }
    }
  }

  const getCommandStatusBadge = (status: VoiceCommand["status"]) => {
    switch (status) {
      case "success":
        return <Badge variant="default" className="bg-green-600">Success</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      case "processing":
        return <Badge variant="secondary">Processing</Badge>
    }
  }

  const statusDisplay = getStatusDisplay()

  return (
    <div className="p-6 space-y-6">
      {/* Voice Control Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mic className="h-5 w-5 text-blue-600" />
            Voice Control Center
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Main Voice Button */}
          <div className="flex flex-col items-center gap-4">
            <Button
              size="lg"
              className={`h-20 w-20 rounded-full ${
                isListening 
                  ? "bg-red-600 hover:bg-red-700 animate-pulse" 
                  : voiceSettings.enabled 
                    ? "bg-blue-600 hover:bg-blue-700" 
                    : "bg-gray-400 cursor-not-allowed"
              }`}
              onClick={toggleListening}
              disabled={!voiceSettings.enabled}
            >
              {isListening ? (
                <MicOff className="h-8 w-8 text-white" />
              ) : (
                <Mic className="h-8 w-8 text-white" />
              )}
            </Button>
            
            <div className="text-center">
              <p className={`font-medium ${statusDisplay.color}`}>
                {statusDisplay.text}
              </p>
              {currentCommand && (
                <p className="text-sm text-muted-foreground mt-1">
                  {currentCommand}
                </p>
              )}
            </div>
          </div>

          {/* Audio Level Indicator */}
          {isListening && (
            <div className="space-y-2">
              <Label className="text-sm">Audio Level</Label>
              <Progress value={audioLevel} className="h-2" />
            </div>
          )}

          {/* Voice Settings */}
          <Separator />
          
          <div className="space-y-4">
            <h4 className="font-medium flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Voice Settings
            </h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="voice-enabled" className="text-sm">Enable Voice</Label>
                <Switch
                  id="voice-enabled"
                  checked={voiceSettings.enabled}
                  onCheckedChange={(checked) => 
                    setVoiceSettings({...voiceSettings, enabled: checked})
                  }
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="auto-exec" className="text-sm">Auto Execute</Label>
                <Switch
                  id="auto-exec"
                  checked={voiceSettings.autoExecution}
                  onCheckedChange={(checked) => 
                    setVoiceSettings({...voiceSettings, autoExecution: checked})
                  }
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label className="text-sm">
                Sensitivity: {voiceSettings.sensitivity[0]}%
              </Label>
              <Slider
                value={voiceSettings.sensitivity}
                onValueChange={(value) => 
                  setVoiceSettings({...voiceSettings, sensitivity: value})
                }
                max={100}
                min={0}
                step={1}
                className="w-full"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Command History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5 text-green-600" />
            Command History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-64">
            <div className="space-y-3">
              {commands.map((command) => (
                <div key={command.id} className="p-3 border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <p className="text-sm font-medium">{command.command}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">
                          {command.timestamp}
                        </span>
                        {command.platform && (
                          <>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">
                              {command.platform}
                            </span>
                          </>
                        )}
                        {command.action && (
                          <>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">
                              {command.action}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    {getCommandStatusBadge(command.status)}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Voice Commands Guide */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Supported Voice Commands</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <h5 className="font-medium mb-2">Posting Commands</h5>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Post to Facebook: [content]</li>
                <li>• Upload to YouTube: [title]</li>
                <li>• Schedule post for [time]</li>
                <li>• Post image to [platform]</li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-medium mb-2">Management Commands</h5>
              <ul className="space-y-1 text-muted-foreground">
                <li>• &quot;Check followers on [platform]&quot;</li>
                <li>• &quot;Create new page&quot;</li>
                <li>• &quot;Join group [name]</li>
                <li>• &quot;Delete last post</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}