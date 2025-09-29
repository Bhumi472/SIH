"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Waves,
  Brain,
  Radar,
  Fish,
  Users,
  FlaskConical,
  ArrowRight,
  Activity,
  TrendingUp,
  AlertTriangle,
  Database,
  Globe,
} from "lucide-react"
import ScientistDashboard from "@/components/scientist-dashboard"
import UserDashboard from "@/components/user-dashboard"
import FloatChat from "@/components/float-chat"

export default function HomePage() {
  const [selectedPortal, setSelectedPortal] = useState<"scientist" | "user" | "floatchat" | null>(null)

  if (selectedPortal === "scientist") {
    return <ScientistDashboard onBack={() => setSelectedPortal(null)} />
  }

  if (selectedPortal === "user") {
    return <UserDashboard onBack={() => setSelectedPortal(null)} />
  }

  if (selectedPortal === "floatchat") {
    return <FloatChat onClose={() => setSelectedPortal(null)} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-accent/10">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-xl">
              <Waves className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-balance">Ocean AI Assistant</h1>
              <p className="text-sm text-muted-foreground">Advanced Marine Intelligence System</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-balance">Unlock Ocean Intelligence with AI</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Harness decades of ocean data with our advanced AI system featuring Ocean Memory, Risk Radar, and Ecosystem
            Translator for comprehensive marine insights.
          </p>
        </div>

        {/* Portal Selection */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* FloatChat Portal Card */}
          <Card
            className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-slate-500/50"
            onClick={() => setSelectedPortal("floatchat")}
          >
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-slate-800/10 rounded-xl group-hover:bg-slate-800/20 transition-colors">
                  <Waves className="w-8 h-8 text-slate-700" />
                </div>
                <div>
                  <CardTitle className="text-xl">FloatChat</CardTitle>
                  <CardDescription>System Architecture View</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Brain className="w-4 h-4 text-slate-700" />
                  <span>RAG Pipeline Architecture</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Database className="w-4 h-4 text-slate-700" />
                  <span>Data ingestion workflow</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Globe className="w-4 h-4 text-slate-700" />
                  <span>System overview diagram</span>
                </div>
              </div>
              <Button
                variant="secondary"
                className="w-full group-hover:bg-slate-800 group-hover:text-white transition-colors"
              >
                View FloatChat
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          {/* Scientist Portal */}
          <Card
            className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/50"
            onClick={() => setSelectedPortal("scientist")}
          >
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                  <FlaskConical className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl">Scientist Portal</CardTitle>
                  <CardDescription>Advanced analytics and research tools</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Activity className="w-4 h-4 text-primary" />
                  <span>Real-time data streams & analysis</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span>Advanced predictive modeling</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Brain className="w-4 h-4 text-primary" />
                  <span>Deep historical correlations</span>
                </div>
              </div>
              <Button className="w-full group-hover:bg-primary/90 transition-colors">
                Access Scientist Portal
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          {/* User Portal */}
          <Card
            className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-accent/50"
            onClick={() => setSelectedPortal("user")}
          >
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-accent/10 rounded-xl group-hover:bg-accent/20 transition-colors">
                  <Users className="w-8 h-8 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-xl">User Portal</CardTitle>
                  <CardDescription>Simplified insights for everyone</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Waves className="w-4 h-4 text-accent" />
                  <span>Ocean health summaries</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <AlertTriangle className="w-4 h-4 text-accent" />
                  <span>Risk alerts & notifications</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Fish className="w-4 h-4 text-accent" />
                  <span>Ecosystem impact reports</span>
                </div>
              </div>
              <Button
                variant="secondary"
                className="w-full group-hover:bg-accent group-hover:text-accent-foreground transition-colors"
              >
                Access User Portal
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* AI Features Overview */}
        <div className="grid md:grid-cols-3 gap-6 mt-16 mb-16">
          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Ocean Memory AI</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Not just snapshots — remembers decades of float data. Builds cause–effect chains (e.g., Monsoon delay →
                Salinity anomaly → Oxygen loss → Fish migration).
              </p>
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                Historical Analysis
              </Badge>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Radar className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-lg">Ocean Risk Radar</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Scans live float + satellite streams for early-warning signals. Predicts risks like coral bleaching,
                dead zones, cyclone intensification.
              </p>
              <Badge variant="secondary" className="bg-destructive/10 text-destructive">
                <AlertTriangle className="w-3 h-3 mr-1" />
                Early Warning
              </Badge>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-chart-3/10 rounded-lg">
                  <Fish className="w-6 h-6 text-chart-3" />
                </div>
                <CardTitle className="text-lg">Ecosystem Translator</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Converts physical changes (oxygen drop, stratification) into biological/ecosystem impacts. First AI
                bridge from ocean physics → marine life + fisheries.
              </p>
              <Badge variant="secondary" className="bg-chart-3/10 text-chart-3">
                Bio-Physical Bridge
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">25+</div>
            <div className="text-sm text-muted-foreground">Years of Data</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">1000+</div>
            <div className="text-sm text-muted-foreground">Active Floats</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-chart-3 mb-2">24/7</div>
            <div className="text-sm text-muted-foreground">Monitoring</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-chart-4 mb-2">99.9%</div>
            <div className="text-sm text-muted-foreground">Accuracy</div>
          </div>
        </div>
      </main>
    </div>
  )
}
