"use client"
import { useState } from "react"
import { Mic, MicOff, Activity } from "lucide-react"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { ScrollArea } from "./ui/scroll-area"
import { ProcessFlow } from "./ProcessFlow"
import { Badge } from "./ui/badge"

export function VoiceCommandPanel() {
  const [isListening, setIsListening] = useState(false)
  const [status, setStatus] = useState("Ready for command")
  const [currentProcess, setCurrentProcess] = useState<string | null>(null)
  const [showProcess, setShowProcess] = useState(false)
  
  const recentCommands = [
    { id: 1, command: "Post to Facebook: Just launched our new product!", timestamp: "2 minutes ago", status: "completed" },
    { id: 2, command: "Schedule YouTube video for tomorrow 3 PM", timestamp: "5 minutes ago", status: "processing" },
    { id: 3, command: "Post to all accounts: Happy Monday everyone!", timestamp: "1 hour ago", status: "completed" },
    { id: 4, command: "Schedule Facebook post for Friday 9 AM", timestamp: "2 hours ago", status: "failed" },
    { id: 5, command: "Post to YouTube: Check out our latest tutorial", timestamp: "3 hours ago", status: "completed" }
  ]

  const toggleListening = () => {
    setIsListening(!isListening)
    if (!isListening) {
      setStatus("Listening...")
      setCurrentProcess("voice-input")
      setShowProcess(true)
      // Simulate process progression
      setTimeout(() => setCurrentProcess("voice-processing"), 2000)
      setTimeout(() => setCurrentProcess("content-extraction"), 4000)
      setTimeout(() => setCurrentProcess("platform-detection"), 6000)
      setTimeout(() => setCurrentProcess("execution"), 8000)
      setTimeout(() => {
        setIsListening(false)
        setStatus("Ready for command")
        setShowProcess(false)
        setCurrentProcess(null)
      }, 10000)
    } else {
      setStatus("Ready for command")
      setShowProcess(false)
      setCurrentProcess(null)
    }
  }

  return (
    <div className="bg-gray-50 p-6 h-full flex flex-col">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-gray-900 flex items-center gap-2">
            <Mic className="h-5 w-5 text-blue-600" />
            Voice Commands
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <div className="mb-6">
            <Button
              onClick={toggleListening}
              size="lg"
              className={`w-24 h-24 rounded-full ${
                isListening 
                  ? "bg-red-500 hover:bg-red-600 animate-pulse" 
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {isListening ? (
                <MicOff className="h-8 w-8 text-white" />
              ) : (
                <Mic className="h-8 w-8 text-white" />
              )}
            </Button>
          </div>
          
          <p className={`text-lg ${isListening ? "text-red-600" : "text-gray-600"}`}>
            {status}
          </p>
          
          {isListening && (
            <div className="mt-4 flex justify-center gap-1">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Process Flow */}
      {showProcess && currentProcess && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-gray-900 flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-600" />
              Voice Processing
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ProcessFlow processType="voice" currentStep={currentProcess} />
          </CardContent>
        </Card>
      )}

      <Card className="flex-1">
        <CardHeader>
          <CardTitle className="text-gray-900">Recent Commands</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-64">
            <div className="space-y-3">
              {recentCommands.map((command) => (
                <div key={command.id} className="p-3 bg-white rounded-lg border border-gray-200">
                  <div className="flex items-start justify-between mb-1">
                    <p className="text-sm text-gray-900 flex-1">{command.command}</p>
                    <Badge 
                      variant={
                        command.status === "completed" ? "default" :
                        command.status === "processing" ? "secondary" :
                        "destructive"
                      }
                      className="text-xs ml-2"
                    >
                      {command.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-500">{command.timestamp}</p>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}