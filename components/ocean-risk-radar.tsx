"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Radar, AlertTriangle, Activity, Thermometer, Droplets, Wind } from "lucide-react"

interface RiskAlert {
  id: string
  type: "coral_bleaching" | "dead_zone" | "cyclone" | "temperature"
  severity: "critical" | "high" | "medium" | "low"
  location: string
  probability: number
  timeframe: string
  description: string
}

export default function OceanRiskRadar() {
  const [alerts, setAlerts] = useState<RiskAlert[]>([])
  const [isScanning, setIsScanning] = useState(false)

  const mockAlerts: RiskAlert[] = [
    {
      id: "1",
      type: "coral_bleaching",
      severity: "critical",
      location: "Great Barrier Reef",
      probability: 89,
      timeframe: "Next 2 weeks",
      description: "Temperature anomaly detected. High risk of coral bleaching event.",
    },
    {
      id: "2",
      type: "dead_zone",
      severity: "high",
      location: "Gulf of Mexico",
      probability: 76,
      timeframe: "Next 4 weeks",
      description: "Oxygen levels dropping rapidly. Dead zone expansion likely.",
    },
    {
      id: "3",
      type: "cyclone",
      severity: "medium",
      location: "Western Pacific",
      probability: 62,
      timeframe: "Next 6 weeks",
      description: "Ocean temperature conditions favorable for cyclone intensification.",
    },
  ]

  const scanRisks = () => {
    setIsScanning(true)
    setTimeout(() => {
      setAlerts(mockAlerts)
      setIsScanning(false)
    }, 3000)
  }

  const getRiskIcon = (type: string) => {
    switch (type) {
      case "coral_bleaching":
        return <Thermometer className="w-4 h-4" />
      case "dead_zone":
        return <Droplets className="w-4 h-4" />
      case "cyclone":
        return <Wind className="w-4 h-4" />
      default:
        return <Activity className="w-4 h-4" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "destructive"
      case "high":
        return "default"
      case "medium":
        return "secondary"
      case "low":
        return "outline"
      default:
        return "secondary"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-destructive/10 rounded-lg">
            <Radar className="w-6 h-6 text-destructive" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Ocean Risk Radar</h2>
            <p className="text-muted-foreground">Early warning system for marine risks</p>
          </div>
        </div>
        <Button onClick={scanRisks} disabled={isScanning} variant="destructive">
          {isScanning ? (
            <>
              <Radar className="w-4 h-4 mr-2 animate-spin" />
              Scanning...
            </>
          ) : (
            <>
              <Radar className="w-4 h-4 mr-2" />
              Scan Risks
            </>
          )}
        </Button>
      </div>

      {alerts.length > 0 && (
        <div className="grid gap-4">
          {alerts.map((alert) => (
            <Card
              key={alert.id}
              className={`border-l-4 ${
                alert.severity === "critical"
                  ? "border-l-destructive"
                  : alert.severity === "high"
                    ? "border-l-orange-500"
                    : alert.severity === "medium"
                      ? "border-l-yellow-500"
                      : "border-l-green-500"
              }`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getRiskIcon(alert.type)}
                    <CardTitle className="text-lg capitalize">{alert.type.replace("_", " ")} Risk</CardTitle>
                  </div>
                  <Badge variant={getSeverityColor(alert.severity) as any}>{alert.severity}</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{alert.location}</span>
                  <span>•</span>
                  <span>{alert.probability}% probability</span>
                  <span>•</span>
                  <span>{alert.timeframe}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-3">{alert.description}</p>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-destructive" />
                  <span className="text-sm font-medium">Immediate attention required</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {alerts.length === 0 && !isScanning && (
        <Card className="text-center py-12">
          <CardContent>
            <Radar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Risk Radar Ready</h3>
            <p className="text-muted-foreground mb-4">
              Click "Scan Risks" to analyze current ocean conditions for potential threats
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
