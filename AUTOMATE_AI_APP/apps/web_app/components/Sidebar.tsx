"use client"
import { useState } from "react"
import { 
  Users, 
  Mic, 
  Send, 
  Calendar, 
  Settings, 
  BarChart3, 
  Archive, 
  UserPlus,
  Home,
  ChevronLeft,
  ChevronRight
} from "lucide-react"
import { Button } from "./ui/button"
import { cn } from "./ui/utils"

interface SidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

const navigationItems = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "accounts", label: "Accounts", icon: Users },
  { id: "voice", label: "Voice Assistant", icon: Mic },
  { id: "posts", label: "Post Center", icon: Send },
  { id: "scheduler", label: "Scheduler", icon: Calendar },
  { id: "pages", label: "Pages & Groups", icon: UserPlus },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "storage", label: "Backup & Storage", icon: Archive },
  { id: "settings", label: "Settings", icon: Settings },
]

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div className={cn(
      "h-full border-r bg-sidebar flex flex-col transition-all duration-300",
      isCollapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Mic className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-sidebar-foreground">VoicePost Pro</h1>
                <p className="text-xs text-sidebar-foreground/60">Social Media Automation</p>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="h-8 w-8 p-0 text-sidebar-foreground hover:bg-sidebar-accent"
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2">
        <div className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start h-10 text-sidebar-foreground",
                  isActive && "bg-sidebar-accent text-sidebar-accent-foreground",
                  isCollapsed && "px-2"
                )}
                onClick={() => onSectionChange(item.id)}
              >
                <Icon className={cn("h-5 w-5", isCollapsed ? "mx-auto" : "mr-3")} />
                {!isCollapsed && <span>{item.label}</span>}
              </Button>
            )
          })}
        </div>
      </nav>

      {/* User Profile */}
      {!isCollapsed && (
        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">U</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">User Account</p>
              <p className="text-xs text-sidebar-foreground/60 truncate">Free Plan</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}