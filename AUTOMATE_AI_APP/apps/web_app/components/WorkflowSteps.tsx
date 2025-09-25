"use client"
import { useState } from "react"
import { ChevronRight, ChevronDown, Play, Pause, RotateCcw } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible"

interface WorkflowStep {
  id: string
  title: string
  description: string
  duration: string
  status: "completed" | "running" | "pending" | "failed"
  substeps?: string[]
  logs?: string[]
}

interface WorkflowStepsProps {
  workflowType: "voice" | "manual" | "scheduled"
  isRunning?: boolean
  onStart?: () => void
  onPause?: () => void
  onReset?: () => void
}

export function WorkflowSteps({ 
  workflowType, 
  isRunning = false, 
  onStart, 
  onPause, 
  onReset 
}: WorkflowStepsProps) {
  const [expandedSteps, setExpandedSteps] = useState<string[]>([])

  const voiceWorkflow: WorkflowStep[] = [
    {
      id: "voice-capture",
      title: "Voice Capture",
      description: "Capture audio input from microphone",
      duration: "0.5s",
      status: "completed",
      substeps: [
        "Initialize microphone",
        "Start recording",
        "Monitor audio levels",
        "Stop recording on silence"
      ],
      logs: [
        "[00:01] Microphone initialized",
        "[00:02] Recording started",
        "[00:05] Audio captured: 3.2s",
        "[00:06] Recording completed"
      ]
    },
    {
      id: "speech-to-text",
      title: "Speech to Text Conversion",
      description: "Convert audio to text using AI models",
      duration: "1.2s",
      status: "completed",
      substeps: [
        "Audio preprocessing",
        "AI model inference",
        "Text extraction",
        "Confidence scoring"
      ],
      logs: [
        "[00:07] Audio preprocessing started",
        "[00:08] AI model loaded",
        "[00:10] Text extracted: 'Post to Facebook: Just launched our new product!'",
        "[00:11] Confidence: 95%"
      ]
    },
    {
      id: "intent-recognition",
      title: "Intent Recognition",
      description: "Analyze command intent and extract parameters",
      duration: "0.8s",
      status: "running",
      substeps: [
        "Parse command structure",
        "Identify action type",
        "Extract platform",
        "Extract content"
      ],
      logs: [
        "[00:12] Parsing command structure",
        "[00:13] Action identified: POST",
        "[00:14] Platform detected: Facebook",
        "[00:15] Content extracted: 'Just launched our new product!'"
      ]
    },
    {
      id: "content-validation",
      title: "Content Validation",
      description: "Validate content against platform policies",
      duration: "0.5s",
      status: "pending",
      substeps: [
        "Check content length",
        "Scan for prohibited content",
        "Validate formatting",
        "Check media requirements"
      ]
    },
    {
      id: "account-selection",
      title: "Account Selection",
      description: "Select appropriate account for posting",
      duration: "0.3s",
      status: "pending",
      substeps: [
        "Load available accounts",
        "Apply selection rules",
        "Verify permissions",
        "Confirm selection"
      ]
    },
    {
      id: "post-execution",
      title: "Post Execution",
      description: "Execute the post to selected platform",
      duration: "2.1s",
      status: "pending",
      substeps: [
        "Format content for platform",
        "Authenticate with API",
        "Submit post",
        "Verify publication"
      ]
    }
  ]

  const manualWorkflow: WorkflowStep[] = [
    {
      id: "content-input",
      title: "Content Input",
      description: "User enters post content manually",
      duration: "User controlled",
      status: "completed",
      substeps: [
        "Open text editor",
        "Type content",
        "Format text",
        "Validate input"
      ]
    },
    {
      id: "platform-selection",
      title: "Platform Selection",
      description: "User selects target platform",
      duration: "User controlled",
      status: "completed",
      substeps: [
        "Display platform options",
        "User selects platform",
        "Load platform settings",
        "Update UI accordingly"
      ]
    },
    {
      id: "account-selection",
      title: "Account Selection",
      description: "User selects posting account",
      duration: "User controlled",
      status: "running",
      substeps: [
        "Load available accounts",
        "Filter by platform",
        "Display options",
        "User selection"
      ]
    },
    {
      id: "content-preview",
      title: "Content Preview",
      description: "Preview post before publishing",
      duration: "0.2s",
      status: "pending",
      substeps: [
        "Format content",
        "Generate preview",
        "Check character limits",
        "Display preview"
      ]
    },
    {
      id: "post-submission",
      title: "Post Submission",
      description: "Submit post to platform",
      duration: "1.5s",
      status: "pending",
      substeps: [
        "Validate final content",
        "Authenticate API",
        "Submit to platform",
        "Handle response"
      ]
    }
  ]

  const scheduledWorkflow: WorkflowStep[] = [
    {
      id: "content-creation",
      title: "Content Creation",
      description: "Create and format post content",
      duration: "User controlled",
      status: "completed",
      substeps: [
        "Input content",
        "Format text",
        "Add media",
        "Validate content"
      ]
    },
    {
      id: "scheduling-setup",
      title: "Scheduling Setup",
      description: "Configure posting schedule",
      duration: "User controlled",
      status: "completed",
      substeps: [
        "Select date",
        "Set time",
        "Choose timezone",
        "Validate schedule"
      ]
    },
    {
      id: "queue-addition",
      title: "Add to Queue",
      description: "Add post to scheduling queue",
      duration: "0.3s",
      status: "running",
      substeps: [
        "Validate schedule",
        "Generate queue entry",
        "Store in database",
        "Confirm addition"
      ]
    },
    {
      id: "queue-monitoring",
      title: "Queue Monitoring",
      description: "Monitor scheduled posts",
      duration: "Continuous",
      status: "pending",
      substeps: [
        "Check queue status",
        "Monitor time triggers",
        "Handle conflicts",
        "Update status"
      ]
    },
    {
      id: "scheduled-execution",
      title: "Scheduled Execution",
      description: "Execute post at scheduled time",
      duration: "2.0s",
      status: "pending",
      substeps: [
        "Trigger at scheduled time",
        "Load post content",
        "Execute posting",
        "Update status"
      ]
    }
  ]

  const getWorkflow = () => {
    switch (workflowType) {
      case "voice":
        return voiceWorkflow
      case "manual":
        return manualWorkflow
      case "scheduled":
        return scheduledWorkflow
      default:
        return voiceWorkflow
    }
  }

  const toggleStepExpansion = (stepId: string) => {
    setExpandedSteps(prev => 
      prev.includes(stepId) 
        ? prev.filter(id => id !== stepId)
        : [...prev, stepId]
    )
  }

  const workflow = getWorkflow()

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="capitalize">{workflowType} Workflow Steps</CardTitle>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={isRunning ? onPause : onStart}
              className="flex items-center gap-2"
            >
              {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isRunning ? "Pause" : "Start"}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={onReset}
              className="flex items-center gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {workflow.map((step, index) => (
            <Collapsible key={step.id}>
              <div className="border rounded-lg p-4">
                <CollapsibleTrigger
                  onClick={() => toggleStepExpansion(step.id)}
                  className="flex items-center justify-between w-full text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      step.status === "completed" ? "bg-green-100 text-green-700" :
                      step.status === "running" ? "bg-blue-100 text-blue-700" :
                      step.status === "failed" ? "bg-red-100 text-red-700" :
                      "bg-gray-100 text-gray-500"
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-medium">{step.title}</h4>
                      <p className="text-sm text-gray-500">{step.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={
                      step.status === "completed" ? "default" :
                      step.status === "running" ? "secondary" :
                      step.status === "failed" ? "destructive" :
                      "outline"
                    }>
                      {step.status}
                    </Badge>
                    <span className="text-xs text-gray-400">{step.duration}</span>
                    {expandedSteps.includes(step.id) ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </div>
                </CollapsibleTrigger>

                <CollapsibleContent className="mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    {step.substeps && (
                      <div>
                        <h5 className="font-medium text-sm mb-2">Substeps</h5>
                        <ul className="space-y-1">
                          {step.substeps.map((substep, idx) => (
                            <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                              <div className="w-1 h-1 bg-gray-400 rounded-full" />
                              {substep}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {step.logs && (
                      <div>
                        <h5 className="font-medium text-sm mb-2">Execution Logs</h5>
                        <div className="bg-gray-50 p-2 rounded text-xs space-y-1 max-h-32 overflow-y-auto">
                          {step.logs.map((log, idx) => (
                            <div key={idx} className="text-gray-700 font-mono">
                              {log}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CollapsibleContent>
              </div>
            </Collapsible>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}