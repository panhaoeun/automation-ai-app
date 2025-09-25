import { useState } from "react"
import { Activity, TrendingUp, Clock, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { ProcessFlow } from "./ProcessFlow"
import { WorkflowSteps } from "./WorkflowSteps"
import { Badge } from "./ui/badge"

interface ProcessStats {
  totalCommands: number
  successfulPosts: number
  scheduledPosts: number
  failedAttempts: number
}

interface ActiveProcess {
  id: string
  type: "voice" | "manual" | "scheduled"
  currentStep: string
  content: string
  platform: string
  status: "processing" | "completed" | "failed"
  startTime: string
}

export function ProcessDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [workflowStates, setWorkflowStates] = useState({
    voice: false,
    manual: false,
    scheduled: false
  })

  const handleWorkflowStart = (type: "voice" | "manual" | "scheduled") => {
    setWorkflowStates(prev => ({ ...prev, [type]: true }))
  }

  const handleWorkflowPause = (type: "voice" | "manual" | "scheduled") => {
    setWorkflowStates(prev => ({ ...prev, [type]: false }))
  }

  const handleWorkflowReset = (type: "voice" | "manual" | "scheduled") => {
    setWorkflowStates(prev => ({ ...prev, [type]: false }))
  }
  
  const stats: ProcessStats = {
    totalCommands: 127,
    successfulPosts: 118,
    scheduledPosts: 23,
    failedAttempts: 9
  }

  const activeProcesses: ActiveProcess[] = [
    {
      id: "1",
      type: "voice",
      currentStep: "voice-processing",
      content: "Just launched our new product feature!",
      platform: "Facebook",
      status: "processing",
      startTime: "2 minutes ago"
    },
    {
      id: "2",
      type: "scheduled",
      currentStep: "queue",
      content: "Weekly team update and achievements",
      platform: "LinkedIn", 
      status: "completed",
      startTime: "5 minutes ago"
    },
    {
      id: "3",
      type: "manual",
      currentStep: "account-selection",
      content: "Check out our latest tutorial video",
      platform: "YouTube",
      status: "processing",
      startTime: "1 minute ago"
    }
  ]

  const recentActivity = [
    { id: "1", action: "Voice command processed", result: "Posted to Facebook", time: "2 min ago", status: "success" },
    { id: "2", action: "Manual post created", result: "Posted to YouTube", time: "5 min ago", status: "success" },
    { id: "3", action: "Scheduled post executed", result: "Posted to LinkedIn", time: "10 min ago", status: "success" },
    { id: "4", action: "Voice command failed", result: "Invalid platform", time: "15 min ago", status: "failed" },
    { id: "5", action: "Schedule created", result: "Added to queue", time: "20 min ago", status: "pending" }
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Commands</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCommands}</div>
            <p className="text-xs text-muted-foreground">+12% from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Successful Posts</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.successfulPosts}</div>
            <p className="text-xs text-muted-foreground">92.9% success rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Scheduled Posts</CardTitle>
            <Clock className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.scheduledPosts}</div>
            <p className="text-xs text-muted-foreground">In queue</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Failed Attempts</CardTitle>
            <TrendingUp className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.failedAttempts}</div>
            <p className="text-xs text-muted-foreground">-3% from last week</p>
          </CardContent>
        </Card>
      </div>

      {/* Process Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="voice">Voice Process</TabsTrigger>
          <TabsTrigger value="manual">Manual Process</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled Process</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Active Processes */}
            <Card>
              <CardHeader>
                <CardTitle>Active Processes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeProcesses.map((process) => (
                    <div key={process.id} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant={process.type === "voice" ? "default" : process.type === "manual" ? "secondary" : "outline"}>
                          {process.type}
                        </Badge>
                        <Badge variant={process.status === "completed" ? "default" : process.status === "processing" ? "secondary" : "destructive"}>
                          {process.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-900 mb-1">{process.content}</p>
                      <p className="text-xs text-gray-500">{process.platform} • {process.startTime}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-3 p-2">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.status === "success" ? "bg-green-500" :
                        activity.status === "failed" ? "bg-red-500" :
                        "bg-yellow-500"
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm">{activity.action}</p>
                        <p className="text-xs text-gray-500">{activity.result}</p>
                      </div>
                      <span className="text-xs text-gray-400">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="voice" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <ProcessFlow processType="voice" currentStep="voice-processing" />
            <WorkflowSteps 
              workflowType="voice" 
              isRunning={workflowStates.voice}
              onStart={() => handleWorkflowStart("voice")}
              onPause={() => handleWorkflowPause("voice")}
              onReset={() => handleWorkflowReset("voice")}
            />
          </div>
        </TabsContent>

        <TabsContent value="manual" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <ProcessFlow processType="manual" currentStep="account-selection" />
            <WorkflowSteps 
              workflowType="manual"
              isRunning={workflowStates.manual}
              onStart={() => handleWorkflowStart("manual")}
              onPause={() => handleWorkflowPause("manual")}
              onReset={() => handleWorkflowReset("manual")}
            />
          </div>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <ProcessFlow processType="scheduled" currentStep="queue" />
            <WorkflowSteps 
              workflowType="scheduled"
              isRunning={workflowStates.scheduled}
              onStart={() => handleWorkflowStart("scheduled")}
              onPause={() => handleWorkflowPause("scheduled")}
              onReset={() => handleWorkflowReset("scheduled")}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}