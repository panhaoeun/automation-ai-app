import { CheckCircle, Circle, Clock, Mic, Edit, Send, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"

interface ProcessStep {
  id: string
  title: string
  description: string
  status: "completed" | "active" | "pending" | "skipped"
  icon: React.ReactNode
}

interface ProcessFlowProps {
  currentStep?: string
  processType: "voice" | "manual" | "scheduled"
}

export function ProcessFlow({ currentStep = "voice-input", processType }: ProcessFlowProps) {
  const voiceSteps: ProcessStep[] = [
    {
      id: "voice-input",
      title: "Voice Input",
      description: "Speak your command",
      status: currentStep === "voice-input" ? "active" : "completed",
      icon: <Mic className="h-4 w-4" />
    },
    {
      id: "voice-processing",
      title: "Processing",
      description: "Converting speech to text",
      status: currentStep === "voice-processing" ? "active" : currentStep === "voice-input" ? "pending" : "completed",
      icon: <Circle className="h-4 w-4" />
    },
    {
      id: "content-extraction",
      title: "Content Extraction",
      description: "Analyzing command and content",
      status: currentStep === "content-extraction" ? "active" : ["voice-input", "voice-processing"].includes(currentStep) ? "pending" : "completed",
      icon: <Edit className="h-4 w-4" />
    },
    {
      id: "platform-detection",
      title: "Platform Detection",
      description: "Identifying target platform",
      status: currentStep === "platform-detection" ? "active" : ["voice-input", "voice-processing", "content-extraction"].includes(currentStep) ? "pending" : "completed",
      icon: <Send className="h-4 w-4" />
    },
    {
      id: "execution",
      title: "Execution",
      description: "Posting content",
      status: currentStep === "execution" ? "active" : "pending",
      icon: <CheckCircle className="h-4 w-4" />
    }
  ]

  const manualSteps: ProcessStep[] = [
    {
      id: "content-input",
      title: "Content Input",
      description: "Enter your post content",
      status: currentStep === "content-input" ? "active" : "completed",
      icon: <Edit className="h-4 w-4" />
    },
    {
      id: "platform-selection",
      title: "Platform Selection",
      description: "Choose target platform",
      status: currentStep === "platform-selection" ? "active" : currentStep === "content-input" ? "pending" : "completed",
      icon: <Send className="h-4 w-4" />
    },
    {
      id: "account-selection",
      title: "Account Selection",
      description: "Select account to post from",
      status: currentStep === "account-selection" ? "active" : ["content-input", "platform-selection"].includes(currentStep) ? "pending" : "completed",
      icon: <Circle className="h-4 w-4" />
    },
    {
      id: "posting",
      title: "Post Now",
      description: "Publishing content",
      status: currentStep === "posting" ? "active" : "pending",
      icon: <CheckCircle className="h-4 w-4" />
    }
  ]

  const scheduledSteps: ProcessStep[] = [
    {
      id: "content-creation",
      title: "Content Creation",
      description: "Create your post content",
      status: currentStep === "content-creation" ? "active" : "completed",
      icon: <Edit className="h-4 w-4" />
    },
    {
      id: "platform-account",
      title: "Platform & Account",
      description: "Select platform and account",
      status: currentStep === "platform-account" ? "active" : currentStep === "content-creation" ? "pending" : "completed",
      icon: <Send className="h-4 w-4" />
    },
    {
      id: "scheduling",
      title: "Schedule Time",
      description: "Set date and time",
      status: currentStep === "scheduling" ? "active" : ["content-creation", "platform-account"].includes(currentStep) ? "pending" : "completed",
      icon: <Calendar className="h-4 w-4" />
    },
    {
      id: "queue",
      title: "Added to Queue",
      description: "Post scheduled successfully",
      status: currentStep === "queue" ? "active" : "pending",
      icon: <Clock className="h-4 w-4" />
    },
    {
      id: "auto-posting",
      title: "Auto Posting",
      description: "Publishing at scheduled time",
      status: currentStep === "auto-posting" ? "active" : "pending",
      icon: <CheckCircle className="h-4 w-4" />
    }
  ]

  const getSteps = () => {
    switch (processType) {
      case "voice":
        return voiceSteps
      case "manual":
        return manualSteps
      case "scheduled":
        return scheduledSteps
      default:
        return voiceSteps
    }
  }

  const getProcessTitle = () => {
    switch (processType) {
      case "voice":
        return "Voice Command Process"
      case "manual":
        return "Manual Post Process"
      case "scheduled":
        return "Scheduled Post Process"
      default:
        return "Process Flow"
    }
  }

  const steps = getSteps()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{getProcessTitle()}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center gap-4">
              {/* Step indicator */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                step.status === "completed" 
                  ? "bg-green-100 border-green-500 text-green-600"
                  : step.status === "active"
                  ? "bg-blue-100 border-blue-500 text-blue-600 animate-pulse"
                  : step.status === "skipped"
                  ? "bg-gray-100 border-gray-300 text-gray-400"
                  : "bg-gray-50 border-gray-300 text-gray-400"
              }`}>
                {step.status === "completed" ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  step.icon
                )}
              </div>

              {/* Connecting line */}
              {index < steps.length - 1 && (
                <div className={`absolute left-4 mt-8 w-0.5 h-6 ${
                  step.status === "completed" ? "bg-green-300" : "bg-gray-200"
                }`} style={{ marginLeft: '16px' }} />
              )}

              {/* Step content */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className={`font-medium ${
                    step.status === "active" ? "text-blue-600" : 
                    step.status === "completed" ? "text-green-600" :
                    "text-gray-600"
                  }`}>
                    {step.title}
                  </h4>
                  <Badge variant={
                    step.status === "completed" ? "default" :
                    step.status === "active" ? "secondary" :
                    "outline"
                  } className="text-xs">
                    {step.status}
                  </Badge>
                </div>
                <p className="text-sm text-gray-500">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}