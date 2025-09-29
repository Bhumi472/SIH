"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Brain, TrendingUp, Calendar, ArrowRight, Zap } from "lucide-react"

interface MemoryInsight {
  id: string
  title: string
  timespan: string
  correlation: number
  description: string
  impact: "high" | "medium" | "low"
}

export default function OceanMemoryAI() {
  const [insights, setInsights] = useState<MemoryInsight[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const mockInsights: MemoryInsight[] = [
    {
      id: "1",
      title: "Monsoon Delay → Salinity Cascade",
      timespan: "2019-2024",
      correlation: 0.87,
      description: "Delayed monsoon patterns correlate with salinity anomalies leading to oxygen depletion zones",
      impact: "high",
    },
    {
      id: "2",
      title: "Temperature Stratification → Fish Migration",
      timespan: "2020-2024",
      correlation: 0.73,
      description: "Thermal stratification changes predict fish migration patterns with 73% accuracy",
      impact: "medium",
    },
    {
      id: "3",
      title: "Current Shifts → Nutrient Distribution",
      timespan: "2018-2024",
      correlation: 0.91,
      description: "Ocean current variations directly impact nutrient distribution affecting marine ecosystems",
      impact: "high",
    },
  ]

  const analyzeMemory = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      setInsights(mockInsights)
      setIsAnalyzing(false)
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Brain className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Ocean Memory AI</h2>
            <p className="text-muted-foreground">Historical pattern analysis and causal chains</p>
          </div>
        </div>
        <Button onClick={analyzeMemory} disabled={isAnalyzing}>
          {isAnalyzing ? (
            <>
              <Zap className="w-4 h-4 mr-2 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Brain className="w-4 h-4 mr-2" />
              Analyze Memory
            </>
          )}
        </Button>
      </div>

      {insights.length > 0 && (
        <div className="grid gap-4">
          {insights.map((insight) => (
            <Card key={insight.id} className="border-l-4 border-l-primary">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{insight.title}</CardTitle>
                  <Badge
                    variant={
                      insight.impact === "high" ? "destructive" : insight.impact === "medium" ? "default" : "secondary"
                    }
                  >
                    {insight.impact} impact
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {insight.timespan}
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    {(insight.correlation * 100).toFixed(0)}% correlation
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-3">{insight.description}</p>
                <Button variant="outline" size="sm">
                  View Details
                  <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {insights.length === 0 && !isAnalyzing && (
        <Card className="text-center py-12">
          <CardContent>
            <Brain className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Ready to Analyze Ocean Memory</h3>
            <p className="text-muted-foreground mb-4">
              Click "Analyze Memory" to discover historical patterns and causal relationships in ocean data
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
