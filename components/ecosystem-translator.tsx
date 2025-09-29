"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Fish, ArrowRight, Waves, Leaf, TrendingDown, TrendingUp } from "lucide-react"

interface Translation {
  id: string
  physicalChange: string
  biologicalImpact: string
  ecosystemEffect: string
  confidence: number
  severity: "positive" | "negative" | "neutral"
}

export default function EcosystemTranslator() {
  const [translations, setTranslations] = useState<Translation[]>([])
  const [inputChange, setInputChange] = useState("")
  const [isTranslating, setIsTranslating] = useState(false)

  const mockTranslations: Translation[] = [
    {
      id: "1",
      physicalChange: "Oxygen levels drop by 15%",
      biologicalImpact: "Fish species migrate to shallower waters",
      ecosystemEffect: "Disrupted food chain, reduced biodiversity in affected zones",
      confidence: 87,
      severity: "negative",
    },
    {
      id: "2",
      physicalChange: "Water temperature increases 2°C",
      biologicalImpact: "Coral polyps expel symbiotic algae",
      ecosystemEffect: "Coral bleaching event, habitat loss for reef species",
      confidence: 92,
      severity: "negative",
    },
    {
      id: "3",
      physicalChange: "Increased nutrient upwelling",
      biologicalImpact: "Phytoplankton bloom expansion",
      ecosystemEffect: "Enhanced primary productivity, increased fish populations",
      confidence: 78,
      severity: "positive",
    },
  ]

  const translateChange = () => {
    if (!inputChange.trim()) return

    setIsTranslating(true)
    setTimeout(() => {
      setTranslations(mockTranslations)
      setIsTranslating(false)
    }, 2000)
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "positive":
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case "negative":
        return <TrendingDown className="w-4 h-4 text-red-500" />
      default:
        return <ArrowRight className="w-4 h-4 text-blue-500" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "positive":
        return "bg-green-50 border-green-200"
      case "negative":
        return "bg-red-50 border-red-200"
      default:
        return "bg-blue-50 border-blue-200"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-chart-3/10 rounded-lg">
          <Fish className="w-6 h-6 text-chart-3" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Ecosystem Translator</h2>
          <p className="text-muted-foreground">Convert physical changes to biological impacts</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Physical Change Input</CardTitle>
          <CardDescription>
            Describe an ocean physical change to see its biological and ecosystem impacts
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="e.g., Temperature increase by 3°C, Salinity drop by 0.5 PSU..."
              value={inputChange}
              onChange={(e) => setInputChange(e.target.value)}
              className="flex-1"
            />
            <Button onClick={translateChange} disabled={isTranslating || !inputChange.trim()}>
              {isTranslating ? "Translating..." : "Translate"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {translations.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Translation Results</h3>
          {translations.map((translation) => (
            <Card key={translation.id} className={getSeverityColor(translation.severity)}>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Waves className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-blue-900">Physical Change</h4>
                      <p className="text-blue-700">{translation.physicalChange}</p>
                    </div>
                  </div>

                  <div className="flex justify-center">{getSeverityIcon(translation.severity)}</div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Fish className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-green-900">Biological Impact</h4>
                      <p className="text-green-700">{translation.biologicalImpact}</p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="w-4 h-4 text-gray-500" />
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Leaf className="w-4 h-4 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-purple-900">Ecosystem Effect</h4>
                      <p className="text-purple-700">{translation.ecosystemEffect}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t">
                    <Badge variant="outline">{translation.confidence}% confidence</Badge>
                    <Badge variant={translation.severity === "positive" ? "default" : "destructive"}>
                      {translation.severity} impact
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {translations.length === 0 && !isTranslating && (
        <Card className="text-center py-12">
          <CardContent>
            <Fish className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Ready to Translate</h3>
            <p className="text-muted-foreground mb-4">
              Enter a physical ocean change to see its biological and ecosystem impacts
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
