"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  MessageSquare,
  Send,
  Bot,
  User,
  Brain,
  Radar,
  Fish,
  BarChart3,
  Lightbulb,
  Clock,
  Bookmark,
  Download,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Mic,
  Paperclip,
  Settings,
} from "lucide-react"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
  category?: "memory-ai" | "risk-radar" | "translator" | "analytics" | "general"
  attachments?: string[]
}

interface SuggestedQuery {
  text: string
  category: string
  icon: any
}

const suggestedQueries: SuggestedQuery[] = [
  {
    text: "What are the current coral bleaching risks in the Pacific?",
    category: "Risk Radar",
    icon: Radar,
  },
  {
    text: "Show me the cause-effect chain for recent temperature anomalies",
    category: "Memory AI",
    icon: Brain,
  },
  {
    text: "How will oxygen depletion affect fish populations?",
    category: "Translator",
    icon: Fish,
  },
  {
    text: "Generate a monthly temperature trend report",
    category: "Analytics",
    icon: BarChart3,
  },
  {
    text: "What patterns do you see in the Arctic ice data?",
    category: "Memory AI",
    icon: Brain,
  },
  {
    text: "Predict fishery impacts for the next quarter",
    category: "Translator",
    icon: Fish,
  },
]

const mockResponses = {
  "coral bleaching":
    "Based on current Ocean Risk Radar data, there are elevated coral bleaching risks in the Pacific region. Sea surface temperatures are 2.3°C above normal, with the Great Barrier Reef showing critical stress indicators. The AI models predict an 85% probability of moderate to severe bleaching events in the next 30 days.",
  "temperature anomalies":
    "Ocean Memory AI has identified a causal chain: Monsoon delay → Reduced cloud cover → Increased solar radiation → Sea surface temperature rise (+2.3°C) → Thermal stress on marine ecosystems → Coral bleaching initiation. This pattern matches historical data from 1998 and 2016 El Niño events.",
  "oxygen depletion":
    "The Ecosystem Translator indicates that current oxygen levels (6.9 mg/L, down 1.2 mg/L) will significantly impact marine life. Fish species will migrate to oxygen-rich waters, invertebrates face population decline, and dead zones will expand by approximately 15%. Commercial fisheries may see 10-15% reduced catches.",
  "temperature trend":
    "Analytics show a consistent warming trend over the past 6 months. Average sea surface temperature has increased by 1.8°C compared to historical baselines. The trend is accelerating, with June showing the highest anomaly (+2.3°C). Predictive models suggest continued warming through Q3.",
  "arctic ice":
    "Memory AI analysis reveals concerning Arctic patterns: Ice thickness decreased 23% compared to 2020 baseline, formation delayed by 18 days, and melt season extended by 12 days. These patterns correlate with global temperature increases and suggest continued Arctic warming acceleration.",
  "fishery impacts":
    "Ecosystem Translator predicts significant fishery impacts: Tuna populations will shift 200km southward, sardine catches may decline 15% due to oxygen depletion, and Arctic species face 60% population reduction. Alternative fishing zones in cooler waters may see temporary increases.",
}

export default function AIChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "Hello! I'm your Ocean Research AI Assistant. I can help you analyze ocean data, interpret patterns, generate reports, and answer questions about marine ecosystems. What would you like to explore today?",
      timestamp: new Date(),
      category: "general",
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: content.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const responseContent = getAIResponse(content.toLowerCase())
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: responseContent,
        timestamp: new Date(),
        category: getCategoryFromContent(content.toLowerCase()),
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1500)
  }

  const getAIResponse = (input: string): string => {
    for (const [key, response] of Object.entries(mockResponses)) {
      if (input.includes(key)) {
        return response
      }
    }
    return "I understand you're asking about ocean data. Based on current monitoring systems, I can provide insights from Ocean Memory AI, Risk Radar, and Ecosystem Translator. Could you be more specific about what aspect of ocean research you'd like to explore?"
  }

  const getCategoryFromContent = (content: string): Message["category"] => {
    if (content.includes("risk") || content.includes("alert") || content.includes("bleaching")) return "risk-radar"
    if (content.includes("pattern") || content.includes("memory") || content.includes("historical")) return "memory-ai"
    if (content.includes("fish") || content.includes("ecosystem") || content.includes("biology")) return "translator"
    if (content.includes("report") || content.includes("trend") || content.includes("analytics")) return "analytics"
    return "general"
  }

  const getCategoryIcon = (category: Message["category"]) => {
    switch (category) {
      case "memory-ai":
        return Brain
      case "risk-radar":
        return Radar
      case "translator":
        return Fish
      case "analytics":
        return BarChart3
      default:
        return MessageSquare
    }
  }

  const getCategoryColor = (category: Message["category"]) => {
    switch (category) {
      case "memory-ai":
        return "text-primary"
      case "risk-radar":
        return "text-destructive"
      case "translator":
        return "text-accent"
      case "analytics":
        return "text-chart-3"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">AI Research Assistant</h2>
          <p className="text-muted-foreground">Get intelligent insights about ocean data and research</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Bookmark className="mr-2 h-4 w-4" />
            Save Chat
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Chat Interface */}
        <Card className="lg:col-span-3">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-primary" />
                Ocean AI Assistant
              </CardTitle>
              <Badge variant="outline" className="bg-green-50 text-green-700">
                Online
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {/* Messages */}
            <ScrollArea className="h-96 px-6" ref={scrollAreaRef}>
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {message.type === "assistant" && (
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <Bot className="w-4 h-4 text-primary" />
                        </div>
                      </div>
                    )}
                    <div className={`max-w-[80%] ${message.type === "user" ? "order-2" : ""}`}>
                      <div
                        className={`p-3 rounded-lg ${
                          message.type === "user" ? "bg-primary text-primary-foreground ml-auto" : "bg-muted"
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {message.timestamp.toLocaleTimeString()}
                        {message.category && message.type === "assistant" && (
                          <>
                            <Separator orientation="vertical" className="h-3" />
                            {(() => {
                              const Icon = getCategoryIcon(message.category)
                              return <Icon className={`w-3 h-3 ${getCategoryColor(message.category)}`} />
                            })()}
                            <span className={getCategoryColor(message.category)}>
                              {message.category?.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                            </span>
                          </>
                        )}
                        {message.type === "assistant" && (
                          <>
                            <Separator orientation="vertical" className="h-3" />
                            <Button variant="ghost" size="sm" className="h-auto p-0">
                              <ThumbsUp className="w-3 h-3" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-auto p-0">
                              <ThumbsDown className="w-3 h-3" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-auto p-0">
                              <Copy className="w-3 h-3" />
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                    {message.type === "user" && (
                      <div className="flex-shrink-0 order-3">
                        <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-accent" />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Bot className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                    <div className="bg-muted p-3 rounded-lg">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-6 border-t">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Input
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask about ocean data, patterns, risks, or request analysis..."
                    onKeyPress={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        handleSendMessage(inputValue)
                      }
                    }}
                    className="pr-20"
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                    <Button variant="ghost" size="sm" className="h-auto p-1">
                      <Paperclip className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-auto p-1">
                      <Mic className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <Button onClick={() => handleSendMessage(inputValue)} disabled={!inputValue.trim() || isTyping}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                <Brain className="mr-2 h-4 w-4" />
                Memory AI Insights
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                <Radar className="mr-2 h-4 w-4" />
                Risk Assessment
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                <Fish className="mr-2 h-4 w-4" />
                Ecosystem Analysis
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                <BarChart3 className="mr-2 h-4 w-4" />
                Generate Report
              </Button>
            </CardContent>
          </Card>

          {/* Suggested Queries */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Suggested Questions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {suggestedQueries.map((query, index) => (
                <div key={index} className="space-y-2">
                  <Button
                    variant="ghost"
                    className="w-full text-left h-auto p-3 justify-start"
                    onClick={() => handleSendMessage(query.text)}
                  >
                    <div className="flex items-start gap-2">
                      <query.icon className="w-4 h-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium">{query.text}</p>
                        <p className="text-xs text-muted-foreground">{query.category}</p>
                      </div>
                    </div>
                  </Button>
                  {index < suggestedQueries.length - 1 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Capabilities */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">AI Capabilities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Brain className="w-4 h-4 text-primary" />
                <span>Pattern Recognition</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Radar className="w-4 h-4 text-destructive" />
                <span>Risk Prediction</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Fish className="w-4 h-4 text-accent" />
                <span>Ecosystem Translation</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <BarChart3 className="w-4 h-4 text-chart-3" />
                <span>Data Analysis</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MessageSquare className="w-4 h-4 text-muted-foreground" />
                <span>Natural Language</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
