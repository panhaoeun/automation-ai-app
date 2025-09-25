import { Monitor, Smartphone, Wifi, WifiOff, HardDrive, Shield } from "lucide-react"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"

interface FooterProps {
  emulatorStatus: {
    ldplayer: boolean
    phone: boolean
  }
  storageInfo: {
    used: number
    total: number
  }
}

export function Footer({ emulatorStatus, storageInfo }: FooterProps) {
  const storagePercentage = (storageInfo.used / storageInfo.total) * 100

  return (
    <div className="border-t bg-muted/20 px-6 py-3 flex items-center justify-between text-sm">
      {/* Left - Emulator Status */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Monitor className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">LDPlayer:</span>
          <Badge variant={emulatorStatus.ldplayer ? "default" : "secondary"} className="text-xs">
            {emulatorStatus.ldplayer ? (
              <>
                <Wifi className="h-3 w-3 mr-1" />
                Connected
              </>
            ) : (
              <>
                <WifiOff className="h-3 w-3 mr-1" />
                Offline
              </>
            )}
          </Badge>
          {emulatorStatus.ldplayer && (
            <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
              Manage
            </Button>
          )}
        </div>

        <div className="w-px h-4 bg-border"></div>

        <div className="flex items-center gap-2">
          <Smartphone className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Phone:</span>
          <Badge variant={emulatorStatus.phone ? "default" : "secondary"} className="text-xs">
            {emulatorStatus.phone ? (
              <>
                <Shield className="h-3 w-3 mr-1" />
                Rooted
              </>
            ) : (
              <>
                <WifiOff className="h-3 w-3 mr-1" />
                Offline
              </>
            )}
          </Badge>
          {emulatorStatus.phone && (
            <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
              Sync
            </Button>
          )}
        </div>
      </div>

      {/* Center - Storage Info */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <HardDrive className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Storage:</span>
          <span className="font-medium">
            {storageInfo.used}GB / {storageInfo.total}GB
          </span>
          <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all ${
                storagePercentage > 80 ? 'bg-red-500' : 
                storagePercentage > 60 ? 'bg-yellow-500' : 
                'bg-green-500'
              }`}
              style={{ width: `${storagePercentage}%` }}
            />
          </div>
        </div>

        <div className="w-px h-4 bg-border"></div>

        <div className="text-muted-foreground">
          Auto Backup: <span className="text-green-600 font-medium">Enabled</span>
        </div>
      </div>

      {/* Right - Version Info */}
      <div className="flex items-center gap-4">
        <div className="text-muted-foreground">
          Version 2.4.1
        </div>
        <div className="w-px h-4 bg-border"></div>
        <div className="text-muted-foreground">
          © 2024 VoicePost Pro
        </div>
      </div>
    </div>
  )
}