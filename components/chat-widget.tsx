"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { X, Send, MessageCircle } from "lucide-react"
import Image from "next/image"

const suggestedPrompts = [
  "How does ECA work?",
  "What channels are supported?",
  "Show me pricing options",
  "Book a demo",
  "What integrations do you support?",
  "Tell me about your analytics",
]

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm the Emosight AI assistant. How can I help you learn about our conversational AI platform?",
      isBot: true,
    },
  ])
  const [inputValue, setInputValue] = useState("")

  const sendMessage = () => {
    if (!inputValue.trim()) return

    const newMessage = {
      id: messages.length + 1,
      text: inputValue,
      isBot: false,
    }

    setMessages([...messages, newMessage])
    setInputValue("")

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: "Thanks for your question! I'd be happy to help you learn more about ECA. Would you like to book a demo or explore our capabilities?",
        isBot: true,
      }
      setMessages((prev) => [...prev, botResponse])
    }, 1000)
  }

  const handleSuggestedPrompt = (prompt: string) => {
    setInputValue(prompt)
  }

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-primary text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
        >
          <MessageCircle className="h-6 w-6 group-hover:scale-110 transition-transform" />
        </button>
      )}

      {isOpen && (
        <div className="fixed top-0 right-0 h-full w-full max-w-sm lg:max-w-md xl:max-w-lg z-50 pointer-events-auto">
          <div className="h-full glass border-l border-border shadow-2xl flex flex-col backdrop-blur-xl bg-background/80">
            {/* Header */}
            <div className="glass border-b border-border p-4 flex items-center justify-between backdrop-blur-xl bg-background/90">
              <div className="flex items-center gap-3">
                <Image src="/images/emosight.png" alt="Emosight" width={32} height={32} className="w-8 h-8" />
                <div>
                  <h3 className="font-semibold text-sm">Emosight AI Assistant</h3>
                  <p className="text-xs text-muted-foreground">Online now</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="hover:bg-foreground hover:text-background"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}>
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-lg text-sm ${
                      message.isBot ? "bg-muted text-foreground" : "bg-primary text-white"
                    }`}
                  >
                    <p>{message.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border p-3 backdrop-blur-xl bg-background/90">
              <div className="mb-3">
                <p className="text-xs font-medium text-muted-foreground mb-2">Suggested prompts:</p>
                <div className="flex flex-wrap gap-1">
                  {suggestedPrompts.slice(0, 3).map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestedPrompt(prompt)}
                      className="text-xs px-2 py-1 bg-muted hover:bg-muted/80 rounded-md transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                />
                <Button onClick={sendMessage} size="sm" className="bg-primary text-white hover:bg-primary/90">
                  <Send className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
