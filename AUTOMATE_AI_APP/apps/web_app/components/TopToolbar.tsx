"use client"
import { useState, useEffect } from "react"
import { Import, Download, FileText, Moon, Sun, Timer } from "lucide-react"
import { Button } from "./ui/button"
import { Separator } from "./ui/separator"

interface TopToolbarProps {
  onThemeToggle: () => void
  isDarkMode: boolean
}

export function TopToolbar({ onThemeToggle, isDarkMode }: TopToolbarProps) {
  const [timeRemaining, setTimeRemaining] = useState(45) // 45 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => prev > 0 ? prev - 1 : 0)
    }, 60000) // Update every minute

    return () => clearInterval(timer)
  }, [])

  const formatTime = (minutes: number) => {
    const hrs = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hrs > 0) {
      return `${hrs}h ${mins}m`
    }
    return `${mins} mins`
  }

  return (
    <div className="border-b bg-background px-6 py-3 flex items-center justify-between">
      {/* Left side - App branding */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <FileText className="h-5 w-5 text-white" />
        </div>
        <h1 className="text-lg font-medium text-foreground">ZEAIVI-TOOLS-REFLS</h1>
      </div>

      {/* Center - Main actions */}
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="flex items-center gap-2">
          <Import className="h-4 w-4" />
          Import
        </Button>
        <Button variant="outline" size="sm" className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Export
        </Button>
        <Button variant="default" size="sm" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
          <FileText className="h-4 w-4" />
          Create Page
        </Button>
      </div>

      {/* Right side - Timer and theme toggle */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm">
          <Timer className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Expires:</span>
          <span className={`font-medium ${timeRemaining <= 10 ? 'text-destructive' : 'text-foreground'}`}>
            {formatTime(timeRemaining)}
          </span>
        </div>
        
        <Separator orientation="vertical" className="h-6" />
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onThemeToggle}
          className="h-8 w-8 p-0"
        >
          {isDarkMode ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  )
}