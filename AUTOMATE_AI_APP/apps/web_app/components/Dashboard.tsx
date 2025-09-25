import { Activity, Users, Calendar, TrendingUp, Facebook, Youtube, Clock, CheckCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Progress } from "./ui/progress"

export function Dashboard() {
  const stats = {
    totalPosts: 156,
    scheduledPosts: 12,
    totalFollowers: 21200,
    monthlyGrowth: 15.2
  }

  const recentActivity = [
    { id: 1, action: "Posted to Facebook", account: "My Facebook Page", time: "2 min ago", status: "success" },
    { id: 2, action: "Scheduled YouTube video", account: "Tech Channel", time: "5 min ago", status: "pending" },
    { id: 3, action: "Voice command executed", account: "Personal FB", time: "10 min ago", status: "success" },
    { id: 4, action: "Created new Facebook page", account: "Business Page", time: "1 hour ago", status: "success" }
  ]

  const accountStatus = [
    { platform: "Facebook", accounts: 2, active: 1, followers: 12950 },
    { platform: "YouTube", accounts: 2, active: 2, followers: 8250 }
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPosts}</div>
            <p className="text-xs text-muted-foreground">+12 this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled Posts</CardTitle>
            <Clock className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.scheduledPosts}</div>
            <p className="text-xs text-muted-foreground">Next in 2 hours</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Followers</CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.totalFollowers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all platforms</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Growth</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">+{stats.monthlyGrowth}%</div>
            <p className="text-xs text-muted-foreground">Above average</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.status === "success" ? "bg-green-500" : 
                    activity.status === "pending" ? "bg-yellow-500" : 
                    "bg-red-500"
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{activity.action}</p>
                    <p className="text-xs text-muted-foreground truncate">{activity.account}</p>
                  </div>
                  <div className="text-xs text-muted-foreground">{activity.time}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Account Status */}
        <Card>
          <CardHeader>
            <CardTitle>Account Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {accountStatus.map((platform) => (
                <div key={platform.platform} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {platform.platform === "Facebook" ? (
                        <Facebook className="h-4 w-4 text-blue-600" />
                      ) : (
                        <Youtube className="h-4 w-4 text-red-600" />
                      )}
                      <span className="font-medium">{platform.platform}</span>
                    </div>
                    <Badge variant={platform.active === platform.accounts ? "default" : "secondary"}>
                      {platform.active}/{platform.accounts} Active
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {platform.followers.toLocaleString()} followers
                  </div>
                  <Progress 
                    value={(platform.active / platform.accounts) * 100} 
                    className="h-2" 
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            <div className="p-4 border rounded-lg text-center hover:bg-muted/50 cursor-pointer transition-colors">
              <Activity className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <p className="text-sm font-medium">Start Voice Command</p>
            </div>
            <div className="p-4 border rounded-lg text-center hover:bg-muted/50 cursor-pointer transition-colors">
              <Calendar className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <p className="text-sm font-medium">Schedule Post</p>
            </div>
            <div className="p-4 border rounded-lg text-center hover:bg-muted/50 cursor-pointer transition-colors">
              <Users className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <p className="text-sm font-medium">Manage Accounts</p>
            </div>
            <div className="p-4 border rounded-lg text-center hover:bg-muted/50 cursor-pointer transition-colors">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <p className="text-sm font-medium">View Analytics</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}