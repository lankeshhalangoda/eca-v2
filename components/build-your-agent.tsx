"use client"

import type React from "react"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus, MessageSquare, Zap, Settings, ArrowRight } from "lucide-react"

const nodeTypes = [
  { id: "welcome", label: "Welcome Message", icon: MessageSquare, color: "bg-blue-500" },
  { id: "condition", label: "Condition", icon: Settings, color: "bg-purple-500" },
  { id: "action", label: "Action", icon: Zap, color: "bg-green-500" },
  { id: "response", label: "Response", icon: MessageSquare, color: "bg-orange-500" },
]

export function BuildYourAgentSection() {
  const [draggedNode, setDraggedNode] = useState<string | null>(null)
  const [canvasNodes, setCanvasNodes] = useState([
    { id: "start", type: "welcome", x: 100, y: 100, label: "Welcome Message" },
  ])

  const handleDragStart = (nodeType: string) => {
    setDraggedNode(nodeType)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    if (!draggedNode) return

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newNode = {
      id: `node-${Date.now()}`,
      type: draggedNode,
      x: x - 50,
      y: y - 25,
      label: nodeTypes.find((n) => n.id === draggedNode)?.label || "Node",
    }

    setCanvasNodes([...canvasNodes, newNode])
    setDraggedNode(null)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  return (
    <section id="build-your-agent" className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20">
            No-Code Builder
          </Badge>
          <h2 className="text-4xl font-bold mb-6 text-balance">Build your own agent—no code</h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto text-pretty">
            Design sophisticated conversation flows with our intuitive drag-and-drop interface. Create complex logic,
            conditional responses, and automated workflows without writing a single line of code. Perfect for business
            users who want to customize their AI agent's behavior and responses.
          </p>
        </div>

        <div className="glass rounded-xl p-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Node Palette */}
            <div className="space-y-4">
              <h3 className="font-semibold mb-4">Drag & Drop Components</h3>
              {nodeTypes.map((nodeType) => (
                <div
                  key={nodeType.id}
                  draggable
                  onDragStart={() => handleDragStart(nodeType.id)}
                  className="flex items-center gap-3 p-3 glass rounded-lg cursor-grab hover:shadow-md transition-all"
                >
                  <div className={`p-2 rounded-lg ${nodeType.color}`}>
                    <nodeType.icon className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm font-medium">{nodeType.label}</span>
                </div>
              ))}
            </div>

            {/* Canvas */}
            <div className="lg:col-span-3">
              <div
                className="relative w-full h-96 bg-muted/20 rounded-lg border-2 border-dashed border-muted-foreground/20 overflow-hidden"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
              >
                {canvasNodes.map((node) => {
                  const nodeType = nodeTypes.find((n) => n.id === node.type)
                  return (
                    <div
                      key={node.id}
                      className="absolute flex items-center gap-2 p-2 glass rounded-lg shadow-sm"
                      style={{ left: node.x, top: node.y }}
                    >
                      {nodeType && (
                        <div className={`p-1 rounded ${nodeType.color}`}>
                          <nodeType.icon className="h-3 w-3 text-white" />
                        </div>
                      )}
                      <span className="text-xs font-medium">{node.label}</span>
                    </div>
                  )
                })}

                {canvasNodes.length === 1 && (
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <Plus className="h-8 w-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Drag components here to build your conversation flow</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center mt-6">
                <div className="text-sm text-muted-foreground">
                  {canvasNodes.length} component{canvasNodes.length !== 1 ? "s" : ""} added
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm">
                    Preview Flow
                  </Button>
                  <Button
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-300"
                  >
                    Deploy Agent <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
