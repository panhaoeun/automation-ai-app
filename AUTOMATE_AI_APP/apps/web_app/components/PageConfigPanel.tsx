import { useState } from "react"
import { Settings, Layout, Ruler, FileText } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Slider } from "./ui/slider"
import { Switch } from "./ui/switch"
import { Label } from "./ui/label"
import { Button } from "./ui/button"
import { Separator } from "./ui/separator"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible"
import { ChevronDown } from "lucide-react"

export function PageConfigPanel() {
  const [pageSize, setPageSize] = useState("a4")
  const [isLandscape, setIsLandscape] = useState(false)
  const [margins, setMargins] = useState({
    top: [20],
    bottom: [20],
    left: [20],
    right: [20]
  })
  const [layoutPreset, setLayoutPreset] = useState("single")
  const [sectionsOpen, setSectionsOpen] = useState({
    pageSettings: true,
    margins: true,
    layout: true
  })

  const pageSizes = [
    { value: "a4", label: "A4 (210 × 297 mm)" },
    { value: "a3", label: "A3 (297 × 420 mm)" },
    { value: "letter", label: "Letter (8.5 × 11 in)" },
    { value: "legal", label: "Legal (8.5 × 14 in)" },
    { value: "tabloid", label: "Tabloid (11 × 17 in)" },
    { value: "custom", label: "Custom Size" }
  ]

  const layoutPresets = [
    { value: "single", label: "Single Page", description: "One page per sheet" },
    { value: "double", label: "Double Page", description: "Two pages side by side" },
    { value: "booklet", label: "Booklet", description: "Booklet format with folding" },
    { value: "grid", label: "Grid Layout", description: "Multiple pages in grid" }
  ]

  const toggleSection = (section: keyof typeof sectionsOpen) => {
    setSectionsOpen(prev => ({ ...prev, [section]: !prev[section] }))
  }

  return (
    <div className="space-y-4 p-6">
      <div className="flex items-center gap-2 mb-6">
        <Settings className="h-5 w-5 text-blue-600" />
        <h2 className="text-lg font-medium">Page Configuration</h2>
      </div>

      {/* Page Settings */}
      <Collapsible open={sectionsOpen.pageSettings} onOpenChange={() => toggleSection('pageSettings')}>
        <Card>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <CardTitle className="flex items-center justify-between text-base">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-blue-600" />
                  Page Settings
                </div>
                <ChevronDown className={`h-4 w-4 transition-transform ${sectionsOpen.pageSettings ? 'rotate-180' : ''}`} />
              </CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="page-size">Page Size</Label>
                <Select value={pageSize} onValueChange={setPageSize}>
                  <SelectTrigger id="page-size">
                    <SelectValue placeholder="Select page size" />
                  </SelectTrigger>
                  <SelectContent>
                    {pageSizes.map((size) => (
                      <SelectItem key={size.value} value={size.value}>
                        {size.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="orientation" className="text-sm font-medium">
                  Orientation
                </Label>
                <div className="flex items-center gap-3">
                  <span className={`text-sm ${!isLandscape ? 'font-medium' : 'text-muted-foreground'}`}>
                    Portrait
                  </span>
                  <Switch
                    id="orientation"
                    checked={isLandscape}
                    onCheckedChange={setIsLandscape}
                  />
                  <span className={`text-sm ${isLandscape ? 'font-medium' : 'text-muted-foreground'}`}>
                    Landscape
                  </span>
                </div>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Margins */}
      <Collapsible open={sectionsOpen.margins} onOpenChange={() => toggleSection('margins')}>
        <Card>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <CardTitle className="flex items-center justify-between text-base">
                <div className="flex items-center gap-2">
                  <Ruler className="h-4 w-4 text-green-600" />
                  Margins
                </div>
                <ChevronDown className={`h-4 w-4 transition-transform ${sectionsOpen.margins ? 'rotate-180' : ''}`} />
              </CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Top: {margins.top[0]}mm</Label>
                  <Slider
                    value={margins.top}
                    onValueChange={(value) => setMargins(prev => ({ ...prev, top: value }))}
                    max={50}
                    min={0}
                    step={1}
                    className="w-full"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Bottom: {margins.bottom[0]}mm</Label>
                  <Slider
                    value={margins.bottom}
                    onValueChange={(value) => setMargins(prev => ({ ...prev, bottom: value }))}
                    max={50}
                    min={0}
                    step={1}
                    className="w-full"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Left: {margins.left[0]}mm</Label>
                  <Slider
                    value={margins.left}
                    onValueChange={(value) => setMargins(prev => ({ ...prev, left: value }))}
                    max={50}
                    min={0}
                    step={1}
                    className="w-full"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Right: {margins.right[0]}mm</Label>
                  <Slider
                    value={margins.right}
                    onValueChange={(value) => setMargins(prev => ({ ...prev, right: value }))}
                    max={50}
                    min={0}
                    step={1}
                    className="w-full"
                  />
                </div>
              </div>
              
              <Separator />
              
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setMargins({ top: [0], bottom: [0], left: [0], right: [0] })}
                >
                  No Margins
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setMargins({ top: [20], bottom: [20], left: [20], right: [20] })}
                >
                  Standard (20mm)
                </Button>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Layout Presets */}
      <Collapsible open={sectionsOpen.layout} onOpenChange={() => toggleSection('layout')}>
        <Card>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <CardTitle className="flex items-center justify-between text-base">
                <div className="flex items-center gap-2">
                  <Layout className="h-4 w-4 text-purple-600" />
                  Layout Presets
                </div>
                <ChevronDown className={`h-4 w-4 transition-transform ${sectionsOpen.layout ? 'rotate-180' : ''}`} />
              </CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {layoutPresets.map((preset) => (
                  <div
                    key={preset.value}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      layoutPreset === preset.value
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/20'
                        : 'border-border hover:border-blue-300 hover:bg-blue-25'
                    }`}
                    onClick={() => setLayoutPreset(preset.value)}
                  >
                    <div className="font-medium text-sm">{preset.label}</div>
                    <div className="text-xs text-muted-foreground mt-1">{preset.description}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Apply Button */}
      <Button className="w-full bg-blue-600 hover:bg-blue-700">
        Apply Configuration
      </Button>
    </div>
  )
}