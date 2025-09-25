import { useState } from "react"
import { Folder, FolderOpen, File, ChevronRight, ChevronDown, Check, Download } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { ScrollArea } from "./ui/scroll-area"
import { Badge } from "./ui/badge"

interface FileNode {
  id: string
  name: string
  type: "folder" | "file"
  children?: FileNode[]
  selected?: boolean
  size?: string
  modified?: string
}

export function FileDirectoryPanel() {
  const [expandedFolders, setExpandedFolders] = useState<string[]>(["lambda", "lambda-tools", "lambda-tools-refls"])
  const [selectedNode, setSelectedNode] = useState<string>("lambda-tools-refls-export")

  const fileTree: FileNode[] = [
    {
      id: "lambda",
      name: "LAMBDA",
      type: "folder",
      children: [
        {
          id: "lambda-tools",
          name: "LAMBDA-TOOLS",
          type: "folder",
          children: [
            {
              id: "lambda-tools-refls",
              name: "LAMBDA-TOOLS-REFLS",
              type: "folder",
              children: [
                {
                  id: "lambda-tools-refls-export",
                  name: "LAMBDA-TOOLS-REFLS-EXPORT",
                  type: "folder",
                  selected: true,
                  children: [
                    {
                      id: "pdf-pages",
                      name: "pdf-pages",
                      type: "folder",
                      children: [
                        { id: "page1", name: "page_001.pdf", type: "file", size: "2.4 MB", modified: "2h ago" },
                        { id: "page2", name: "page_002.pdf", type: "file", size: "1.8 MB", modified: "2h ago" },
                        { id: "page3", name: "page_003.pdf", type: "file", size: "2.1 MB", modified: "1h ago" },
                      ]
                    },
                    {
                      id: "templates",
                      name: "templates",
                      type: "folder",
                      children: [
                        { id: "template1", name: "default.template", type: "file", size: "856 KB", modified: "1d ago" },
                        { id: "template2", name: "custom.template", type: "file", size: "1.2 MB", modified: "3d ago" },
                      ]
                    },
                    { id: "config", name: "config.json", type: "file", size: "4 KB", modified: "30m ago" },
                    { id: "export-log", name: "export.log", type: "file", size: "12 KB", modified: "5m ago" },
                  ]
                },
                { id: "settings", name: "settings.ini", type: "file", size: "2 KB", modified: "1d ago" },
                { id: "readme", name: "README.md", type: "file", size: "8 KB", modified: "1w ago" },
              ]
            },
            {
              id: "lambda-tools-backup",
              name: "LAMBDA-TOOLS-BACKUP",
              type: "folder",
              children: [
                { id: "backup1", name: "backup_20241201.zip", type: "file", size: "45 MB", modified: "2d ago" },
                { id: "backup2", name: "backup_20241130.zip", type: "file", size: "42 MB", modified: "3d ago" },
              ]
            }
          ]
        },
        {
          id: "lambda-docs",
          name: "LAMBDA-DOCS",
          type: "folder",
          children: [
            { id: "doc1", name: "user-manual.pdf", type: "file", size: "15 MB", modified: "1w ago" },
            { id: "doc2", name: "api-reference.pdf", type: "file", size: "8 MB", modified: "2w ago" },
          ]
        }
      ]
    }
  ]

  const toggleFolder = (folderId: string) => {
    setExpandedFolders(prev =>
      prev.includes(folderId)
        ? prev.filter(id => id !== folderId)
        : [...prev, folderId]
    )
  }

  const selectNode = (nodeId: string) => {
    setSelectedNode(nodeId)
  }

  const renderNode = (node: FileNode, level: number = 0) => {
    const isExpanded = expandedFolders.includes(node.id)
    const isSelected = selectedNode === node.id
    const paddingLeft = level * 16

    return (
      <div key={node.id}>
        <div
          className={`flex items-center gap-2 py-1 px-2 rounded cursor-pointer transition-colors ${
            isSelected
              ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
              : 'hover:bg-muted/50'
          }`}
          style={{ paddingLeft: `${paddingLeft + 8}px` }}
          onClick={() => {
            if (node.type === "folder") {
              toggleFolder(node.id)
            }
            selectNode(node.id)
          }}
        >
          {node.type === "folder" && (
            <div className="w-4 h-4 flex items-center justify-center">
              {isExpanded ? (
                <ChevronDown className="h-3 w-3" />
              ) : (
                <ChevronRight className="h-3 w-3" />
              )}
            </div>
          )}
          
          {node.type === "folder" ? (
            isExpanded ? (
              <FolderOpen className="h-4 w-4 text-blue-600" />
            ) : (
              <Folder className="h-4 w-4 text-blue-600" />
            )
          ) : (
            <File className="h-4 w-4 text-gray-600" />
          )}

          <span className="flex-1 text-sm">{node.name}</span>

          {isSelected && (
            <Check className="h-4 w-4 text-blue-600" />
          )}

          {node.type === "file" && node.size && (
            <span className="text-xs text-muted-foreground">{node.size}</span>
          )}
        </div>

        {node.type === "folder" && isExpanded && node.children && (
          <div>
            {node.children.map(child => renderNode(child, level + 1))}
          </div>
        )}
      </div>
    )
  }

  const getSelectedNodeDetails = () => {
    const findNode = (nodes: FileNode[], id: string): FileNode | null => {
      for (const node of nodes) {
        if (node.id === id) return node
        if (node.children) {
          const found = findNode(node.children, id)
          if (found) return found
        }
      }
      return null
    }
    return findNode(fileTree, selectedNode)
  }

  const selectedDetails = getSelectedNodeDetails()

  return (
    <div className="h-full flex flex-col">
      <Card className="flex-1 flex flex-col">
        <CardHeader className="flex-shrink-0">
          <CardTitle className="flex items-center justify-between text-base">
            <div className="flex items-center gap-2">
              <Folder className="h-4 w-4 text-blue-600" />
              File Directory
            </div>
            {selectedDetails && (
              <Badge variant="secondary" className="text-xs">
                {selectedDetails.type === "folder" ? "Folder" : "File"} Selected
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col p-0">
          <ScrollArea className="flex-1 px-4">
            <div className="space-y-1 pb-4">
              {fileTree.map(node => renderNode(node))}
            </div>
          </ScrollArea>

          {selectedDetails && (
            <div className="border-t p-4 bg-muted/20">
              <div className="space-y-2">
                <div className="font-medium text-sm">Selected: {selectedDetails.name}</div>
                {selectedDetails.type === "file" && selectedDetails.size && (
                  <div className="text-xs text-muted-foreground">
                    Size: {selectedDetails.size}
                    {selectedDetails.modified && ` • Modified: ${selectedDetails.modified}`}
                  </div>
                )}
                <div className="flex gap-2 pt-2">
                  <Button size="sm" className="flex items-center gap-2 bg-green-600 hover:bg-green-700">
                    <Download className="h-3 w-3" />
                    Export Selected
                  </Button>
                  {selectedDetails.type === "folder" && (
                    <Button variant="outline" size="sm">
                      Export All
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}