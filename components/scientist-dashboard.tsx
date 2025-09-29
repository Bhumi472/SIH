"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Activity,
  Brain,
  Radar,
  Fish,
  Waves,
  AlertTriangle,
  TrendingUp,
  Database,
  MessageSquare,
  Settings,
  Bell,
  Search,
  Filter,
  Download,
  RefreshCw,
  Thermometer,
  ArrowRight,
} from "lucide-react"
import { OceanMemoryAI } from "@/components/ocean-memory-ai"
import { OceanRiskRadar } from "@/components/ocean-risk-radar"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"
import { AIChatAssistant } from "@/components/ai-chat-assistant"

export function ScientistDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Waves className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-bold text-foreground">Ocean Research Portal</h1>
            </div>
            <Badge variant="secondary" className="bg-accent text-accent-foreground">
              Scientist
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r border-sidebar-border bg-sidebar p-4">
          <nav className="space-y-2">
            <Button
              variant={activeTab === "overview" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("overview")}
            >
              <Activity className="mr-2 h-4 w-4" />
              Overview
            </Button>
            <Button
              variant={activeTab === "memory-ai" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("memory-ai")}
            >
              <Brain className="mr-2 h-4 w-4" />
              Ocean Memory AI
            </Button>
            <Button
              variant={activeTab === "risk-radar" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("risk-radar")}
            >
              <Radar className="mr-2 h-4 w-4" />
              Risk Radar
            </Button>
            <Button
              variant={activeTab === "translator" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("translator")}
            >
              <Fish className="mr-2 h-4 w-4" />
              Ecosystem Translator
            </Button>
            <Button
              variant={activeTab === "analytics" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("analytics")}
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              Analytics
            </Button>
            <Button
              variant={activeTab === "chat" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("chat")}
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              AI Assistant
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-foreground">Research Dashboard</h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                  <Button size="sm">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Refresh Data
                  </Button>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Floats</CardTitle>
                    <Database className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-primary">3,847</div>
                    <p className="text-xs text-muted-foreground">+12% from last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Risk Alerts</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-destructive">23</div>
                    <p className="text-xs text-muted-foreground">-5% from last week</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Data Points</CardTitle>
                    <TrendingUp className="h-4 w-4 text-accent" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-accent">2.4M</div>
                    <p className="text-xs text-muted-foreground">Today's collection</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">AI Insights</CardTitle>
                    <Brain className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-primary">156</div>
                    <p className="text-xs text-muted-foreground">Generated this week</p>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Ocean Memory AI Status</CardTitle>
                    <CardDescription>Real-time processing of float data</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Data Processing</span>
                        <span>87%</span>
                      </div>
                      <Progress value={87} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Pattern Recognition</span>
                        <span>94%</span>
                      </div>
                      <Progress value={94} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Cause-Effect Analysis</span>
                        <span>76%</span>
                      </div>
                      <Progress value={76} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Recent Risk Alerts</CardTitle>
                    <CardDescription>Critical ocean conditions detected</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-destructive/10">
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">Coral Bleaching Risk</p>
                          <p className="text-xs text-muted-foreground">Great Barrier Reef - High probability</p>
                        </div>
                        <Badge variant="destructive">Critical</Badge>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-yellow-100 dark:bg-yellow-900/20">
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">Oxygen Depletion</p>
                          <p className="text-xs text-muted-foreground">North Pacific - Moderate risk</p>
                        </div>
                        <Badge variant="secondary">Warning</Badge>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-100 dark:bg-blue-900/20">
                        <Fish className="h-4 w-4 text-blue-600" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">Fish Migration Pattern</p>
                          <p className="text-xs text-muted-foreground">Atlantic - Unusual behavior detected</p>
                        </div>
                        <Badge variant="outline">Info</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Ocean Memory AI Tab */}
            <TabsContent value="memory-ai" className="space-y-6">
              <OceanMemoryAI />
            </TabsContent>

            {/* Risk Radar Tab */}
            <TabsContent value="risk-radar" className="space-y-6">
              <OceanRiskRadar />
            </TabsContent>

            {/* Ecosystem Translator Tab */}
            <TabsContent value="translator" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Fish className="w-5 h-5 text-chart-3" />
                    Ecosystem Translator - Physics to Biology Converter
                  </CardTitle>
                  <CardDescription>
                    Converting physical ocean changes into biological and ecosystem impacts
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Translation Pipeline */}
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-semibold mb-4">Active Translation Pipeline</h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="p-3 bg-primary/10 rounded-lg mb-2">
                          <Thermometer className="w-6 h-6 text-primary mx-auto" />
                        </div>
                        <div className="font-medium">Physical Input</div>
                        <div className="text-sm text-muted-foreground">Temperature +2.3°C</div>
                      </div>
                      <div className="text-center">
                        <div className="p-3 bg-accent/10 rounded-lg mb-2">
                          <ArrowRight className="w-6 h-6 text-accent mx-auto" />
                        </div>
                        <div className="font-medium">AI Translation</div>
                        <div className="text-sm text-muted-foreground">Processing...</div>
                      </div>
                      <div className="text-center">
                        <div className="p-3 bg-chart-3/10 rounded-lg mb-2">
                          <Fish className="w-6 h-6 text-chart-3 mx-auto" />
                        </div>
                        <div className="font-medium">Biological Impact</div>
                        <div className="text-sm text-muted-foreground">Coral stress +85%</div>
                      </div>
                    </div>
                  </div>

                  {/* Translation Results */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Current Translations</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="p-3 border-l-4 border-destructive bg-destructive/5">
                            <div className="flex justify-between items-start mb-2">
                              <div className="font-semibold text-destructive">
                                Temperature Anomaly → Coral Bleaching
                              </div>
                              <Badge variant="destructive">95% Confidence</Badge>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              +2.3°C temperature increase translates to 85% coral stress probability and potential mass
                              bleaching event within 2-3 weeks.
                            </div>
                          </div>
                          <div className="p-3 border-l-4 border-chart-4 bg-chart-4/5">
                            <div className="flex justify-between items-start mb-2">
                              <div className="font-semibold text-chart-4">Oxygen Depletion → Fish Migration</div>
                              <Badge variant="secondary" className="bg-chart-4/10 text-chart-4">
                                78% Confidence
                              </Badge>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              15% oxygen reduction will force 60% of fish populations to migrate to deeper, cooler
                              waters within 1 month.
                            </div>
                          </div>
                          <div className="p-3 border-l-4 border-primary bg-primary/5">
                            <div className="flex justify-between items-start mb-2">
                              <div className="font-semibold text-primary">Salinity Change → Plankton Shift</div>
                              <Badge variant="outline" className="bg-primary/10 text-primary">
                                82% Confidence
                              </Badge>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              +0.8 PSU salinity increase will alter phytoplankton composition, affecting entire food web
                              structure.
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Impact Timeline</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-destructive rounded-full"></div>
                            <div className="flex-1">
                              <div className="font-medium">Immediate (0-2 weeks)</div>
                              <div className="text-sm text-muted-foreground">
                                Coral stress responses, fish behavior changes
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-chart-4 rounded-full"></div>
                            <div className="flex-1">
                              <div className="font-medium">Short-term (2-8 weeks)</div>
                              <div className="text-sm text-muted-foreground">
                                Mass fish migration, plankton population shifts
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-primary rounded-full"></div>
                            <div className="flex-1">
                              <div className="font-medium">Medium-term (2-6 months)</div>
                              <div className="text-sm text-muted-foreground">
                                Ecosystem restructuring, food web changes
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-accent rounded-full"></div>
                            <div className="flex-1">
                              <div className="font-medium">Long-term (6+ months)</div>
                              <div className="text-sm text-muted-foreground">
                                New ecosystem equilibrium, species adaptation
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Species Impact Matrix */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Species Impact Assessment</CardTitle>
                      <CardDescription>How physical changes affect different marine species</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-4 gap-4">
                        <div className="p-3 border rounded-lg">
                          <div className="font-semibold mb-2">Coral Reefs</div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Bleaching Risk</span>
                              <Badge variant="destructive">Critical</Badge>
                            </div>
                            <Progress value={85} className="h-2" />
                            <div className="text-xs text-muted-foreground">Temperature sensitivity: Very High</div>
                          </div>
                        </div>
                        <div className="p-3 border rounded-lg">
                          <div className="font-semibold mb-2">Tuna Species</div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Migration Pressure</span>
                              <Badge variant="secondary" className="bg-chart-4/10 text-chart-4">
                                High
                              </Badge>
                            </div>
                            <Progress value={70} className="h-2" />
                            <div className="text-xs text-muted-foreground">Oxygen sensitivity: High</div>
                          </div>
                        </div>
                        <div className="p-3 border rounded-lg">
                          <div className="font-semibold mb-2">Phytoplankton</div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Population Shift</span>
                              <Badge variant="outline" className="bg-primary/10 text-primary">
                                Moderate
                              </Badge>
                            </div>
                            <Progress value={55} className="h-2" />
                            <div className="text-xs text-muted-foreground">Salinity sensitivity: Moderate</div>
                          </div>
                        </div>
                        <div className="p-3 border rounded-lg">
                          <div className="font-semibold mb-2">Deep Sea Fish</div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Habitat Change</span>
                              <Badge variant="outline">Low</Badge>
                            </div>
                            <Progress value={25} className="h-2" />
                            <div className="text-xs text-muted-foreground">Temperature sensitivity: Low</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <AnalyticsDashboard />
            </TabsContent>

            {/* AI Assistant Tab */}
            <TabsContent value="chat" className="space-y-6">
              <AIChatAssistant />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
