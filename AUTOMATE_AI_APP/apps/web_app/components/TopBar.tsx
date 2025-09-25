import { Bell, User, Wifi, WifiOff, Smartphone, Monitor } from "lucide-react"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Avatar, AvatarFallback } from "./ui/avatar"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "./ui/dropdown-menu"

interface TopBarProps {
  currentSection: string
  emulatorStatus: {
    ldplayer: boolean
    phone: boolean
  }
  onThemeToggle: () => void
  isDarkMode: boolean
}

export function TopBar({ currentSection, emulatorStatus, onThemeToggle, isDarkMode }: TopBarProps) {
  const getSectionTitle = (section: string) => {
    const titles: Record<string, string> = {
      dashboard: "Dashboard",
      accounts: "Account Management",
      voice: "Voice Assistant",
      posts: "Post Center",
      scheduler: "Scheduler",
      pages: "Pages & Groups",
      analytics: "Analytics & Monitoring",
      storage: "Backup & Storage",
      settings: "Settings"
    }
    return titles[section] || "VoicePost Pro"
  }

  return (
    <div className="h-16 border-b bg-background flex items-center justify-between px-6">
      {/* Left - Current Section */}
      <div>
        <h1 className="text-xl font-semibold">{getSectionTitle(currentSection)}</h1>
        <p className="text-sm text-muted-foreground">Manage your social media automation</p>
      </div>

      {/* Right - Status & Profile */}
      <div className="flex items-center gap-4">
        {/* Emulator Status */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Monitor className="h-4 w-4 text-muted-foreground" />
            <Badge variant={emulatorStatus.ldplayer ? "default" : "secondary"} className="text-xs">
              {emulatorStatus.ldplayer ? (
                <>
                  <Wifi className="h-3 w-3 mr-1" />
                  LD Connected
                </>
              ) : (
                <>
                  <WifiOff className="h-3 w-3 mr-1" />
                  LD Offline
                </>
              )}
            </Badge>
          </div>
          
          <div className="flex items-center gap-1">
            <Smartphone className="h-4 w-4 text-muted-foreground" />
            <Badge variant={emulatorStatus.phone ? "default" : "secondary"} className="text-xs">
              {emulatorStatus.phone ? (
                <>
                  <Wifi className="h-3 w-3 mr-1" />
                  Phone Connected
                </>
              ) : (
                <>
                  <WifiOff className="h-3 w-3 mr-1" />
                  Phone Offline
                </>
              )}
            </Badge>
          </div>
        </div>

        {/* Notifications */}
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-5 w-5" />
          <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs bg-red-500">
            3
          </Badge>
        </Button>

        {/* User Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2 h-10">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-blue-600 text-white">VP</AvatarFallback>
              </Avatar>
              <div className="text-left">
                <p className="text-sm font-medium">VoicePost User</p>
                <p className="text-xs text-muted-foreground">Free Plan</p>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              Profile Settings
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onThemeToggle}>
              <Monitor className="mr-2 h-4 w-4" />
              Toggle Theme
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}